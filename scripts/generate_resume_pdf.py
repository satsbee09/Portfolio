from pathlib import Path

output_path = Path(__file__).resolve().parents[1] / 'public' / 'resume.pdf'

objects = []

def make_obj(content: str) -> str:
    objects.append(content)
    return f"{len(objects) - 1} 0 obj\n{content}\nendobj\n"

catalog = "<< /Type /Catalog /Pages 2 0 R >>"
pages = "<< /Type /Pages /Kids [3 0 R] /Count 1 >>"
page = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>"
content_stream = "<< /Length 168 >>\nstream\nBT\n/F1 18 Tf\n72 720 Td\n(Satyam Singh) Tj\n0 -24 Td\n/F1 12 Tf\n(Software Developer) Tj\n0 -20 Td\n(satyamsingh4921@gmail.com) Tj\n0 -20 Td\n(https://satyamsingh.dev) Tj\n0 -20 Td\n(Skills: React, TypeScript, Node.js, Vite, Tailwind CSS) Tj\n0 -20 Td\n(Experience: Frontend Engineer, Full-stack development, UI systems) Tj\nET\nendstream"
font = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"

pdf_parts = ["%PDF-1.4\n"]

# object offsets will be filled after body generation
body_parts = []
for obj in [catalog, pages, page, content_stream, font]:
    body_parts.append(make_obj(obj))

pdf_parts.append(''.join(body_parts))

# Build xref table from offsets
offsets = [0]
current_offset = 0
for part in pdf_parts:
    offsets.append(current_offset + len(part))
    current_offset += len(part)

# Rebuild with actual offsets
body = ''.join(body_parts)
# The offsets above are wrong because we didn't include object headers; rebuild properly.
# We will assemble again and compute offsets properly.

pdf_bytes = bytearray(b"%PDF-1.4\n")
object_offsets = []
object_contents = [
    b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    b"4 0 obj\n<< /Length 168 >>\nstream\nBT\n/F1 18 Tf\n72 720 Td\n(Satyam Singh) Tj\n0 -24 Td\n/F1 12 Tf\n(Software Developer) Tj\n0 -20 Td\n(satyamsingh4921@gmail.com) Tj\n0 -20 Td\n(https://satyamsingh.dev) Tj\n0 -20 Td\n(Skills: React, TypeScript, Node.js, Vite, Tailwind CSS) Tj\n0 -20 Td\n(Experience: Frontend Engineer, Full-stack development, UI systems) Tj\nET\nendstream\nendobj\n",
    b"5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
]
for obj in object_contents:
    object_offsets.append(len(pdf_bytes))
    pdf_bytes.extend(obj)

xref_offset = len(pdf_bytes)
pdf_bytes.extend(f"xref\n0 {len(object_contents) + 1}\n".encode('ascii'))
pdf_bytes.extend(b"0000000000 65535 f \n")
for offset in object_offsets:
    pdf_bytes.extend(f"{offset:010d} 00000 n \n".encode('ascii'))

pdf_bytes.extend(f"trailer\n<< /Size {len(object_contents) + 1} /Root 1 0 R >>\nstartxref\n{xref_offset}\n%%EOF\n".encode('ascii'))

output_path.write_bytes(pdf_bytes)
print(output_path)
print(len(pdf_bytes))
