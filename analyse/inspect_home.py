import re

html = open(
    "task/Aarya Mission School/analyse/raw_html/index.html",
    encoding="utf-8",
    errors="replace",
).read()

links = re.findall(r'<a[^>]+href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', html, re.S | re.I)
seen = set()
for href, text in links:
    t = re.sub(r"<[^>]+>", "", text).strip()
    t = re.sub(r"\s+", " ", t)
    if href and not href.startswith("#") and (href, t) not in seen:
        seen.add((href, t))
        if len(seen) <= 70:
            print(f"{t[:45]:45s} -> {href}")
