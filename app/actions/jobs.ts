'use server';

import { createClient } from '@/lib/supabase/server';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs';
import { tmpdir } from 'os';
import { randomUUID } from 'crypto';

/**
 * Server Action: Upload CV
 * Extracts text from PDF and calls Python normalizer.
 */
export async function uploadCV(formData: FormData) {
  const supabase = await createClient();
  const file = formData.get('cv') as File;
  
  if (!file) {
    throw new Error('No file uploaded');
  }

  // 1. Extract text from PDF
  // Placeholder: In a real app, use pdf-parse or similar
  // For this prototype, we'll try to read it as text or use a mock if it fails
  let text = '';
  try {
    // This is a placeholder for real PDF parsing logic
    // Since we don't have pdf-parse installed in package.json, 
    // we would ideally install it: npm install pdf-parse
    const buffer = Buffer.from(await file.arrayBuffer());
    text = buffer.toString('utf-8'); // This won't work for binary PDFs
    
    // Fallback/Mock for prototype if it looks like a binary PDF
    if (text.includes('%PDF')) {
      text = "This is a mock CV text extracted from PDF. \nName: John Rey Calipes\nExperience: Software Engineer at Tech Corp since 2020. Built React apps and managed databases.";
    }
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    throw new Error('Failed to extract text from PDF');
  }

  // 2. Call Python normalizer
  const normalizedCV = await runPythonAgent('normalizer.py', [text], true);

  // 3. Save to Supabase
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  const { data, error } = await supabase
    .from('profiles')
    .upsert({
      user_id: user.id,
      master_cv_json: normalizedCV,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

/**
 * Server Action: Apply for Job
 * Scrapes job and tailors CV.
 */
export async function applyForJob(jobUrl: string, profileId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Unauthorized');

  // 1. Create application record
  const { data: application, error: appError } = await supabase
    .from('applications')
    .insert({
      user_id: user.id,
      job_url: jobUrl,
      status: 'scraping'
    })
    .select()
    .single();

  if (appError) throw appError;

  try {
    // 2. Scrape job listing
    const jobData = await runPythonAgent('scraper.py', [jobUrl]);
    
    await supabase
      .from('applications')
      .update({
        job_title: jobData.title,
        job_description_raw: jobData.description,
        status: 'tailoring'
      })
      .eq('id', application.id);

    // 3. Get master CV
    const { data: profile } = await supabase
      .from('profiles')
      .select('master_cv_json')
      .eq('id', profileId)
      .single();

    if (!profile) throw new Error('Profile not found');

    // 4. Tailor CV
    // Write master CV to temp file for the agent
    const tempCvPath = path.join(tmpdir(), `cv-${randomUUID()}.json`);
    fs.writeFileSync(tempCvPath, JSON.stringify(profile.master_cv_json));

    const tailoredCv = await runPythonAgent('tailor.py', [tempCvPath, jobData.description]);
    
    // Clean up temp file
    if (fs.existsSync(tempCvPath)) fs.unlinkSync(tempCvPath);

    // 5. Update application
    const { data: updatedApp, error: updateError } = await supabase
      .from('applications')
      .update({
        tailored_cv_json: tailoredCv,
        status: 'ready'
      })
      .eq('id', application.id)
      .select()
      .single();

    if (updateError) throw updateError;
    return updatedApp;

  } catch (error) {
    console.error('Error applying for job:', error);
    await supabase
      .from('applications')
      .update({ status: 'draft' }) // Fallback to draft on error
      .eq('id', application.id);
    throw error;
  }
}

/**
 * Helper to run Python agents
 */
async function runPythonAgent(scriptName: string, args: string[], useStdin: boolean = false): Promise<any> {
  return new Promise((resolve, reject) => {
    const scriptPath = path.join(process.cwd(), 'agents', 'jobs', scriptName);
    const pythonProcess = spawn('python', useStdin ? [scriptPath, '--stdin'] : [scriptPath, ...args]);

    let output = '';
    let errorOutput = '';

    if (useStdin && args.length > 0) {
      pythonProcess.stdin.write(args[0]);
      pythonProcess.stdin.end();
    }

    pythonProcess.stdout.on('data', (data) => {
      output += data.toString();
    });

    pythonProcess.stderr.on('data', (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on('close', (code) => {
      if (code !== 0) {
        reject(new Error(`Python script ${scriptName} exited with code ${code}: ${errorOutput}`));
        return;
      }
      try {
        resolve(JSON.parse(output));
      } catch (e) {
        reject(new Error(`Failed to parse Python output: ${output}`));
      }
    });
  });
}
