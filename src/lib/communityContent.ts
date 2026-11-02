// Community roster + sponsor data.
// Everything the /community page uses lives here.

export interface RosterPerson {
  name: string
  photo: string
  designation: string
  department: string
  tenure: string
}

export interface Patron {
  name: string
  logo: string      // image path (uses Unsplash abstract shots as stand-ins)
  tier: 'Platinum' | 'Gold' | 'Silver' | 'Community'
  link: string
}

// Placeholder photos — reused across the roster to keep the file lean.
// Mix of portrait-cropped Unsplash shots.
const P = [
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&h=800&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=800&q=80',
]

export const ROSTER: Record<number, RosterPerson[]> = {
  2026: [
    { name: 'Vaishnavi Eklaspur', photo: P[0], designation: 'President',       department: 'Electronics & Computer Engg', tenure: '2024 — 2026' },
    { name: 'Rohan Deshpande',    photo: P[1], designation: 'Vice President',  department: 'Computer Engineering',       tenure: '2024 — 2026' },
    { name: 'Aditi Rao',          photo: P[2], designation: 'Editorial Lead',  department: 'Electronics & Telecom',      tenure: '2025 — 2026' },
    { name: 'Sameer Khanna',      photo: P[3], designation: 'Spanish Lead',    department: 'Mechanical Engineering',     tenure: '2024 — 2026' },
    { name: 'Meher Kapoor',       photo: P[4], designation: 'Japanese Lead',   department: 'Information Technology',     tenure: '2025 — 2026' },
    { name: 'Dev Shah',           photo: P[5], designation: 'Events Lead',     department: 'Civil Engineering',          tenure: '2024 — 2026' },
  ],
  2025: [
    { name: 'Ananya Varma',       photo: P[2], designation: 'President',       department: 'Computer Engineering',       tenure: '2023 — 2025' },
    { name: 'Kabir Shah',         photo: P[3], designation: 'Vice President',  department: 'Electronics & Telecom',      tenure: '2023 — 2025' },
    { name: 'Lara Pinto',         photo: P[6], designation: 'French Lead',     department: 'Mechanical Engineering',     tenure: '2024 — 2025' },
    { name: 'Rhea Menon',         photo: P[4], designation: 'German Lead',     department: 'Information Technology',     tenure: '2023 — 2025' },
    { name: 'Vikram Pillai',      photo: P[7], designation: 'Editorial Lead',  department: 'Civil Engineering',          tenure: '2024 — 2025' },
  ],
  2024: [
    { name: 'Zoya Kapur',         photo: P[8], designation: 'President',       department: 'Electronics & Telecom',      tenure: '2022 — 2024' },
    { name: 'Sanjay Pillai',      photo: P[9], designation: 'Secretary',       department: 'Computer Engineering',       tenure: '2022 — 2024' },
    { name: 'Tanvi Rao',          photo: P[0], designation: 'Italian Lead',    department: 'Mechanical Engineering',     tenure: '2023 — 2024' },
    { name: 'Ira Shah',           photo: P[1], designation: 'Events Lead',     department: 'Information Technology',     tenure: '2022 — 2024' },
    { name: 'Nitya Khanna',       photo: P[5], designation: 'Editorial Lead',  department: 'Civil Engineering',          tenure: '2023 — 2024' },
  ],
  2023: [
    { name: 'Rohit Mehta',        photo: P[3], designation: 'President',       department: 'Mechanical Engineering',     tenure: '2021 — 2023' },
    { name: 'Priya Sinha',        photo: P[4], designation: 'Vice President',  department: 'Computer Engineering',       tenure: '2021 — 2023' },
    { name: 'Arjun Bhatia',       photo: P[7], designation: 'German Lead',     department: 'Electronics & Telecom',      tenure: '2022 — 2023' },
    { name: 'Simran Oberoi',      photo: P[2], designation: 'Spanish Lead',    department: 'Civil Engineering',          tenure: '2021 — 2023' },
  ],
  2022: [
    { name: 'Dhruv Nair',         photo: P[5], designation: 'President',       department: 'Information Technology',     tenure: '2020 — 2022' },
    { name: 'Riya Chaudhary',     photo: P[0], designation: 'Secretary',       department: 'Computer Engineering',       tenure: '2020 — 2022' },
    { name: 'Faisal Qureshi',     photo: P[9], designation: 'Japanese Lead',   department: 'Mechanical Engineering',     tenure: '2021 — 2022' },
    { name: 'Megha Iyer',         photo: P[6], designation: 'Events Lead',     department: 'Electronics & Telecom',      tenure: '2020 — 2022' },
  ],
  2021: [
    { name: 'Karan Joshi',        photo: P[1], designation: 'President',       department: 'Computer Engineering',       tenure: '2019 — 2021' },
    { name: 'Anjali Kulkarni',    photo: P[4], designation: 'Vice President',  department: 'Information Technology',     tenure: '2019 — 2021' },
    { name: 'Shaurya Rege',       photo: P[8], designation: 'French Lead',     department: 'Mechanical Engineering',     tenure: '2020 — 2021' },
  ],
  2020: [
    { name: 'Nikhil Bansal',      photo: P[3], designation: 'Founding Lead',   department: 'Electronics & Telecom',      tenure: '2018 — 2020' },
    { name: 'Sneha Ravi',         photo: P[2], designation: 'Secretary',       department: 'Computer Engineering',       tenure: '2018 — 2020' },
    { name: 'Omkar Jadhav',       photo: P[5], designation: 'Treasurer',       department: 'Mechanical Engineering',     tenure: '2018 — 2020' },
  ],
  2019: [
    { name: 'Harsh Agrawal',      photo: P[7], designation: 'Founding President', department: 'Information Technology',  tenure: '2017 — 2019' },
    { name: 'Niharika Deshmukh',  photo: P[6], designation: 'Co-Founder',      department: 'Computer Engineering',       tenure: '2017 — 2019' },
  ],
}

export const ROSTER_YEARS: number[] = Object.keys(ROSTER)
  .map(Number)
  .sort((a, b) => b - a)

// Patrons — mocked with Unsplash shots as logo placeholders.
// Replace `logo` paths with real brand assets when they land.
export const PATRONS: Patron[] = [
  { name: 'MITAOE',             logo: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=400&h=200&q=80', tier: 'Platinum',  link: '#' },
  { name: 'Alliance Française', logo: 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?auto=format&fit=crop&w=400&h=200&q=80', tier: 'Platinum',  link: '#' },
  { name: 'Goethe-Institut',    logo: 'https://images.unsplash.com/photo-1557682224-5b8590cd9ec5?auto=format&fit=crop&w=400&h=200&q=80', tier: 'Gold',      link: '#' },
  { name: 'Instituto Cervantes',logo: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=400&h=200&q=80', tier: 'Gold',      link: '#' },
  { name: 'Japan Foundation',   logo: 'https://images.unsplash.com/photo-1557682260-96773eb01377?auto=format&fit=crop&w=400&h=200&q=80', tier: 'Gold',      link: '#' },
  { name: 'Istituto Italiano',  logo: 'https://images.unsplash.com/photo-1557682268-e3955ed5c82f?auto=format&fit=crop&w=400&h=200&q=80', tier: 'Silver',    link: '#' },
  { name: 'DAAD India',         logo: 'https://images.unsplash.com/photo-1557683304-673a23048d34?auto=format&fit=crop&w=400&h=200&q=80', tier: 'Silver',    link: '#' },
  { name: 'MITAOE Alumni Assoc.',logo:'https://images.unsplash.com/photo-1557683311-eac922347aa1?auto=format&fit=crop&w=400&h=200&q=80', tier: 'Community', link: '#' },
]
