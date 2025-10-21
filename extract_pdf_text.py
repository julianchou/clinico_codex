from pathlib import Path
from pdfminer.high_level import extract_text

files = [
    Path("科林儀器股份有限公司 IT 策略建議書.pdf"),
    Path("科林儀器戰情室平台產品規格書.pdf"),
]

for pdf_path in files:
    text = extract_text(str(pdf_path))
    txt_path = pdf_path.with_suffix('.txt')
    txt_path.write_text(text, encoding='utf-8')
