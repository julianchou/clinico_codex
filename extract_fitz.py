import fitz
from pathlib import Path

files = [
    Path("科林儀器股份有限公司 IT 策略建議書.pdf"),
    Path("科林儀器戰情室平台產品規格書.pdf"),
]

for pdf_path in files:
    doc = fitz.open(pdf_path)
    texts = []
    for page in doc:
        texts.append(page.get_text("text"))
    doc.close()
    txt_path = pdf_path.with_suffix('.fitz.txt')
    txt_path.write_text('\n'.join(texts), encoding='utf-8')
