# agents/jobs/renderer.py
from fpdf import FPDF

class CV(FPDF):
    def header(self):
        # Header logic matching the reference style
        pass

def render_to_pdf(data: dict, output_path: str):
    pdf = CV()
    pdf.add_page()
    pdf.set_font("Arial", "B", 16)
    pdf.cell(0, 10, data.get("full_name", "No Name"), ln=True, align="C")
    pdf.set_font("Arial", size=12)
    pdf.multi_cell(0, 10, f"This is a tailored CV generated for {data.get('full_name', 'No Name')}.")
    pdf.output(output_path)
