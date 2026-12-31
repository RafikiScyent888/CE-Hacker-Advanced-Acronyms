#!/usr/bin/env python3
"""Make data/acronyms.json and js/acronyms-data.js from tools/acronyms.py (run from the repository root: python3 tools/make-cards.py).

The blueprint: EC-Council's CEH Exam Blueprint v5.0 (cert.eccouncil.org, read 30 and 31 December 2026): 9 domains, 20 sub-domains.
Every card carries its domain and sub-domain, shown on the back of the flash card. Ids run 1-250 in A-to-Z order."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from acronyms import ACR

DOMAINS = {1: "Information Security and Ethical Hacking Overview", 2: "Reconnaissance Techniques", 3: "System Hacking Phases and Attack Techniques",
           4: "Network and Perimeter Hacking", 5: "Web Application Hacking", 6: "Wireless Network Hacking",
           7: "Mobile Platform, IoT, and OT Hacking", 8: "Cloud Computing", 9: "Cryptography"}
SUBS = {1: ("Introduction to Ethical Hacking", 1), 2: ("Footprinting and Reconnaissance", 2), 3: ("Scanning Networks", 2), 4: ("Enumeration", 2),
        5: ("Vulnerability Analysis", 3), 6: ("System Hacking", 3), 7: ("Malware Threats", 3), 8: ("Sniffing", 4), 9: ("Social Engineering", 4),
        10: ("Denial-of-Service", 4), 11: ("Session Hijacking", 4), 12: ("Evading IDS, Firewalls, and Honeypots", 4), 13: ("Hacking Web Servers", 5),
        14: ("Hacking Web Applications", 5), 15: ("SQL Injection", 5), 16: ("Hacking Wireless Networks", 6), 17: ("Hacking Mobile Platforms", 7),
        18: ("IoT and OT Hacking", 7), 19: ("Cloud Computing", 8), 20: ("Cryptography", 9)}
WEIGHT = {1: 6, 2: 17, 3: 15, 4: 24, 5: 14, 6: 5, 7: 10, 8: 5, 9: 5}

rows = sorted(ACR, key=lambda r: (r[0].upper(), r[3]))
cards = []
for i, (acr, exp, dfn, sub) in enumerate(rows, 1):
    name, dom = SUBS[sub]
    cards.append({"id": i, "acronym": acr, "expansion": exp, "definition": dfn, "domain": dom, "sub": sub, "subdomain": name})
assert len(cards) == 250, len(cards)
os.makedirs("data", exist_ok=True)
with open("data/acronyms.json", "w", encoding="utf-8") as f:
    json.dump(cards, f, ensure_ascii=False, indent=2); f.write("\n")
with open("js/acronyms-data.js", "w", encoding="utf-8") as f:
    f.write("// CE Hacker Advanced acronyms: made by tools/make-cards.py from tools/acronyms.py (do not edit by hand)\n")
    f.write("const BLUEPRINT = " + json.dumps({"version": "CEH Exam Blueprint v5.0", "domains": DOMAINS, "weights": WEIGHT,
             "subdomains": {k: {"name": v[0], "domain": v[1]} for k, v in SUBS.items()}}, ensure_ascii=False, indent=2) + ";\n")
    f.write("const ACRONYMS = " + json.dumps(cards, ensure_ascii=False, indent=2) + ";\n")
print(len(cards), "cards")
