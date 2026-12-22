from pathlib import Path
from pypdf import PdfReader,PdfWriter
import pypdfium2 as pdf
import re
for name in ('Harshit JK SD Resume.pdf','Harshit JK_Cybersecurity Resume.pdf'):
    page=PdfReader(name).pages[0]
    stream=page.get_contents()
    y=0
    clean=[]
    for args,op in stream.operations:
        if op==b'Tm': y=args[-1]
        if 760<y<773 and op in (b'TJ',b'Tj'): continue
        clean.append((args,op))
    stream.operations=clean
    writer=PdfWriter()
    new=writer.add_page(page,excluded_keys=['/Contents','/Metadata','/StructParents'])
    new.replace_contents(stream)
    new.compress_content_streams()
    dest=Path('public/resumes')/name
    writer.write(dest)
    body=PdfReader(dest).pages[0].extract_text()
    assert not re.search(r'@|\d{10}|Tamil Nadu',body)
    assert 'github.com' in body and 'CERTIFICATIONS' in body
    doc=pdf.PdfDocument(dest)
    doc[0].render(scale=1.8).to_pil().save(dest.with_suffix('.png'))
    print(body[:130])
