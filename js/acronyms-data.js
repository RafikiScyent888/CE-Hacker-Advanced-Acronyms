// CE Hacker Advanced acronyms: made by tools/make-cards.py from tools/acronyms.py (do not edit by hand)
const BLUEPRINT = {
  "version": "CEH Exam Blueprint v5.0",
  "domains": {
    "1": "Information Security and Ethical Hacking Overview",
    "2": "Reconnaissance Techniques",
    "3": "System Hacking Phases and Attack Techniques",
    "4": "Network and Perimeter Hacking",
    "5": "Web Application Hacking",
    "6": "Wireless Network Hacking",
    "7": "Mobile Platform, IoT, and OT Hacking",
    "8": "Cloud Computing",
    "9": "Cryptography"
  },
  "weights": {
    "1": 6,
    "2": 17,
    "3": 15,
    "4": 24,
    "5": 14,
    "6": 5,
    "7": 10,
    "8": 5,
    "9": 5
  },
  "subdomains": {
    "1": {
      "name": "Introduction to Ethical Hacking",
      "domain": 1
    },
    "2": {
      "name": "Footprinting and Reconnaissance",
      "domain": 2
    },
    "3": {
      "name": "Scanning Networks",
      "domain": 2
    },
    "4": {
      "name": "Enumeration",
      "domain": 2
    },
    "5": {
      "name": "Vulnerability Analysis",
      "domain": 3
    },
    "6": {
      "name": "System Hacking",
      "domain": 3
    },
    "7": {
      "name": "Malware Threats",
      "domain": 3
    },
    "8": {
      "name": "Sniffing",
      "domain": 4
    },
    "9": {
      "name": "Social Engineering",
      "domain": 4
    },
    "10": {
      "name": "Denial-of-Service",
      "domain": 4
    },
    "11": {
      "name": "Session Hijacking",
      "domain": 4
    },
    "12": {
      "name": "Evading IDS, Firewalls, and Honeypots",
      "domain": 4
    },
    "13": {
      "name": "Hacking Web Servers",
      "domain": 5
    },
    "14": {
      "name": "Hacking Web Applications",
      "domain": 5
    },
    "15": {
      "name": "SQL Injection",
      "domain": 5
    },
    "16": {
      "name": "Hacking Wireless Networks",
      "domain": 6
    },
    "17": {
      "name": "Hacking Mobile Platforms",
      "domain": 7
    },
    "18": {
      "name": "IoT and OT Hacking",
      "domain": 7
    },
    "19": {
      "name": "Cloud Computing",
      "domain": 8
    },
    "20": {
      "name": "Cryptography",
      "domain": 9
    }
  }
};
const ACRONYMS = [
  {
    "id": 1,
    "acronym": "AAA",
    "expansion": "Authentication, Authorization, and Accounting",
    "definition": "Proving who a user is, deciding what that user may do, and recording what they did.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 2,
    "acronym": "ACK",
    "expansion": "Acknowledgment",
    "definition": "The TCP flag that confirms data received; a scan that sends it alone shows which ports a firewall filters.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 3,
    "acronym": "ACL",
    "expansion": "Access Control List",
    "definition": "The rules on a router or firewall that permit or deny traffic by address, port and protocol.",
    "domain": 4,
    "sub": 12,
    "subdomain": "Evading IDS, Firewalls, and Honeypots"
  },
  {
    "id": 4,
    "acronym": "AD",
    "expansion": "Active Directory",
    "definition": "Microsoft's directory service holding a Windows domain's users, groups, computers and policies.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 5,
    "acronym": "AD CS",
    "expansion": "Active Directory Certificate Services",
    "definition": "Microsoft's certificate authority role. A badly set certificate template lets an attacker get a certificate that passes as an administrator.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 6,
    "acronym": "ADB",
    "expansion": "Android Debug Bridge",
    "definition": "The command-line tool for controlling an Android device over USB or the network; left open, it gives full control.",
    "domain": 7,
    "sub": 17,
    "subdomain": "Hacking Mobile Platforms"
  },
  {
    "id": 7,
    "acronym": "ADFS",
    "expansion": "Active Directory Federation Services",
    "definition": "Microsoft's single sign-on service; forging its tokens (golden SAML) opens cloud applications.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 8,
    "acronym": "ADS",
    "expansion": "Alternate Data Stream",
    "definition": "An NTFS feature that attaches hidden extra data to a file, used to hide malware or stolen data.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 9,
    "acronym": "AES",
    "expansion": "Advanced Encryption Standard",
    "definition": "The symmetric block cipher standard: 128-bit blocks with 128, 192 or 256-bit keys.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 10,
    "acronym": "AP",
    "expansion": "Access Point",
    "definition": "The device that joins wireless clients to the network.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 11,
    "acronym": "API",
    "expansion": "Application Programming Interface",
    "definition": "A defined way for programs to talk to each other; web APIs are a large attack surface.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 12,
    "acronym": "APK",
    "expansion": "Android Package Kit",
    "definition": "The file format of an Android app; attackers repackage APKs with malicious code inside.",
    "domain": 7,
    "sub": 17,
    "subdomain": "Hacking Mobile Platforms"
  },
  {
    "id": 13,
    "acronym": "APNIC",
    "expansion": "Asia-Pacific Network Information Centre",
    "definition": "The regional internet registry for the Asia-Pacific region.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 14,
    "acronym": "APT",
    "expansion": "Advanced Persistent Threat",
    "definition": "A skilled, well-funded attacker, often state-backed, who gets into a network and stays hidden there for a long time.",
    "domain": 3,
    "sub": 7,
    "subdomain": "Malware Threats"
  },
  {
    "id": 15,
    "acronym": "ARIN",
    "expansion": "American Registry for Internet Numbers",
    "definition": "The regional internet registry for Canada, the United States and parts of the Caribbean.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 16,
    "acronym": "ARP",
    "expansion": "Address Resolution Protocol",
    "definition": "The protocol that finds the MAC address for an IP address on the local network. It has no authentication, so poisoning its cache can redirect traffic.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 17,
    "acronym": "ASLR",
    "expansion": "Address Space Layout Randomization",
    "definition": "Placing a program's memory regions at random addresses, so an exploit can't predict where its target code is.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 18,
    "acronym": "ATT&CK",
    "expansion": "Adversarial Tactics, Techniques, and Common Knowledge",
    "definition": "MITRE's public knowledge base of real attackers' tactics and techniques, laid out as a matrix from initial access to impact.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 19,
    "acronym": "AWS",
    "expansion": "Amazon Web Services",
    "definition": "Amazon's cloud platform.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 20,
    "acronym": "AXFR",
    "expansion": "Full zone transfer (Authoritative Transfer)",
    "definition": "The DNS request for a complete copy of a zone. A server that allows it to anyone hands over every host name.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 21,
    "acronym": "BEC",
    "expansion": "Business Email Compromise",
    "definition": "A scam where the attacker poses by email as an executive or a supplier to get money sent or data handed over.",
    "domain": 4,
    "sub": 9,
    "subdomain": "Social Engineering"
  },
  {
    "id": 22,
    "acronym": "BGP",
    "expansion": "Border Gateway Protocol",
    "definition": "The routing protocol between networks on the internet (TCP 179). Enumerating it reveals an organization's address ranges and peers.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 23,
    "acronym": "BLE",
    "expansion": "Bluetooth Low Energy",
    "definition": "The low-power Bluetooth used by wearables and smart devices; its pairing can be sniffed and its links hijacked.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 24,
    "acronym": "BPDU",
    "expansion": "Bridge Protocol Data Unit",
    "definition": "The messages switches exchange to build a spanning tree; a guard on an access port shuts the port if one arrives unexpectedly.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 25,
    "acronym": "BSSID",
    "expansion": "Basic Service Set Identifier",
    "definition": "The MAC address of an access point's radio.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 26,
    "acronym": "BYOD",
    "expansion": "Bring Your Own Device",
    "definition": "Letting staff use their own phones and laptops for work.",
    "domain": 7,
    "sub": 17,
    "subdomain": "Hacking Mobile Platforms"
  },
  {
    "id": 27,
    "acronym": "C2",
    "expansion": "Command and Control",
    "definition": "The servers and channels an attacker uses to give malware its orders and receive stolen data.",
    "domain": 3,
    "sub": 7,
    "subdomain": "Malware Threats"
  },
  {
    "id": 28,
    "acronym": "CA",
    "expansion": "Certificate Authority",
    "definition": "The trusted body that issues and signs digital certificates.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 29,
    "acronym": "CAM",
    "expansion": "Content Addressable Memory table",
    "definition": "The switch's table mapping MAC addresses to ports. Flooding it with fake addresses (MAC flooding) makes the switch send frames out of every port.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 30,
    "acronym": "CASB",
    "expansion": "Cloud Access Security Broker",
    "definition": "Security software between users and cloud services that enforces policy and shows which services are in use.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 31,
    "acronym": "CCMP",
    "expansion": "Counter Mode with Cipher Block Chaining Message Authentication Code Protocol",
    "definition": "WPA2's encryption and integrity protocol, built on AES.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 32,
    "acronym": "CDN",
    "expansion": "Content Delivery Network",
    "definition": "Servers around the world that cache a site's content; they absorb floods and hide the origin server.",
    "domain": 4,
    "sub": 10,
    "subdomain": "Denial-of-Service"
  },
  {
    "id": 33,
    "acronym": "CIA",
    "expansion": "Confidentiality, Integrity, and Availability",
    "definition": "The three goals of information security: data kept from people who shouldn't see it, unchanged except by people allowed to change it, and reachable when it's needed.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 34,
    "acronym": "CNAME",
    "expansion": "Canonical Name",
    "definition": "The DNS record that makes one host name an alias of another.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 35,
    "acronym": "CORS",
    "expansion": "Cross-Origin Resource Sharing",
    "definition": "Headers that let a site allow other origins to read its responses; a loose policy leaks data.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 36,
    "acronym": "CRIME",
    "expansion": "Compression Ratio Info-leak Made Easy",
    "definition": "An attack on compression in TLS or SPDY that recovers secret cookies one byte at a time from the compressed sizes.",
    "domain": 4,
    "sub": 11,
    "subdomain": "Session Hijacking"
  },
  {
    "id": 37,
    "acronym": "CRL",
    "expansion": "Certificate Revocation List",
    "definition": "The list a certificate authority publishes of certificates it has revoked.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 38,
    "acronym": "CRLF",
    "expansion": "Carriage Return Line Feed",
    "definition": "The characters that end a line in HTTP (%0d%0a). Injecting them splits responses or poisons caches.",
    "domain": 5,
    "sub": 13,
    "subdomain": "Hacking Web Servers"
  },
  {
    "id": 39,
    "acronym": "CSRF",
    "expansion": "Cross-Site Request Forgery",
    "definition": "Tricking a logged-in user's browser into sending a request they didn't mean to, riding on their session.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 40,
    "acronym": "CTI",
    "expansion": "Cyber Threat Intelligence",
    "definition": "Collected and analysed knowledge of attackers, their aims and their methods, used to make security decisions before an attack lands.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 41,
    "acronym": "CVE",
    "expansion": "Common Vulnerabilities and Exposures",
    "definition": "The public list giving each known vulnerability one identifier, a year and a number (Log4Shell is 2021-44228); run by MITRE.",
    "domain": 3,
    "sub": 5,
    "subdomain": "Vulnerability Analysis"
  },
  {
    "id": 42,
    "acronym": "CVSS",
    "expansion": "Common Vulnerability Scoring System",
    "definition": "The open standard that scores a vulnerability's severity from 0.0 to 10.0, from base, temporal and environmental metrics.",
    "domain": 3,
    "sub": 5,
    "subdomain": "Vulnerability Analysis"
  },
  {
    "id": 43,
    "acronym": "CWE",
    "expansion": "Common Weakness Enumeration",
    "definition": "MITRE's list of the kinds of weakness in software and hardware (number 79 is cross-site scripting) that lead to vulnerabilities.",
    "domain": 3,
    "sub": 5,
    "subdomain": "Vulnerability Analysis"
  },
  {
    "id": 44,
    "acronym": "DAI",
    "expansion": "Dynamic ARP Inspection",
    "definition": "A switch feature that drops ARP replies that don't match the DHCP snooping table, blocking ARP poisoning.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 45,
    "acronym": "DAST",
    "expansion": "Dynamic Application Security Testing",
    "definition": "Testing a running application from outside by sending it attacks.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 46,
    "acronym": "DBMS",
    "expansion": "Database Management System",
    "definition": "The software that runs a database, such as MySQL, Microsoft SQL Server or Oracle; injection syntax depends on which one.",
    "domain": 5,
    "sub": 15,
    "subdomain": "SQL Injection"
  },
  {
    "id": 47,
    "acronym": "DCS",
    "expansion": "Distributed Control System",
    "definition": "The control system of one plant, with its controllers spread across the process.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 48,
    "acronym": "DDoS",
    "expansion": "Distributed Denial of Service",
    "definition": "A denial-of-service attack sent from many machines at once, usually a botnet, so the flood is too big to block at one source.",
    "domain": 4,
    "sub": 10,
    "subdomain": "Denial-of-Service"
  },
  {
    "id": 49,
    "acronym": "DEP",
    "expansion": "Data Execution Prevention",
    "definition": "Marking memory such as the stack as not executable, so code injected there can't run.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 50,
    "acronym": "DES",
    "expansion": "Data Encryption Standard",
    "definition": "The old symmetric cipher with a 56-bit key, now quick to brute-force.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 51,
    "acronym": "DH",
    "expansion": "Diffie-Hellman",
    "definition": "A key exchange letting two parties agree a shared secret over an open channel.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 52,
    "acronym": "DHCP",
    "expansion": "Dynamic Host Configuration Protocol",
    "definition": "The protocol that hands out IP addresses and settings (UDP 67 and 68); starvation and rogue-server attacks target it.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 53,
    "acronym": "DLL",
    "expansion": "Dynamic Link Library",
    "definition": "A shared Windows code library. Hijacking one means planting a malicious copy where a program will load it first.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 54,
    "acronym": "DMCA",
    "expansion": "Digital Millennium Copyright Act",
    "definition": "The US copyright law of 1998 that, among other things, makes it illegal to get around technical protections on copyrighted works.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 55,
    "acronym": "DMZ",
    "expansion": "Demilitarized Zone",
    "definition": "A network between the internet and the inside network that holds public servers, so a break-in there doesn't reach inside.",
    "domain": 4,
    "sub": 12,
    "subdomain": "Evading IDS, Firewalls, and Honeypots"
  },
  {
    "id": 56,
    "acronym": "DNP3",
    "expansion": "Distributed Network Protocol 3",
    "definition": "A SCADA protocol used by utilities, originally with no authentication.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 57,
    "acronym": "DNS",
    "expansion": "Domain Name System",
    "definition": "The internet's directory that turns names such as example.com into IP addresses; its records reveal a target's mail servers, name servers and hosts.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 58,
    "acronym": "DNSSEC",
    "expansion": "Domain Name System Security Extensions",
    "definition": "Digital signatures on DNS records so a resolver can tell a real answer from a forged one; a defence against DNS spoofing.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 59,
    "acronym": "DOM",
    "expansion": "Document Object Model",
    "definition": "The browser's live structure of a page; cross-site scripting based on it happens entirely inside the page's own script.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 60,
    "acronym": "DoS",
    "expansion": "Denial of Service",
    "definition": "An attack that makes a system or network unavailable to the people who should use it, by flooding it or crashing it.",
    "domain": 4,
    "sub": 10,
    "subdomain": "Denial-of-Service"
  },
  {
    "id": 61,
    "acronym": "DPA",
    "expansion": "Data Protection Act 2018",
    "definition": "The United Kingdom's law on processing personal data, which works alongside the UK's own version of the GDPR.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 62,
    "acronym": "DRDoS",
    "expansion": "Distributed Reflection Denial of Service",
    "definition": "Sending requests with the victim's address forged to many servers, which all reply to the victim at once.",
    "domain": 4,
    "sub": 10,
    "subdomain": "Denial-of-Service"
  },
  {
    "id": 63,
    "acronym": "DROWN",
    "expansion": "Decrypting RSA with Obsolete and Weakened eNcryption",
    "definition": "An attack that uses a server's leftover SSLv2 support to decrypt its modern TLS sessions.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 64,
    "acronym": "DSA",
    "expansion": "Digital Signature Algorithm",
    "definition": "The US government's standard algorithm for digital signatures.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 65,
    "acronym": "EAP",
    "expansion": "Extensible Authentication Protocol",
    "definition": "The framework of authentication methods (certificate-based TLS, PEAP and others) carried by 802.1X for WPA-Enterprise Wi-Fi.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 66,
    "acronym": "EC2",
    "expansion": "Elastic Compute Cloud",
    "definition": "AWS's virtual server service.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 67,
    "acronym": "ECC",
    "expansion": "Elliptic Curve Cryptography",
    "definition": "Public-key cryptography on elliptic curves: short keys as strong as much longer RSA keys.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 68,
    "acronym": "EDR",
    "expansion": "Endpoint Detection and Response",
    "definition": "Security software on every endpoint that records activity, detects attacks and lets responders isolate the machine.",
    "domain": 3,
    "sub": 7,
    "subdomain": "Malware Threats"
  },
  {
    "id": 69,
    "acronym": "EIP",
    "expansion": "Extended Instruction Pointer",
    "definition": "The 32-bit x86 register holding the address of the next instruction; a stack buffer overflow overwrites it to take control.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 70,
    "acronym": "ELF",
    "expansion": "Executable and Linkable Format",
    "definition": "The Linux and Unix file format for programs and libraries.",
    "domain": 3,
    "sub": 7,
    "subdomain": "Malware Threats"
  },
  {
    "id": 71,
    "acronym": "FaaS",
    "expansion": "Function as a Service",
    "definition": "Serverless computing: code runs as functions on demand, with no server to manage.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 72,
    "acronym": "FIN",
    "expansion": "Finish",
    "definition": "The TCP flag that closes a connection politely; a scan that sends it alone gets a reset from a closed port and silence from an open one.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 73,
    "acronym": "FISMA",
    "expansion": "Federal Information Security Modernization Act",
    "definition": "The US law (2014, updating the 2002 Management Act) requiring every federal agency to build, document and run an information security program.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 74,
    "acronym": "FTP",
    "expansion": "File Transfer Protocol",
    "definition": "The old protocol for moving files between hosts (TCP 20 and 21) that sends passwords in clear text; an anonymous login is a classic finding.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 75,
    "acronym": "GCMP",
    "expansion": "Galois/Counter Mode Protocol",
    "definition": "The AES-GCM encryption protocol of WPA3's stronger modes.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 76,
    "acronym": "GCP",
    "expansion": "Google Cloud Platform",
    "definition": "Google's cloud platform.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 77,
    "acronym": "GDPR",
    "expansion": "General Data Protection Regulation",
    "definition": "The European Union's data protection law: personal data must be processed lawfully and kept secure, and breaches reported, with heavy fines for failures.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 78,
    "acronym": "GHDB",
    "expansion": "Google Hacking Database",
    "definition": "A public collection of Google search queries (dorks) that find exposed files, login pages and vulnerable systems.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 79,
    "acronym": "GPG",
    "expansion": "GNU Privacy Guard",
    "definition": "The free implementation of the OpenPGP standard.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 80,
    "acronym": "HIDS",
    "expansion": "Host-based Intrusion Detection System",
    "definition": "An IDS on one host, watching its files, logs and processes.",
    "domain": 4,
    "sub": 12,
    "subdomain": "Evading IDS, Firewalls, and Honeypots"
  },
  {
    "id": 81,
    "acronym": "HIPAA",
    "expansion": "Health Insurance Portability and Accountability Act",
    "definition": "The US law that protects patients' health information and sets security and privacy rules for everyone who handles it.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 82,
    "acronym": "HMAC",
    "expansion": "Hash-based Message Authentication Code",
    "definition": "A hash keyed with a secret, proving a message is unchanged and came from someone holding the key.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 83,
    "acronym": "HMI",
    "expansion": "Human-Machine Interface",
    "definition": "The screen operators use to watch and control an industrial process.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 84,
    "acronym": "HPP",
    "expansion": "HTTP Parameter Pollution",
    "definition": "Sending the same parameter twice so the filter and the application read different values.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 85,
    "acronym": "HSM",
    "expansion": "Hardware Security Module",
    "definition": "A tamper-resistant device that stores and uses keys so they never leave it.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 86,
    "acronym": "HSTS",
    "expansion": "HTTP Strict Transport Security",
    "definition": "A header telling browsers to reach a site over HTTPS only, which defeats SSL stripping.",
    "domain": 4,
    "sub": 11,
    "subdomain": "Session Hijacking"
  },
  {
    "id": 87,
    "acronym": "HTTP",
    "expansion": "Hypertext Transfer Protocol",
    "definition": "The web's request-and-response protocol (TCP 80), sent in clear text.",
    "domain": 5,
    "sub": 13,
    "subdomain": "Hacking Web Servers"
  },
  {
    "id": 88,
    "acronym": "HTTPS",
    "expansion": "Hypertext Transfer Protocol Secure",
    "definition": "HTTP carried inside TLS (TCP 443), so requests and responses are encrypted.",
    "domain": 5,
    "sub": 13,
    "subdomain": "Hacking Web Servers"
  },
  {
    "id": 89,
    "acronym": "HVAC",
    "expansion": "Heating, Ventilation, and Air Conditioning",
    "definition": "Building climate systems, often networked, and a way into corporate networks.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 90,
    "acronym": "IaaS",
    "expansion": "Infrastructure as a Service",
    "definition": "Renting virtual machines, storage and networks; the customer looks after everything from the operating system up.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 91,
    "acronym": "IAM",
    "expansion": "Identity and Access Management",
    "definition": "The processes and tools that create user identities and control what each identity may reach, on premises and in the cloud.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 92,
    "acronym": "ICMP",
    "expansion": "Internet Control Message Protocol",
    "definition": "The protocol for network error and diagnostic messages, such as echo request and reply (ping) and time exceeded (traceroute).",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 93,
    "acronym": "ICS",
    "expansion": "Industrial Control System",
    "definition": "The systems that run industrial processes: SCADA, DCS and PLCs.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 94,
    "acronym": "IDOR",
    "expansion": "Insecure Direct Object Reference",
    "definition": "Changing an ID in a request (invoice=1001 to 1002) to reach records that belong to someone else.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 95,
    "acronym": "IDS",
    "expansion": "Intrusion Detection System",
    "definition": "A system that watches traffic or a host for signs of attack and raises alerts.",
    "domain": 4,
    "sub": 12,
    "subdomain": "Evading IDS, Firewalls, and Honeypots"
  },
  {
    "id": 96,
    "acronym": "IH&R",
    "expansion": "Incident Handling and Response",
    "definition": "The organized process for an attack: prepare, detect and analyse, contain, remove the cause, recover, and learn from it afterwards.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 97,
    "acronym": "IIoT",
    "expansion": "Industrial Internet of Things",
    "definition": "Networked sensors and devices in industry that join OT to IT networks.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 98,
    "acronym": "IIS",
    "expansion": "Internet Information Services",
    "definition": "Microsoft's web server.",
    "domain": 5,
    "sub": 13,
    "subdomain": "Hacking Web Servers"
  },
  {
    "id": 99,
    "acronym": "IKE",
    "expansion": "Internet Key Exchange",
    "definition": "The protocol that negotiates keys for IPsec (UDP 500). Probing it fingerprints a VPN gateway.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 100,
    "acronym": "IMDS",
    "expansion": "Instance Metadata Service",
    "definition": "The address 169.254.169.254 that gives a cloud VM its settings and temporary credentials; SSRF to it can steal them.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 101,
    "acronym": "IoC",
    "expansion": "Indicator of Compromise",
    "definition": "Evidence that an attack has happened, such as a known-bad file hash, IP address, domain or registry key found on a system.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 102,
    "acronym": "IoT",
    "expansion": "Internet of Things",
    "definition": "Everyday devices with network connections: cameras, sensors, smart appliances.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 103,
    "acronym": "IPID",
    "expansion": "IP Identification",
    "definition": "The ID number in an IP header. An idle (zombie) scan watches a quiet host's ID numbers go up to learn whether a target's port is open.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 104,
    "acronym": "IPS",
    "expansion": "Intrusion Prevention System",
    "definition": "An IDS placed in the path of traffic, so it can also block what it detects.",
    "domain": 4,
    "sub": 12,
    "subdomain": "Evading IDS, Firewalls, and Honeypots"
  },
  {
    "id": 105,
    "acronym": "IPsec",
    "expansion": "Internet Protocol Security",
    "definition": "The protocol suite that authenticates and encrypts IP packets, used for site-to-site and remote-access VPNs.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 106,
    "acronym": "ISMS",
    "expansion": "Information Security Management System",
    "definition": "An organization's set of policies, processes and controls for managing information risk; ISO/IEC 27001 sets the requirements for one.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 107,
    "acronym": "ISN",
    "expansion": "Initial Sequence Number",
    "definition": "The starting TCP sequence number of a connection; predicting it lets an attacker inject packets into the session.",
    "domain": 4,
    "sub": 11,
    "subdomain": "Session Hijacking"
  },
  {
    "id": 108,
    "acronym": "IV",
    "expansion": "Initialization Vector",
    "definition": "A value mixed with the key so the same data encrypts differently each time; WEP's 24-bit one repeats, which breaks it.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 109,
    "acronym": "JTAG",
    "expansion": "Joint Test Action Group",
    "definition": "The hardware debugging interface on circuit boards; its pins, left open, let an attacker read or rewrite the firmware.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 110,
    "acronym": "KDC",
    "expansion": "Key Distribution Center",
    "definition": "The Kerberos server, on a domain controller, that issues ticket-granting tickets and service tickets.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 111,
    "acronym": "KRACK",
    "expansion": "Key Reinstallation Attack",
    "definition": "The 2017 attack that made WPA2 reuse a key by replaying handshake messages.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 112,
    "acronym": "LDAP",
    "expansion": "Lightweight Directory Access Protocol",
    "definition": "The protocol for querying a directory such as Active Directory (TCP 389, or 636 over TLS). An anonymous bind can leak users and groups.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 113,
    "acronym": "LFI",
    "expansion": "Local File Inclusion",
    "definition": "Making the application include a file from the server itself, such as ../../etc/passwd.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 114,
    "acronym": "LLMNR",
    "expansion": "Link-Local Multicast Name Resolution",
    "definition": "A Windows name-lookup fallback. An attacker on the LAN answers its queries to capture NTLM hashes (with NBT-NS).",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 115,
    "acronym": "LM",
    "expansion": "LAN Manager",
    "definition": "The old Windows password hash: it upper-cases the password and splits it into two 7-character halves, so it's cracked in moments.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 116,
    "acronym": "LOLBin",
    "expansion": "Living-off-the-Land Binary",
    "definition": "A program already on the system (PowerShell, certutil, mshta) that an attacker misuses, so nothing new has to be dropped; fileless malware works this way.",
    "domain": 3,
    "sub": 7,
    "subdomain": "Malware Threats"
  },
  {
    "id": 117,
    "acronym": "MAC",
    "expansion": "Mandatory Access Control",
    "definition": "Access decided by the system from labels and clearances (such as Secret or Top Secret); users can't change it, not even for their own files.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 118,
    "acronym": "MAC",
    "expansion": "Media Access Control address",
    "definition": "The hardware address of a network interface (48 bits, written like 00:1A:2B:3C:4D:5E); switches forward frames by it.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 119,
    "acronym": "MD5",
    "expansion": "Message Digest 5",
    "definition": "A 128-bit hash broken by collisions; fit only for a checksum now.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 120,
    "acronym": "MDM",
    "expansion": "Mobile Device Management",
    "definition": "Software that enrols and manages an organization's phones and tablets: policies, apps and remote wipe.",
    "domain": 7,
    "sub": 17,
    "subdomain": "Hacking Mobile Platforms"
  },
  {
    "id": 121,
    "acronym": "MFA",
    "expansion": "Multi-Factor Authentication",
    "definition": "Needing two or more kinds of proof to log in (something you know, have or are), so a stolen password alone isn't enough.",
    "domain": 4,
    "sub": 9,
    "subdomain": "Social Engineering"
  },
  {
    "id": 122,
    "acronym": "MIB",
    "expansion": "Management Information Base",
    "definition": "The database of objects an SNMP agent exposes, each one named by an OID.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 123,
    "acronym": "MitB",
    "expansion": "Man-in-the-Browser",
    "definition": "Malware inside the browser that changes pages and transactions as the user makes them, even over HTTPS.",
    "domain": 4,
    "sub": 11,
    "subdomain": "Session Hijacking"
  },
  {
    "id": 124,
    "acronym": "MITM",
    "expansion": "Man-in-the-Middle",
    "definition": "An attack where the attacker sits unseen between two parties, reading or changing what they send each other.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 125,
    "acronym": "MX",
    "expansion": "Mail Exchanger",
    "definition": "The DNS record naming the server that receives email for a domain.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 126,
    "acronym": "NAC",
    "expansion": "Network Access Control",
    "definition": "Checking a device's identity and health before letting it join the network.",
    "domain": 4,
    "sub": 12,
    "subdomain": "Evading IDS, Firewalls, and Honeypots"
  },
  {
    "id": 127,
    "acronym": "NAT",
    "expansion": "Network Address Translation",
    "definition": "Rewriting private addresses to a public one at the network's edge, which hides the inside addresses.",
    "domain": 4,
    "sub": 12,
    "subdomain": "Evading IDS, Firewalls, and Honeypots"
  },
  {
    "id": 128,
    "acronym": "NBT-NS",
    "expansion": "NetBIOS Name Service",
    "definition": "The older name-lookup fallback, poisoned together with LLMNR to capture password hashes.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 129,
    "acronym": "NDA",
    "expansion": "Non-Disclosure Agreement",
    "definition": "The contract an ethical hacker signs promising to keep the client's information, and everything the test finds, confidential.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 130,
    "acronym": "NetBIOS",
    "expansion": "Network Basic Input/Output System",
    "definition": "The old Windows naming and session service (UDP 137 and 138, TCP 139). Enumerating it lists a host's name, workgroup, shares and logged-on users.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 131,
    "acronym": "NFC",
    "expansion": "Near-Field Communication",
    "definition": "Radio over a few centimetres for payments and pairing; relay attacks stretch its range.",
    "domain": 7,
    "sub": 17,
    "subdomain": "Hacking Mobile Platforms"
  },
  {
    "id": 132,
    "acronym": "NFS",
    "expansion": "Network File System",
    "definition": "The Unix and Linux file-sharing protocol (port 2049). Listing its exports shows shared directories and who may mount them.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 133,
    "acronym": "NIC",
    "expansion": "Network Interface Card",
    "definition": "A computer's network adapter. In promiscuous mode it passes every frame to the sniffer, not only those addressed to it.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 134,
    "acronym": "NIDS",
    "expansion": "Network-based Intrusion Detection System",
    "definition": "An IDS watching the traffic on a network segment.",
    "domain": 4,
    "sub": 12,
    "subdomain": "Evading IDS, Firewalls, and Honeypots"
  },
  {
    "id": 135,
    "acronym": "NOP",
    "expansion": "No Operation",
    "definition": "An instruction that does nothing; a sled of them leads the processor down to the shellcode in a buffer overflow.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 136,
    "acronym": "NS",
    "expansion": "Name Server",
    "definition": "The DNS record naming the authoritative servers for a domain; it shows where to ask for a zone transfer.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 137,
    "acronym": "NSE",
    "expansion": "Nmap Scripting Engine",
    "definition": "Nmap's built-in scripting (in Lua) that runs scripts to detect versions, enumerate services and check for vulnerabilities.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 138,
    "acronym": "NSG",
    "expansion": "Network Security Group",
    "definition": "Azure's set of firewall rules for subnets and network interfaces.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 139,
    "acronym": "NTFS",
    "expansion": "New Technology File System",
    "definition": "The Windows file system. Its alternate data streams can hide files behind ordinary ones.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 140,
    "acronym": "NTLM",
    "expansion": "NT LAN Manager",
    "definition": "Microsoft's challenge-response authentication. Its hashes can be cracked, relayed, or reused in pass-the-hash attacks.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 141,
    "acronym": "NTP",
    "expansion": "Network Time Protocol",
    "definition": "The protocol that keeps clocks in step (UDP 123). Querying a time server can reveal the hosts that use it.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 142,
    "acronym": "NVD",
    "expansion": "National Vulnerability Database",
    "definition": "NIST's database of CVE records with CVSS scores, the affected products and links to fixes.",
    "domain": 3,
    "sub": 5,
    "subdomain": "Vulnerability Analysis"
  },
  {
    "id": 143,
    "acronym": "OCSP",
    "expansion": "Online Certificate Status Protocol",
    "definition": "A real-time query asking whether a certificate is still valid.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 144,
    "acronym": "OOB",
    "expansion": "Out-of-Band",
    "definition": "SQL injection that gets data out through another channel, such as a DNS or HTTP request made by the database server.",
    "domain": 5,
    "sub": 15,
    "subdomain": "SQL Injection"
  },
  {
    "id": 145,
    "acronym": "OSINT",
    "expansion": "Open-Source Intelligence",
    "definition": "Information gathered from public sources: websites, search engines, social media, job adverts and public records. Footprinting runs on it.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 146,
    "acronym": "OT",
    "expansion": "Operational Technology",
    "definition": "The hardware and software that watch and control physical equipment and processes in industry.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 147,
    "acronym": "OTP",
    "expansion": "One-Time Password",
    "definition": "A code good for one login only, sent by text or made by an app.",
    "domain": 7,
    "sub": 17,
    "subdomain": "Hacking Mobile Platforms"
  },
  {
    "id": 148,
    "acronym": "OWASP",
    "expansion": "Open Worldwide Application Security Project",
    "definition": "The non-profit community behind the Top 10 web application security risks, the testing guides and tools such as ZAP.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 149,
    "acronym": "PaaS",
    "expansion": "Platform as a Service",
    "definition": "A ready platform to run code on; the provider looks after the operating system and runtime.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 150,
    "acronym": "PBKDF2",
    "expansion": "Password-Based Key Derivation Function 2",
    "definition": "A function that turns a password into a key by hashing it thousands of times with a salt, which slows cracking.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 151,
    "acronym": "PCI DSS",
    "expansion": "Payment Card Industry Data Security Standard",
    "definition": "The security standard that every organization storing, processing or sending cardholder data must meet.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 152,
    "acronym": "PDoS",
    "expansion": "Permanent Denial of Service",
    "definition": "An attack that damages a device's hardware or firmware so badly it must be replaced (phlashing).",
    "domain": 4,
    "sub": 10,
    "subdomain": "Denial-of-Service"
  },
  {
    "id": 153,
    "acronym": "PE",
    "expansion": "Portable Executable",
    "definition": "The Windows file format for programs and DLLs; static malware analysis reads its headers, sections and imports.",
    "domain": 3,
    "sub": 7,
    "subdomain": "Malware Threats"
  },
  {
    "id": 154,
    "acronym": "PGP",
    "expansion": "Pretty Good Privacy",
    "definition": "Encryption and signing of email and files, trusted through a web of trust.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 155,
    "acronym": "PII",
    "expansion": "Personally Identifiable Information",
    "definition": "Any information that can identify a person on its own or with other data, such as a name, ID number, address or fingerprint.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 156,
    "acronym": "PKI",
    "expansion": "Public Key Infrastructure",
    "definition": "The certificate authorities, certificates, policies and software that bind public keys to identities.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 157,
    "acronym": "PLC",
    "expansion": "Programmable Logic Controller",
    "definition": "A rugged industrial computer controlling machines; changing its logic changes the physical process.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 158,
    "acronym": "PoC",
    "expansion": "Proof of Concept",
    "definition": "Code or steps that show a vulnerability really can be exploited, without doing the full harm.",
    "domain": 3,
    "sub": 5,
    "subdomain": "Vulnerability Analysis"
  },
  {
    "id": 159,
    "acronym": "PSH",
    "expansion": "Push",
    "definition": "The TCP flag that tells the receiver to pass data to the application at once; an Xmas scan sets it with FIN and URG.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 160,
    "acronym": "PSK",
    "expansion": "Pre-Shared Key",
    "definition": "One passphrase every user of the network shares (WPA2-Personal).",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 161,
    "acronym": "PTR",
    "expansion": "Pointer",
    "definition": "The DNS record for reverse lookups: it maps an IP address back to a host name.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 162,
    "acronym": "QR",
    "expansion": "Quick Response code",
    "definition": "A square barcode a phone camera reads; quishing hides a phishing link in one.",
    "domain": 4,
    "sub": 9,
    "subdomain": "Social Engineering"
  },
  {
    "id": 163,
    "acronym": "RADIUS",
    "expansion": "Remote Authentication Dial-In User Service",
    "definition": "The server protocol that checks users' credentials for WPA-Enterprise and many VPNs.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 164,
    "acronym": "RASP",
    "expansion": "Runtime Application Self-Protection",
    "definition": "Protection built into the running application that detects and blocks attacks from the inside.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 165,
    "acronym": "RAT",
    "expansion": "Remote Access Trojan",
    "definition": "Malware that gives an attacker hidden remote control of a computer: its files, screen, webcam and keystrokes.",
    "domain": 3,
    "sub": 7,
    "subdomain": "Malware Threats"
  },
  {
    "id": 166,
    "acronym": "RBAC",
    "expansion": "Role-Based Access Control",
    "definition": "Access given by job role: a user gets the permissions of the roles they hold, not grants made one by one.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 167,
    "acronym": "RC4",
    "expansion": "Rivest Cipher 4",
    "definition": "A stream cipher once used in WEP and SSL, now broken.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 168,
    "acronym": "RCE",
    "expansion": "Remote Code Execution",
    "definition": "A flaw that lets an attacker run their own code on a system from across the network: the most severe kind.",
    "domain": 3,
    "sub": 5,
    "subdomain": "Vulnerability Analysis"
  },
  {
    "id": 169,
    "acronym": "RDP",
    "expansion": "Remote Desktop Protocol",
    "definition": "Microsoft's protocol for working on a Windows machine's desktop over the network (TCP 3389); left open to the internet, it draws password attacks.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 170,
    "acronym": "REST",
    "expansion": "Representational State Transfer",
    "definition": "The common style of web API: HTTP methods on URLs, usually exchanging JSON.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 171,
    "acronym": "RFI",
    "expansion": "Remote File Inclusion",
    "definition": "Making the application include a file from the attacker's server, which runs the attacker's code.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 172,
    "acronym": "RFID",
    "expansion": "Radio-Frequency Identification",
    "definition": "Tags read by radio, as in building badges; many can be read from a distance and cloned.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 173,
    "acronym": "RIPE NCC",
    "expansion": "Réseaux IP Européens Network Coordination Centre",
    "definition": "The regional internet registry for Europe, the Middle East and parts of Central Asia.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 174,
    "acronym": "RIR",
    "expansion": "Regional Internet Registry",
    "definition": "One of the five organizations that hand out IP addresses and AS numbers in a region and run a whois service for them.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 175,
    "acronym": "RoE",
    "expansion": "Rules of Engagement",
    "definition": "The agreed limits of a test: which systems, which techniques, what hours, and whom to call if something breaks.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 176,
    "acronym": "ROP",
    "expansion": "Return-Oriented Programming",
    "definition": "An exploit technique chaining short pieces of a program's own code (gadgets) to get around DEP.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 177,
    "acronym": "RPC",
    "expansion": "Remote Procedure Call",
    "definition": "A way for one program to run a function on another computer. Enumerating it (rpcinfo, port 111) lists the services a host offers.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 178,
    "acronym": "RSA",
    "expansion": "Rivest-Shamir-Adleman",
    "definition": "The public-key algorithm whose strength rests on how hard it is to factor very large numbers.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 179,
    "acronym": "RST",
    "expansion": "Reset",
    "definition": "The TCP flag that aborts a connection at once; closed ports answer most probes with it.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 180,
    "acronym": "RTU",
    "expansion": "Remote Terminal Unit",
    "definition": "A field device that links distant sensors and equipment to a SCADA system.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 181,
    "acronym": "S/MIME",
    "expansion": "Secure/Multipurpose Internet Mail Extensions",
    "definition": "Email encryption and signing with certificates from a certificate authority.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 182,
    "acronym": "S3",
    "expansion": "Simple Storage Service",
    "definition": "AWS's object storage; a bucket left open to the public is the classic cloud data leak.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 183,
    "acronym": "SaaS",
    "expansion": "Software as a Service",
    "definition": "Finished applications run by the provider and used over the internet.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 184,
    "acronym": "SACK",
    "expansion": "Selective Acknowledgment",
    "definition": "A TCP option acknowledging blocks of data received out of order; crafted ones can crash or slow a host (the 2019 Linux panic flaw).",
    "domain": 4,
    "sub": 10,
    "subdomain": "Denial-of-Service"
  },
  {
    "id": 185,
    "acronym": "SAE",
    "expansion": "Simultaneous Authentication of Equals",
    "definition": "WPA3's password-based key exchange (the Dragonfly handshake), which resists offline dictionary attacks.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 186,
    "acronym": "SAM",
    "expansion": "Security Account Manager",
    "definition": "The Windows database holding local accounts' password hashes, kept in the System32\\config folder.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 187,
    "acronym": "SAML",
    "expansion": "Security Assertion Markup Language",
    "definition": "An XML standard for single sign-on, in which an identity provider vouches for a user to a service.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 188,
    "acronym": "SAST",
    "expansion": "Static Application Security Testing",
    "definition": "Finding flaws by examining source code without running it.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 189,
    "acronym": "SCADA",
    "expansion": "Supervisory Control and Data Acquisition",
    "definition": "Systems that monitor and control equipment spread over large areas, such as pipelines and power grids.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 190,
    "acronym": "SCTP",
    "expansion": "Stream Control Transmission Protocol",
    "definition": "A transport protocol carrying several streams in one connection; scanned with INIT chunks (an open port answers INIT-ACK) and COOKIE ECHO chunks.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 191,
    "acronym": "SDR",
    "expansion": "Software-Defined Radio",
    "definition": "A radio whose workings run in software, used to capture and replay IoT radio signals.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 192,
    "acronym": "SHA",
    "expansion": "Secure Hash Algorithm",
    "definition": "NIST's family of hash functions: the 160-bit first version (now broken), the second (such as its 256-bit form) and the third.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 193,
    "acronym": "SID",
    "expansion": "Security Identifier",
    "definition": "The unique value Windows gives every user, group and computer account. Enumerating SIDs reveals account names, even a renamed Administrator (RID 500).",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 194,
    "acronym": "SID",
    "expansion": "Session ID",
    "definition": "The token a web application gives a logged-in user; stealing, guessing or fixing it lets an attacker take over the session.",
    "domain": 4,
    "sub": 11,
    "subdomain": "Session Hijacking"
  },
  {
    "id": 195,
    "acronym": "SIEM",
    "expansion": "Security Information and Event Management",
    "definition": "A system that collects logs from across the network, correlates them and raises alerts on suspicious patterns.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 196,
    "acronym": "SIM",
    "expansion": "Subscriber Identity Module",
    "definition": "The card that ties a phone to a mobile account; a swap attack moves the victim's number to the attacker's card.",
    "domain": 7,
    "sub": 17,
    "subdomain": "Hacking Mobile Platforms"
  },
  {
    "id": 197,
    "acronym": "SIP",
    "expansion": "Session Initiation Protocol",
    "definition": "The signalling protocol that sets up VoIP calls (port 5060, or 5061 over TLS). Enumerating it lists phone extensions.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 198,
    "acronym": "SIS",
    "expansion": "Safety Instrumented System",
    "definition": "An independent system that shuts a process down safely when it goes beyond safe limits.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 199,
    "acronym": "SMB",
    "expansion": "Server Message Block",
    "definition": "The Windows file and printer sharing protocol (TCP 445). Enumerating it lists shares, users and the operating system.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 200,
    "acronym": "SMS",
    "expansion": "Short Message Service",
    "definition": "Text messaging; smishing is phishing sent by text message.",
    "domain": 4,
    "sub": 9,
    "subdomain": "Social Engineering"
  },
  {
    "id": 201,
    "acronym": "SMTP",
    "expansion": "Simple Mail Transfer Protocol",
    "definition": "The protocol that sends email (TCP 25). Its VRFY, EXPN and RCPT TO commands can confirm which user names exist.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 202,
    "acronym": "SNMP",
    "expansion": "Simple Network Management Protocol",
    "definition": "The protocol for monitoring and managing network devices (UDP 161). A guessable community string such as \"public\" lets an attacker read a device's configuration.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 203,
    "acronym": "SOA",
    "expansion": "Start of Authority",
    "definition": "The DNS record that names a zone's primary name server and its administrator, with the zone's serial number and refresh timers.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 204,
    "acronym": "SOAP",
    "expansion": "Simple Object Access Protocol",
    "definition": "An XML messaging protocol for web services, described by a WSDL file.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 205,
    "acronym": "SOC",
    "expansion": "Security Operations Center",
    "definition": "The team, and the room, that watch an organization's systems around the clock to detect and respond to attacks.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 206,
    "acronym": "SOX",
    "expansion": "Sarbanes-Oxley Act",
    "definition": "The US law of 2002 requiring public companies to report their finances accurately, including controls over the systems that produce the figures.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 207,
    "acronym": "SPAN",
    "expansion": "Switched Port Analyzer",
    "definition": "A switch feature that copies a port's traffic to a monitoring port: port mirroring.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 208,
    "acronym": "SPN",
    "expansion": "Service Principal Name",
    "definition": "The name that ties a Kerberos service to the account running it; Kerberoasting asks for tickets for accounts that have one.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 209,
    "acronym": "SQL",
    "expansion": "Structured Query Language",
    "definition": "The language for reading and changing relational databases.",
    "domain": 5,
    "sub": 15,
    "subdomain": "SQL Injection"
  },
  {
    "id": 210,
    "acronym": "SQLi",
    "expansion": "SQL Injection",
    "definition": "Slipping SQL into input so the application's query does something else: dump tables, bypass a login, or run commands.",
    "domain": 5,
    "sub": 15,
    "subdomain": "SQL Injection"
  },
  {
    "id": 211,
    "acronym": "SRV",
    "expansion": "Service",
    "definition": "The DNS record giving the host and port that offer something, such as a domain's SIP or LDAP servers; it reveals domain controllers.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 212,
    "acronym": "SS7",
    "expansion": "Signaling System No. 7",
    "definition": "The old protocol carriers use to route calls and texts; its weaknesses let attackers read text-message codes and track phones.",
    "domain": 7,
    "sub": 17,
    "subdomain": "Hacking Mobile Platforms"
  },
  {
    "id": 213,
    "acronym": "SSDP",
    "expansion": "Simple Service Discovery Protocol",
    "definition": "The protocol Universal Plug and Play devices use to announce themselves; scanning it exposes devices and their flaws.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 214,
    "acronym": "SSH",
    "expansion": "Secure Shell",
    "definition": "The encrypted protocol for remote login and commands (TCP 22).",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 215,
    "acronym": "SSID",
    "expansion": "Service Set Identifier",
    "definition": "A wireless network's name. Hiding it doesn't secure the network.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 216,
    "acronym": "SSL",
    "expansion": "Secure Sockets Layer",
    "definition": "TLS's predecessor, retired after attacks such as POODLE and DROWN.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 217,
    "acronym": "SSRF",
    "expansion": "Server-Side Request Forgery",
    "definition": "Making a server send requests where the attacker chooses, often to internal systems or a cloud metadata service.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 218,
    "acronym": "STP",
    "expansion": "Spanning Tree Protocol",
    "definition": "The protocol that stops switching loops. An attacker sending BPDUs can become the root bridge and see traffic.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 219,
    "acronym": "SYN",
    "expansion": "Synchronize",
    "definition": "The TCP flag that opens a connection; a half-open (stealth) scan sends it and reads the reply without finishing the handshake.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 220,
    "acronym": "TCP",
    "expansion": "Transmission Control Protocol",
    "definition": "The connection-oriented transport protocol: it opens a session with a three-way handshake (SYN, SYN-ACK, ACK) and delivers data reliably and in order.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 221,
    "acronym": "TFTP",
    "expansion": "Trivial File Transfer Protocol",
    "definition": "A bare file transfer protocol with no authentication (UDP 69), often used to load network devices' configurations.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 222,
    "acronym": "TGS",
    "expansion": "Ticket-Granting Service",
    "definition": "The Kerberos service that issues service tickets. Kerberoasting requests them to crack service accounts' passwords offline.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 223,
    "acronym": "TGT",
    "expansion": "Ticket-Granting Ticket",
    "definition": "The Kerberos ticket a user receives at login and shows to get service tickets; forging one is a golden ticket attack.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 224,
    "acronym": "TKIP",
    "expansion": "Temporal Key Integrity Protocol",
    "definition": "WPA's encryption, a wrapper round RC4 with a key per packet; retired.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 225,
    "acronym": "TLD",
    "expansion": "Top-Level Domain",
    "definition": "The last part of a domain name, such as .com, .org or .uk. Finding a company's TLDs and subdomains maps its presence online.",
    "domain": 2,
    "sub": 2,
    "subdomain": "Footprinting and Reconnaissance"
  },
  {
    "id": 226,
    "acronym": "TLS",
    "expansion": "Transport Layer Security",
    "definition": "The protocol that encrypts web and other traffic; it replaced SSL.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 227,
    "acronym": "TPM",
    "expansion": "Trusted Platform Module",
    "definition": "A chip on the motherboard that stores keys and checks the boot, used by BitLocker.",
    "domain": 9,
    "sub": 20,
    "subdomain": "Cryptography"
  },
  {
    "id": 228,
    "acronym": "TTL",
    "expansion": "Time to Live",
    "definition": "The hop count in an IP packet, lowered by one at each router. Traceroute relies on it, and its starting value (64, 128, 255) hints at the operating system.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 229,
    "acronym": "TTP",
    "expansion": "Tactics, Techniques, and Procedures",
    "definition": "How an attacker works: the goal (tactic), the method used to reach it (technique) and the exact steps a group follows (procedure). Known TTPs help defenders recognise a group.",
    "domain": 1,
    "sub": 1,
    "subdomain": "Introduction to Ethical Hacking"
  },
  {
    "id": 230,
    "acronym": "UAC",
    "expansion": "User Account Control",
    "definition": "The Windows feature that asks before a program runs with administrator rights; attackers try to bypass it to escalate.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 231,
    "acronym": "UART",
    "expansion": "Universal Asynchronous Receiver-Transmitter",
    "definition": "A serial interface on circuit boards that often gives a root console on an IoT device.",
    "domain": 7,
    "sub": 18,
    "subdomain": "IoT and OT Hacking"
  },
  {
    "id": 232,
    "acronym": "UDP",
    "expansion": "User Datagram Protocol",
    "definition": "The connectionless transport protocol: no handshake and no delivery guarantee, which makes scanning it slow and its results hard to read.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 233,
    "acronym": "URG",
    "expansion": "Urgent",
    "definition": "The TCP flag marking data to be handled ahead of the rest of a segment; an Xmas scan sets it with FIN and PSH.",
    "domain": 2,
    "sub": 3,
    "subdomain": "Scanning Networks"
  },
  {
    "id": 234,
    "acronym": "VBA",
    "expansion": "Visual Basic for Applications",
    "definition": "The macro language in Microsoft Office; malicious macros in documents are a common way malware arrives.",
    "domain": 3,
    "sub": 7,
    "subdomain": "Malware Threats"
  },
  {
    "id": 235,
    "acronym": "VLAN",
    "expansion": "Virtual Local Area Network",
    "definition": "A network separated logically on a switch; switch spoofing and double tagging are the hopping attacks that cross between them.",
    "domain": 4,
    "sub": 8,
    "subdomain": "Sniffing"
  },
  {
    "id": 236,
    "acronym": "VoIP",
    "expansion": "Voice over Internet Protocol",
    "definition": "Phone calls carried over IP networks. Their servers can leak extensions and be abused for toll fraud or eavesdropping.",
    "domain": 2,
    "sub": 4,
    "subdomain": "Enumeration"
  },
  {
    "id": 237,
    "acronym": "VPC",
    "expansion": "Virtual Private Cloud",
    "definition": "A private, isolated network inside a public cloud.",
    "domain": 8,
    "sub": 19,
    "subdomain": "Cloud Computing"
  },
  {
    "id": 238,
    "acronym": "VPN",
    "expansion": "Virtual Private Network",
    "definition": "An encrypted tunnel across an untrusted network such as the internet.",
    "domain": 4,
    "sub": 12,
    "subdomain": "Evading IDS, Firewalls, and Honeypots"
  },
  {
    "id": 239,
    "acronym": "WAF",
    "expansion": "Web Application Firewall",
    "definition": "A filter in front of a web app that inspects HTTP and blocks attacks such as SQL injection and XSS.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 240,
    "acronym": "WEP",
    "expansion": "Wired Equivalent Privacy",
    "definition": "The first Wi-Fi encryption (RC4 with a 24-bit IV); broken, and cracked in minutes.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 241,
    "acronym": "WIPS",
    "expansion": "Wireless Intrusion Prevention System",
    "definition": "A system that finds and blocks rogue access points and wireless attacks.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 242,
    "acronym": "WMI",
    "expansion": "Windows Management Instrumentation",
    "definition": "Windows' management interface; attackers use it to run commands remotely and to persist through event subscriptions.",
    "domain": 3,
    "sub": 6,
    "subdomain": "System Hacking"
  },
  {
    "id": 243,
    "acronym": "WPA",
    "expansion": "Wi-Fi Protected Access",
    "definition": "The stopgap that replaced WEP, using TKIP; now retired.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 244,
    "acronym": "WPA2",
    "expansion": "Wi-Fi Protected Access 2",
    "definition": "Wi-Fi security with AES-CCMP. In personal mode a captured four-way handshake can be cracked offline for the passphrase.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 245,
    "acronym": "WPA3",
    "expansion": "Wi-Fi Protected Access 3",
    "definition": "Today's Wi-Fi security: SAE replaces the pre-shared key exchange so a capture can't be cracked offline; a 192-bit mode for enterprises.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 246,
    "acronym": "WPS",
    "expansion": "Wi-Fi Protected Setup",
    "definition": "Joining a network by button or 8-digit PIN; the PIN can be brute-forced.",
    "domain": 6,
    "sub": 16,
    "subdomain": "Hacking Wireless Networks"
  },
  {
    "id": 247,
    "acronym": "WSDL",
    "expansion": "Web Services Description Language",
    "definition": "The XML file describing a SOAP service's operations; finding it maps the attack surface.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 248,
    "acronym": "XDR",
    "expansion": "Extended Detection and Response",
    "definition": "Detection and response that joins endpoint, network, email and cloud data in one place.",
    "domain": 3,
    "sub": 7,
    "subdomain": "Malware Threats"
  },
  {
    "id": 249,
    "acronym": "XSS",
    "expansion": "Cross-Site Scripting",
    "definition": "Injecting script into a page that other users view, so it runs in their browsers with the site's trust.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  },
  {
    "id": 250,
    "acronym": "XXE",
    "expansion": "XML External Entity",
    "definition": "XML input that defines an external entity for the parser to fetch, reading the server's files or making requests from it.",
    "domain": 5,
    "sub": 14,
    "subdomain": "Hacking Web Applications"
  }
];
