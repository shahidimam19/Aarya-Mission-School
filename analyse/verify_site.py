import os
import re

SITE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
html_files = sorted(f for f in os.listdir(SITE_DIR) if f.endswith(".html"))

errors = []
checked_refs = 0

for fname in html_files:
    fpath = os.path.join(SITE_DIR, fname)
    content = open(fpath, encoding="utf-8").read()

    if "<title>" not in content:
        errors.append(f"{fname}: missing <title>")
    if 'name="viewport"' not in content:
        errors.append(f"{fname}: missing viewport meta")
    if "<h1" not in content:
        errors.append(f"{fname}: missing <h1>")

    refs = re.findall(r'(?:href|src)=["\']([^"\']+)["\']', content)
    for ref in refs:
        if not ref or ref.startswith(("http://", "https://", "mailto:", "tel:", "#", "javascript:", "data:")):
            continue
        checked_refs += 1
        rel_path = ref.split("#")[0].split("?")[0]
        target = os.path.normpath(os.path.join(SITE_DIR, rel_path))
        if not os.path.exists(target):
            errors.append(f"{fname}: broken reference -> {ref}")

print(f"Verified {len(html_files)} HTML pages and {checked_refs} local references.")
if errors:
    print("ERRORS:")
    for e in errors:
        print(" -", e)
    raise SystemExit(1)
else:
    print("ALL CHECKS PASSED!")
