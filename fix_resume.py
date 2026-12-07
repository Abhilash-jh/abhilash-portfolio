
from pathlib import Path
from pypdf import PdfReader, PdfWriter

folder = Path(__file__).parent / "public"

source = folder / "Behara_Sai_Abhilash_Resume.pdf"
output = folder / "updated_resume.pdf"

reader = PdfReader(source)
writer = PdfWriter()
writer.append_pages_from_reader(reader)

writer.add_metadata({
    "/Title": "Behara Sai Abhilash | Software Engineer Resume",
    "/Author": "Behara Sai Abhilash",
    "/Subject": "Software Engineer and Full-Stack Developer Resume"
})

with open(output, "wb") as f:
    writer.write(f)

print("Resume PDF title updated successfully!")
