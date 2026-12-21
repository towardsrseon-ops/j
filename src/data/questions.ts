export interface LabQuestion {
  id: number;
  label: string;
  page: number;
  topic: string;
  question: string;
  conditions?: string[];
  solution: string;
}

export const LAB_META = {
  course: 'Secure Programming',
  stage: 'Third Stage – Practical',
  preparedBy: 'Dr. Abeer Mohammed',
  assistant: 'Assist. Lecturer Qasim Saleh',
  pdfPath: '/assets/aistudio/LAB_Final_8e0b009f.pdf',
  totalPages: 9,
};

export const LAB_QUESTIONS: LabQuestion[] = [
  {
    id: 1,
    label: 'Q1',
    page: 1,
    topic: 'Username Validation',
    question: 'Write a Python program that checks if a username is valid.',
    conditions: [
      'Only letters and numbers',
      'Length between 5 and 12 characters',
    ],
    solution: `import re

username = input()

if re.fullmatch(r'[A-Za-z0-9]{5,12}', username):
    print("Valid Username")
else:
    print("Invalid Username")`,
  },
  {
    id: 2,
    label: 'Q2',
    page: 1,
    topic: 'Suspicious Email Check',
    question:
      "Write a program that checks whether an email address is suspicious if it contains keywords like 'verify', 'login', or 'update'.",
    solution: `email = input().lower()

keywords = ['verify', 'login', 'update']

if any(k in email for k in keywords):
    print("Suspicious Email")
else:
    print("Safe Email")`,
  },
  {
    id: 3,
    label: 'Q3',
    page: 2,
    topic: 'Keystroke Recording',
    question:
      "Write a program that records keystrokes entered by the user until 'exit' is typed, then prints them.",
    solution: `keys = []

while True:
    k = input()
    if k == 'exit':
        break
    keys.append(k)

print(keys)`,
  },
  {
    id: 4,
    label: 'Q4',
    page: 2,
    topic: 'Risky Ports Detection',
    question:
      'Given a list of ports, write a program that identifies which ports are considered risky (e.g., 21, 23, 3389).',
    solution: `ports = [21, 22, 23, 80, 3389]
risky = [21, 23, 3389]

for p in ports:
    if p in risky:
        print(f"Port {p} is risky")`,
  },
  {
    id: 5,
    label: 'Q5',
    page: 3,
    topic: 'Account Lockout',
    question:
      'Write a program that locks a user account after 3 incorrect password attempts.',
    solution: `correct = "admin123"
attempts = 0

while attempts < 3:
    pwd = input()
    if pwd == correct:
        print("Access Granted")
        break
    else:
        attempts += 1
else:
    print("Account Locked")`,
  },
  {
    id: 6,
    label: 'Q6',
    page: 3,
    topic: 'HTTPS URL Check',
    question:
      'Write a program that checks whether a URL uses HTTPS and prints whether it is secure or not.',
    solution: `url = input()

if url.startswith("https://"):
    print("Secure URL")
else:
    print("Not Secure")`,
  },
  {
    id: 7,
    label: 'Q7',
    page: 4,
    topic: 'Malware Signature Scan',
    question:
      'Write a program that scans a file content string for known malware signatures stored in a list.',
    solution: `signatures = ['virus', 'trojan', 'worm']
content = input().lower()

for s in signatures:
    if s in content:
        print("Malware Detected")
        break
else:
    print("File Clean")`,
  },
  {
    id: 8,
    label: 'Q8',
    page: 4,
    topic: 'XOR Message Encryption',
    question: 'Write a Python program that encrypts a message with a given key.',
    solution: `message = input()
key = int(input())

encrypted = "".join(chr(ord(c) ^ key) for c in message)
print(encrypted)`,
  },
  {
    id: 9,
    label: 'Q9',
    page: 5,
    topic: 'IP Blacklist Check',
    question:
      'Write a program that checks whether an incoming IP is blocked based on a predefined blacklist.',
    solution: `blacklist = ['192.168.1.10', '10.0.0.5']
ip = input()

print("Blocked" if ip in blacklist else "Allowed")`,
  },
  {
    id: 10,
    label: 'Q10',
    page: 5,
    topic: 'After-Hours Login Attempts',
    question:
      'Write a program that counts login attempts occurring outside working hours (8 AM – 4 PM).',
    solution: `times = [7, 9, 17, 20]
count = 0

for t in times:
    if t < 8 or t > 16:
        count += 1

print(count)`,
  },
  {
    id: 11,
    label: 'Q11',
    page: 6,
    topic: 'Strong Password Validation',
    question: 'Write a Python program that checks whether a password is strong.',
    conditions: [
      'At least 8 characters',
      'Contains at least one uppercase letter',
      'Contains at least one digit',
      'Contains at least one special character (@#$%)',
    ],
    solution: `import re

password = input()

if (len(password) >= 8 and re.search("[A-Z]", password)
    and re.search("[0-9]", password) and re.search("[@#$%]", password)):
    print("Strong Password")
else:
    print("Weak Password")`,
  },
  {
    id: 12,
    label: 'Q12',
    page: 7,
    topic: 'Failed Login Attempts per User',
    question:
      'Given a list of login attempts (username, success/failure), write a program to count failed attempts per user and print users with more than 3 failed attempts.',
    solution: `attempts = [('user1', False), ('user1', False), ('user1', False), ('user1', False)]
count = {}

for user, success in attempts:
    if not success:
        count[user] = count.get(user, 0) + 1

for user in count:
    if count[user] > 3:
        print(user)`,
  },
  {
    id: 13,
    label: 'Q13',
    page: 8,
    topic: 'Caesar Cipher Encryption',
    question:
      'Write a Python program that encrypts a given text using Caesar Cipher with a given shift value.',
    solution: `text = input()
shift = int(input())
encrypted = ""

for c in text:
    if c.isalpha():
        encrypted += chr((ord(c.lower()) - 97 + shift) % 26 + 97)
    else:
        encrypted += c

print(encrypted)`,
  },
  {
    id: 14,
    label: 'Q14',
    page: 8,
    topic: 'IPv4 Private or Public Check',
    question:
      'Write a program to check whether an entered IPv4 address is valid and whether it is private or public.',
    solution: `import ipaddress

ip = input()
addr = ipaddress.ip_address(ip)

print("Private" if addr.is_private else "Public")`,
  },
  {
    id: 15,
    label: 'Q15',
    page: 9,
    topic: 'Brute-Force Detection',
    question:
      'Write a program that detects a brute-force attack if login attempts exceed 5 times.',
    solution: `attempts = int(input())

if attempts > 5:
    print("Brute Force Detected")
else:
    print("Normal")`,
  },
  {
    id: 16,
    label: 'Q16',
    page: 9,
    topic: 'SHA-256 Hash Verification',
    question:
      'Write a program that calculates SHA-256 hash of a text and compares it with a given hash.',
    solution: `import hashlib

text = input().encode()
hash_input = input()

hash_val = hashlib.sha256(text).hexdigest()
print("Valid" if hash_val == hash_input else "Tampered")`,
  },
];
