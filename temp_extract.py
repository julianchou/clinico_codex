from pathlib import Path
from pypdf import PdfReader
import json
import sys

paths = [
    Path("科林儀器股份有限公司 IT 策略建議書.pdf"),
    Path("科林儀器戰情室平台產品規格書.pdf"),
]

def extract(path: Path):
    reader = PdfReader(path)
    pages = []
    for i, page in enumerate(reader.pages):
        text = page.extract_text() or ""
        pages.append(text)
    return pages

result = {str(path): extract(path) for path in paths}
json.dump(result, sys.stdout, ensure_ascii=False, indent=2)
