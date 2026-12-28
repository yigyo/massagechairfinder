#!/usr/bin/env python3
"""Image host audit: every active chair's remote imageUrl must match a next.config.js
remotePatterns hostname, or next/image returns 400 and the page shows a broken image.
Local /images/... paths must exist under public/. Exit 1 on any failure.
Added 2026-12-27 after 24 chair pages (19 osakiusa.com) were found broken."""
import re, os, sys, fnmatch
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
cfg = open("next.config.js", encoding="utf-8").read()
pats = re.findall(r"hostname:\s*'([^']+)'", cfg)
def ok(host):
    for p in pats:
        if p.startswith("**."):
            if host.endswith(p[2:]) : return True
        elif host == p: return True
    return False
t = open("lib/chairs.ts", encoding="utf-8").read()
bad = []; none = []
for b in re.split(r"\n  \{", t):
    i = re.search(r"id:\s*'([^']+)'", b)
    if not i or "active: true" not in b or "mcfActive: false" in b: continue
    u = re.search(r"imageUrl:\s*['\"]([^'\"]*)['\"]", b)
    if not u or not u.group(1): none.append(i.group(1)); continue
    u = u.group(1)
    if u.startswith("/"):
        if not os.path.isfile("public" + u.split("?")[0]): bad.append((i.group(1), "missing local file " + u))
    else:
        host = re.match(r"https?://([^/]+)", u).group(1)
        if not ok(host): bad.append((i.group(1), "host not in next.config.js remotePatterns: " + host))
for x in bad: print("FAIL", *x)
print("IMAGE HOSTS: %s (%d failing, %d with no image: %s)" % ("FAIL" if bad else "OK", len(bad), len(none), ", ".join(none)))
sys.exit(1 if bad else 0)
