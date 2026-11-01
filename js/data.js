/*
 * TryHackMe snapshot for neel.chauhan09.
 * Source: TryHackMe public profile API (tryhackme.com/api/v2/public-profile*), captured 2026-11-01.
 * This is static data. To refresh, re-read the same endpoints and update the values and snapshotDate.
 */
window.THM = {
  username: "neel.chauhan09",
  profileUrl: "https://tryhackme.com/p/neel.chauhan09",
  snapshotDate: "2026-11-01",
  memberSince: "2023-04-21",
  rank: 111489,
  topPercent: 4,
  league: "Gold",
  level: 9,
  points: 10353,
  capabilityScore: 55.9,
  roomsCompleted: 110,
  badgesCount: 13,
  currentStreak: 0,
  longestStreak: 18,

  // Rooms by TryHackMe's own "point of view" tag (a room can carry none)
  roomFocus: [
    { label: "Offensive (Red)", value: 44, tone: "red" },
    { label: "Defensive (Blue)", value: 38, tone: "blue" },
    { label: "Purple team", value: 23, tone: "purple" }
  ],
  // Most frequent technology tags across the 110 completed rooms
  roomTopics: [
    { label: "Web", value: 34 },
    { label: "Penetration testing", value: 26 },
    { label: "Application penetration testing", value: 16 },
    { label: "Burp Suite", value: 11 },
    { label: "Web application security", value: 11 },
    { label: "Vulnerability analysis", value: 9 }
  ],
  topTools: ["Web", "Linux", "Burp Suite", "Nmap", "Wireshark", "Windows", "Gobuster", "Snort", "curl", "MITRE ATT&CK Navigator"],

  // Selected completed rooms relevant to application security
  appsecRooms: ["API Pentesting", "Broken Authentication", "IDOR", "Intro to SSRF", "CSRF Introduction", "XSS Introduction",
    "SQL Injection Introduction", "Command Injection", "Session Management", "File Inclusion", "Authentication Bypass",
    "Race Conditions", "Guided Pentest: Web", "Web Server Attacks"],

  paths: [
    { title: "Pre Security (Legacy) learning path", date: "2024-09-22" },
    { title: "Advent of Cyber 2025 certificate", date: "2025-12-31" }
  ],

  badges: [
    { title: "Intro to Web Hacking", desc: "Completed the Introduction to Web Hacking module", rarity: "rare", pct: 4.5 },
    { title: "Burp'ed", desc: "Completed the Burp Suite module", rarity: "rare", pct: 4.4 },
    { title: "Bronze League", desc: "Bronze League 1st place", rarity: "rare", pct: 6.1 },
    { title: "Advent of Cyber 2025", desc: "Completed Advent of Cyber 2025", rarity: "rare", pct: 2.6 },
    { title: "Pentesting Principles", desc: "Completed the Introduction to Pentesting module", rarity: "rare", pct: 6.4 },
    { title: "Friday Fixer", desc: "Finished the Friday Overtime challenge", rarity: "rare", pct: 1.5 },
    { title: "Skilled Navigator", desc: "Finished the Eviction challenge", rarity: "rare", pct: 4.7 },
    { title: "Networking Nerd", desc: "Completed the Network Fundamentals module", rarity: "common", pct: 14.4 },
    { title: "World Wide Web", desc: "Completed the How The Web Works module", rarity: "common", pct: 15.4 },
    { title: "Webbed", desc: "Understands how the world wide web works", rarity: "common", pct: 19.2 },
    { title: "cat linux.txt", desc: "Competent in Linux", rarity: "common", pct: 20.1 },
    { title: "7 Day Streak", desc: "Achieved a 7 day hacking streak", rarity: "common", pct: 20.9 },
    { title: "3 Day Streak", desc: "Achieved a 3 day hacking streak", rarity: "common", pct: 33.9 }
  ],

  // Daily activity (date: [events, intensity level 0-4]); days not listed had no activity
  activity: {
    "2025-12-05": [34, 4], "2025-12-08": [18, 4], "2025-12-09": [3, 3], "2025-12-10": [9, 4],
    "2025-12-30": [21, 4], "2025-12-31": [183, 4],
    "2026-01-01": [3, 3], "2026-01-02": [1, 1],
    "2026-09-12": [3, 3], "2026-09-13": [2, 2], "2026-09-20": [176, 4], "2026-09-21": [180, 4],
    "2026-09-22": [50, 4], "2026-09-23": [27, 4], "2026-09-24": [22, 4],
    "2026-10-03": [145, 4], "2026-10-04": [10, 4], "2026-10-05": [16, 4], "2026-10-06": [7, 4],
    "2026-10-07": [46, 4], "2026-10-08": [16, 4], "2026-10-10": [2, 2], "2026-10-11": [1, 1],
    "2026-10-13": [38, 4], "2026-10-14": [5, 4], "2026-10-15": [1, 1]
  }
};
