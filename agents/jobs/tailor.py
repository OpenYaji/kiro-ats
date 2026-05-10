# agents/jobs/tailor.py
def tailor_cv(master_cv: dict, job_description: str) -> dict:
    # This would call the Gemini API in a real implementation
    # Mocking the AI rewrite
    tailored = master_cv.copy()
    if "React" in job_description:
        tailored['experience'][0]['bullets'] = ["Built React applications"]
    return tailored
