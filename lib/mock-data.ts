import type { User, Event, Project, Certificate, Resource, BlogPost, Submission, Announcement, GalleryAlbum, Sponsor, ApplicationForm, FeedbackEntry, DashboardStats, Notification } from './types';

// ─── USERS ───────────────────────────────────────────────────────────────────
export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Arjun Sharma', email: 'arjun@example.com', role: 'admin', domain: ['Web Dev', 'AI/ML'], year: 3, branch: 'CSE', rollNo: '21CS001', bio: 'Full-stack developer passionate about building scalable applications.', github: 'arjunsharma', linkedin: 'arjun-sharma', points: 2840, rank: 1, joinedAt: '2022-08-01', badges: ['🏆 Hackathon Winner', '⭐ Core Team', '🎯 100 Points'] },
  { id: 'u2', name: 'Priya Nair', email: 'priya@example.com', role: 'core', domain: ['App Dev', 'UI/UX'], year: 2, branch: 'IT', rollNo: '22IT042', bio: 'Mobile app developer & design enthusiast.', github: 'priyanair', linkedin: 'priya-nair', points: 2310, rank: 2, joinedAt: '2023-08-01', badges: ['🎨 Design Lead', '📱 App Builder'] },
  { id: 'u3', name: 'Rohan Verma', email: 'rohan@example.com', role: 'member', domain: ['Cybersecurity'], year: 3, branch: 'CSE', rollNo: '21CS018', bio: 'CTF enthusiast and security researcher.', github: 'rohanverma', linkedin: 'rohan-verma', points: 1980, rank: 3, joinedAt: '2022-08-15', badges: ['🛡️ Security Expert', '🔑 CTF Champion'] },
  { id: 'u4', name: 'Sneha Patel', email: 'sneha@example.com', role: 'core', domain: ['Open Source', 'Web Dev'], year: 4, branch: 'CSE', rollNo: '20CS033', bio: 'Open source contributor and community builder.', github: 'snehapatel', linkedin: 'sneha-patel', points: 1750, rank: 4, joinedAt: '2021-08-01', badges: ['🌍 OSS Contributor', '👥 Community Lead'] },
  { id: 'u5', name: 'Kiran Reddy', email: 'kiran@example.com', role: 'member', domain: ['AI/ML', 'Data Science'], year: 2, branch: 'CSE', rollNo: '23CS007', bio: 'ML enthusiast working on computer vision projects.', github: 'kiranreddy', linkedin: 'kiran-reddy', points: 1420, rank: 5, joinedAt: '2023-08-01', badges: ['🤖 AI Pioneer'] },
  { id: 'u6', name: 'Meera Iyer', email: 'meera@example.com', role: 'reviewer', domain: ['Web Dev', 'React'], year: 4, branch: 'IT', rollNo: '20IT011', bio: 'React developer and tech writer.', github: 'meeraiyer', linkedin: 'meera-iyer', points: 1290, rank: 6, joinedAt: '2021-09-01', badges: ['✍️ Tech Writer', '⚛️ React Expert'] },
  { id: 'u7', name: 'Dev Mehta', email: 'dev@example.com', role: 'member', domain: ['App Dev', 'Flutter'], year: 1, branch: 'CSE', rollNo: '24CS099', bio: 'First-year dev learning Flutter and Firebase.', github: 'devmehta', linkedin: 'dev-mehta', points: 540, rank: 7, joinedAt: '2024-08-01', badges: ['🌱 New Member'] },
  { id: 'u8', name: 'Ananya Singh', email: 'ananya@example.com', role: 'core', domain: ['AI/ML', 'Python'], year: 3, branch: 'ECE', rollNo: '21EC025', bio: 'Python developer working on NLP and GenAI.', github: 'ananyasingh', linkedin: 'ananya-singh', points: 1890, rank: 3, joinedAt: '2022-09-01', badges: ['🐍 Python Pro', '🧠 GenAI Builder'] },
];

export const CURRENT_USER = MOCK_USERS[0];

// ─── EVENTS ──────────────────────────────────────────────────────────────────
export const MOCK_EVENTS: Event[] = [
  {
    id: 'e1', title: 'Web Development Workshop', type: 'workshop', domain: 'Web Dev',
    description: 'A hands-on workshop covering modern web technologies including React, Next.js, and Tailwind CSS.',
    date: '2026-06-25', time: '10:00 AM', venue: 'Computer Lab 3, Block A', mode: 'offline',
    organizer: 'Arjun Sharma', maxSeats: 60, registeredCount: 45, status: 'upcoming',
    tags: ['React', 'Next.js', 'Web Dev'], requirements: ['Basic HTML/CSS knowledge', 'Laptop required'],
    speakers: [{ name: 'Arjun Sharma', title: 'Full Stack Developer' }],
    agenda: [{ time: '10:00 AM', title: 'Intro to React', description: 'Component model and JSX' }, { time: '11:30 AM', title: 'Building with Next.js', description: 'Routing and SSR' }, { time: '1:00 PM', title: 'Hands-on Project', description: 'Build a portfolio site' }]
  },
  {
    id: 'e2', title: 'Python Basics Bootcamp', type: 'workshop', domain: 'AI/ML',
    description: 'Learn Python from scratch with practical exercises covering data structures, functions, and OOP.',
    date: '2026-06-08', time: '2:00 PM', venue: 'Online (Google Meet)', mode: 'online',
    organizer: 'Ananya Singh', maxSeats: 100, registeredCount: 87, status: 'upcoming',
    tags: ['Python', 'Beginners', 'Programming'],
    speakers: [{ name: 'Ananya Singh', title: 'Python Developer' }],
  },
  {
    id: 'e3', title: 'DSA Problem Solving Session', type: 'meetup', domain: 'Competitive',
    description: 'Weekly DSA problem solving sessions for interview preparation. Solve Leetcode problems together.',
    date: '2026-06-04', time: '6:00 PM', venue: 'Seminar Hall B', mode: 'hybrid',
    organizer: 'Rohan Verma', registeredCount: 38, status: 'upcoming',
    tags: ['DSA', 'Leetcode', 'Interviews'],
  },
  {
    id: 'e4', title: 'Git & GitHub Workshop', type: 'workshop', domain: 'Open Source',
    description: 'Master version control with Git. Learn branching, merging, PRs, and open source contribution.',
    date: '2026-05-19', time: '11:00 AM', venue: 'Computer Lab 1', mode: 'offline',
    organizer: 'Sneha Patel', maxSeats: 50, registeredCount: 50, status: 'past',
    tags: ['Git', 'GitHub', 'Open Source'],
  },
  {
    id: 'e5', title: 'Build Your Dev Portfolio', type: 'workshop', domain: 'Web Dev',
    description: 'A complete guide to building a standout developer portfolio that gets you noticed by recruiters.',
    date: '2026-05-05', time: '3:00 PM', venue: 'Online (Zoom)', mode: 'online',
    organizer: 'Meera Iyer', registeredCount: 120, status: 'past',
    tags: ['Portfolio', 'Career', 'Web Dev'],
  },
  {
    id: 'e6', title: 'HackClub 2026 — 24hr Hackathon', type: 'hackathon', domain: 'General',
    description: 'Our flagship 24-hour hackathon! Build something amazing, win prizes worth ₹50,000+.',
    date: '2026-07-15', time: '9:00 AM', endDate: '2026-07-16', venue: 'Main Auditorium', mode: 'offline',
    organizer: 'Arjun Sharma', maxSeats: 200, registeredCount: 134, status: 'upcoming',
    tags: ['Hackathon', 'Prizes', '24 Hours', 'Teams'],
    requirements: ['Team of 2-4 members', 'Student ID required'],
  },
  {
    id: 'e7', title: 'AI/ML Study Group Kickoff', type: 'meetup', domain: 'AI/ML',
    description: 'Starting our weekly AI/ML study group. We\'ll cover fundamentals and work through ML papers together.',
    date: '2026-07-01', time: '5:00 PM', venue: 'Reading Room, Library', mode: 'offline',
    organizer: 'Kiran Reddy', registeredCount: 22, status: 'upcoming',
    tags: ['AI', 'ML', 'Study Group'],
  },
  {
    id: 'e8', title: 'Cybersecurity CTF Challenge', type: 'competition', domain: 'Cybersecurity',
    description: 'Test your security skills in our Capture The Flag competition. Solo or team participation.',
    date: '2026-08-10', time: '10:00 AM', venue: 'Online Platform', mode: 'online',
    organizer: 'Rohan Verma', maxSeats: 150, registeredCount: 67, status: 'upcoming',
    tags: ['CTF', 'Security', 'Competition'],
  },
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1', title: 'StudyBuddy', description: 'AI-powered study companion that creates personalized learning paths and quizzes from your notes.',
    longDescription: 'StudyBuddy uses LLMs to analyze uploaded study material and generate interactive quizzes, flashcards, and personalized study schedules. Built with Next.js, FastAPI, and Google Gemini API.',
    team: [{ userId: 'u1', name: 'Arjun Sharma', role: 'Full Stack', avatar: '' }, { userId: 'u5', name: 'Kiran Reddy', role: 'ML Engineer', avatar: '' }],
    techStack: ['Next.js', 'Python', 'FastAPI', 'Gemini API', 'PostgreSQL'],
    domain: 'AI/ML', github: 'https://github.com/ccclub/studybuddy', demo: 'https://studybuddy.demo',
    status: 'featured', submittedAt: '2026-05-01', likes: 142, views: 892,
    event: 'HackClub 2025', tags: ['AI', 'Education', 'LLM'],
  },
  {
    id: 'p2', title: 'DevConnect', description: 'LinkedIn-style platform built exclusively for developers at our college to connect, collaborate, and build together.',
    team: [{ userId: 'u2', name: 'Priya Nair', role: 'UI/UX + Frontend', avatar: '' }, { userId: 'u6', name: 'Meera Iyer', role: 'Backend', avatar: '' }],
    techStack: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
    domain: 'Web Dev', github: 'https://github.com/ccclub/devconnect',
    status: 'accepted', submittedAt: '2026-04-15', likes: 98, views: 634,
    tags: ['Social', 'Networking', 'Community'],
  },
  {
    id: 'p3', title: 'LearnPath', description: '6-lane learning platform with curated roadmaps, progress tracking, and peer mentorship for CS students.',
    team: [{ userId: 'u4', name: 'Sneha Patel', role: 'Product Lead', avatar: '' }, { userId: 'u7', name: 'Dev Mehta', role: 'Frontend', avatar: '' }],
    techStack: ['Next.js', 'Supabase', 'TypeScript', 'Vercel'],
    domain: 'Web Dev', github: 'https://github.com/ccclub/learnpath', demo: 'https://learnpath.demo',
    status: 'accepted', submittedAt: '2026-03-20', likes: 76, views: 445,
    tags: ['Education', 'Roadmap', 'Learning'],
  },
  {
    id: 'p4', title: 'CodeCanvas', description: 'Real-time collaborative code editor with live preview, built for pair programming and code reviews.',
    team: [{ userId: 'u3', name: 'Rohan Verma', role: 'Backend + Security', avatar: '' }],
    techStack: ['React', 'WebSockets', 'Monaco Editor', 'Docker'],
    domain: 'Web Dev', github: 'https://github.com/ccclub/codecanvas',
    status: 'in-review', submittedAt: '2026-05-10', likes: 34, views: 210,
    tags: ['Collaboration', 'Editor', 'Real-time'],
  },
  {
    id: 'p5', title: 'PortfolioAI', description: 'Generate a stunning developer portfolio from your GitHub profile and resume using AI in under 2 minutes.',
    team: [{ userId: 'u8', name: 'Ananya Singh', role: 'AI Engineer', avatar: '' }, { userId: 'u2', name: 'Priya Nair', role: 'Design', avatar: '' }],
    techStack: ['Python', 'Streamlit', 'OpenAI', 'GitHub API'],
    domain: 'AI/ML', demo: 'https://portfolioai.demo',
    status: 'featured', submittedAt: '2026-02-28', likes: 215, views: 1240,
    tags: ['AI', 'Portfolio', 'GitHub'],
  },
];

// ─── CERTIFICATES ─────────────────────────────────────────────────────────────
export const MOCK_CERTIFICATES: Certificate[] = [
  { id: 'cert1', userId: 'u1', userName: 'Arjun Sharma', eventId: 'e1', eventTitle: 'Web Development Workshop', eventDate: 'May 21, 2026', issuedAt: '2026-05-22', type: 'participation', verificationCode: 'CC-2026-WD-001' },
  { id: 'cert2', userId: 'u1', userName: 'Arjun Sharma', eventId: 'e6', eventTitle: 'Python Basics Bootcamp', eventDate: 'May 8, 2026', issuedAt: '2026-05-09', type: 'achievement', verificationCode: 'CC-2026-PY-002' },
  { id: 'cert3', userId: 'u1', userName: 'Arjun Sharma', eventId: 'e3', eventTitle: 'DSA Problem Solving Session', eventDate: 'May 4, 2026', issuedAt: '2026-05-05', type: 'participation', verificationCode: 'CC-2026-DSA-003' },
  { id: 'cert4', userId: 'u1', userName: 'Arjun Sharma', eventId: 'e6', eventTitle: 'HackClub 2025', eventDate: 'Mar 15, 2025', issuedAt: '2025-03-16', type: 'winner', verificationCode: 'CC-2025-HC-001' },
];

// ─── RESOURCES ────────────────────────────────────────────────────────────────
export const MOCK_RESOURCES: Resource[] = [
  { id: 'r1', title: 'React Handbook 2024', description: 'Complete guide to React hooks, patterns, and best practices.', type: 'pdf', domain: 'Web Dev', url: '#', size: '2.4 MB', uploadedBy: 'Meera Iyer', uploadedAt: '2026-05-10', downloads: 412, tags: ['React', 'Frontend'] },
  { id: 'r2', title: 'Python Bootcamp Slides', description: 'Slides from our Python basics workshop covering OOP and data structures.', type: 'pdf', domain: 'AI/ML', url: '#', size: '1.8 MB', uploadedBy: 'Ananya Singh', uploadedAt: '2026-05-08', downloads: 289, tags: ['Python', 'Beginners'] },
  { id: 'r3', title: 'Git & GitHub Video Series', description: 'Full video walkthrough of Git fundamentals to advanced workflows.', type: 'video', domain: 'Open Source', url: '#', uploadedBy: 'Sneha Patel', uploadedAt: '2026-04-20', downloads: 534, tags: ['Git', 'GitHub'] },
  { id: 'r4', title: 'Git & GitHub Guide', description: 'Step-by-step markdown guide for collaborating on open source projects.', type: 'github', domain: 'Open Source', url: '#', size: '340 KB', uploadedBy: 'Sneha Patel', uploadedAt: '2026-04-18', downloads: 198, tags: ['Git', 'Open Source'] },
  { id: 'r5', title: 'AI/ML Design Guide', description: 'Design patterns and architecture guide for machine learning applications.', type: 'pdf', domain: 'AI/ML', url: '#', size: '3.1 MB', uploadedBy: 'Kiran Reddy', uploadedAt: '2026-04-10', downloads: 367, tags: ['AI', 'ML', 'Architecture'] },
  { id: 'r6', title: 'Ultimate Python Visual Sheet', description: 'One-page visual cheat sheet for Python data structures and algorithms.', type: 'pdf', domain: 'AI/ML', url: '#', size: '0.9 MB', uploadedBy: 'Ananya Singh', uploadedAt: '2026-03-28', downloads: 891, tags: ['Python', 'Cheatsheet'] },
];

// ─── BLOG POSTS ───────────────────────────────────────────────────────────────
export const MOCK_BLOGS: BlogPost[] = [
  { id: 'b1', title: 'How I Built My First Full-Stack App in 30 Days', excerpt: 'My journey from zero to deploying a production-ready web app using Next.js, Prisma, and Railway.', author: 'Arjun Sharma', publishedAt: '2026-05-15', readTime: 7, tags: ['Story', 'Next.js', 'Beginners'], likes: 89, comments: 14 },
  { id: 'b2', title: 'Understanding Transformers: A Visual Guide', excerpt: 'Breaking down the attention mechanism behind modern AI systems with simple animations and analogies.', author: 'Kiran Reddy', publishedAt: '2026-05-10', readTime: 12, tags: ['AI', 'Deep Learning', 'Explained'], likes: 134, comments: 28 },
  { id: 'b3', title: 'Top 10 VS Code Extensions for Productivity', excerpt: 'The essential extensions every developer should install for a supercharged coding environment.', author: 'Priya Nair', publishedAt: '2026-05-03', readTime: 5, tags: ['Tools', 'VS Code', 'Productivity'], likes: 67, comments: 9 },
  { id: 'b4', title: 'Open Source for Beginners: Your First PR', excerpt: 'A step-by-step guide to making your first contribution to an open source project on GitHub.', author: 'Sneha Patel', publishedAt: '2026-04-28', readTime: 8, tags: ['Open Source', 'Git', 'Beginners'], likes: 112, comments: 22 },
];

// ─── SUBMISSIONS ──────────────────────────────────────────────────────────────
export const MOCK_SUBMISSIONS: Submission[] = [
  { id: 's1', projectId: 'p1', projectTitle: 'StudyBuddy', userId: 'u1', status: 'in-review', submittedAt: '2026-05-20' },
  { id: 's2', projectId: 'p2', projectTitle: 'DevConnect', userId: 'u1', status: 'accepted', submittedAt: '2026-05-12', feedback: 'Excellent implementation! The real-time features are well-built.', score: 92, reviewedBy: 'Meera Iyer', reviewedAt: '2026-05-15' },
  { id: 's3', projectId: 'p3', projectTitle: 'EvenSync', userId: 'u1', status: 'completed', submittedAt: '2026-05-10', feedback: 'Great project with solid functionality.', score: 88, reviewedBy: 'Sneha Patel', reviewedAt: '2026-05-13' },
  { id: 's4', projectId: 'p4', projectTitle: 'CodeCanvas', userId: 'u1', status: 'rejected', submittedAt: '2026-05-05', feedback: 'Needs more documentation and testing. Please resubmit after improvements.', reviewedBy: 'Arjun Sharma', reviewedAt: '2026-05-08' },
  { id: 's5', projectId: 'p5', projectTitle: 'GraphHub', userId: 'u1', status: 'in-review', submittedAt: '2026-04-30' },
];

// ─── ANNOUNCEMENTS ────────────────────────────────────────────────────────────
export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  { id: 'a1', title: 'HackClub 2026 Registrations Open!', content: 'Register now for our biggest hackathon of the year. Teams of 2-4. Prizes worth ₹50,000+. Last date: July 10.', type: 'event', publishedAt: '2026-05-20', author: 'Admin', pinned: true, target: 'all' },
  { id: 'a2', title: 'New Resources Added to Hub', content: 'Check out the latest AI/ML study materials and the updated Python cheat sheet in the Resources section.', type: 'info', publishedAt: '2026-05-18', author: 'Ananya Singh', pinned: false, target: 'members' },
  { id: 'a3', title: 'Core Team Recruitment 2026 — Apply Now', content: 'Applications for the 2026-27 core team are open. Apply before June 15. All domains open.', type: 'success', publishedAt: '2026-05-15', author: 'Admin', pinned: true, target: 'all' },
  { id: 'a4', title: 'Maintenance: Platform down June 2, 2-4 AM', content: 'Scheduled maintenance window. The platform will be unavailable for 2 hours.', type: 'warning', publishedAt: '2026-05-12', author: 'Admin', pinned: false, target: 'all' },
];

// ─── GALLERY ──────────────────────────────────────────────────────────────────
export const MOCK_ALBUMS: GalleryAlbum[] = [
  { id: 'al1', title: 'Web Dev Workshop', eventId: 'e1', coverImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400', imageCount: 24, createdAt: '2026-05-22', tags: ['Workshop', 'Web Dev'] },
  { id: 'al2', title: 'Python Bootcamp', coverImage: 'https://images.unsplash.com/photo-1591267990532-e5bdb1b0ceb8?w=400', imageCount: 18, createdAt: '2026-05-09', tags: ['Workshop', 'Python'] },
  { id: 'al3', title: 'Hackathon 2025', coverImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400', imageCount: 56, createdAt: '2025-03-16', tags: ['Hackathon', 'Annual'] },
  { id: 'al4', title: 'AI Workshop', coverImage: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=400', imageCount: 12, createdAt: '2025-11-20', tags: ['Workshop', 'AI'] },
  { id: 'al5', title: 'Celebrations', coverImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400', imageCount: 31, createdAt: '2025-10-05', tags: ['Events', 'Fun'] },
];

// ─── SPONSORS ─────────────────────────────────────────────────────────────────
export const MOCK_SPONSORS: Sponsor[] = [
  { id: 'sp1', name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/200px-Google_2015_logo.svg.png', tier: 'platinum', website: 'https://google.com' },
  { id: 'sp2', name: 'GitHub', logo: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Logo.png', tier: 'gold', website: 'https://github.com' },
  { id: 'sp3', name: 'Vercel', logo: 'https://assets.vercel.com/image/upload/v1607554385/repositories/vercel/logo.png', tier: 'gold', website: 'https://vercel.com' },
  { id: 'sp4', name: 'JetBrains', logo: 'https://resources.jetbrains.com/storage/products/company/brand/logos/jetbrains.png', tier: 'silver', website: 'https://jetbrains.com' },
];

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Project Accepted!', message: 'Your project "DevConnect" has been accepted.', type: 'success', read: false, createdAt: '2026-05-15T10:30:00', link: '/my-submissions' },
  { id: 'n2', title: 'New event: HackClub 2026', message: 'Registrations are now open for HackClub 2026.', type: 'info', read: false, createdAt: '2026-05-14T09:00:00', link: '/events/e6' },
  { id: 'n3', title: 'Feedback Received', message: 'A reviewer has left feedback on "CodeCanvas".', type: 'info', read: true, createdAt: '2026-05-08T15:00:00', link: '/my-submissions' },
  { id: 'n4', title: 'Certificate Ready', message: 'Your certificate for "Web Dev Workshop" is available.', type: 'success', read: true, createdAt: '2026-05-22T08:00:00', link: '/certificates' },
];

// ─── FEEDBACK ─────────────────────────────────────────────────────────────────
export const MOCK_FEEDBACK: FeedbackEntry[] = [
  { id: 'f1', userId: 'u2', userName: 'Priya Nair', eventId: 'e1', eventTitle: 'Web Development Workshop', rating: 5, comment: 'Absolutely loved the workshop! The pace was perfect and the hands-on project was super helpful.', submittedAt: '2026-05-22' },
  { id: 'f2', userId: 'u3', userName: 'Rohan Verma', eventId: 'e1', eventTitle: 'Web Development Workshop', rating: 4, comment: 'Great content! Would have liked more time on the deployment section.', submittedAt: '2026-05-22' },
  { id: 'f3', userId: 'u5', userName: 'Kiran Reddy', eventId: 'e2', eventTitle: 'Python Basics Bootcamp', rating: 5, comment: 'Great implementation with clean architecture. The execution was spot on!', submittedAt: '2026-05-10' },
  { id: 'f4', userId: 'u7', userName: 'Dev Mehta', eventId: 'e2', eventTitle: 'Python Basics Bootcamp', rating: 4, comment: 'Good and detailed implementation but could use more test coverage.', submittedAt: '2026-05-10' },
  { id: 'f5', userId: 'u6', userName: 'Meera Iyer', eventId: 'e4', eventTitle: 'Git & GitHub Workshop', rating: 5, comment: 'Alex Johnson and team did a fantastic job building the entire thing!', submittedAt: '2026-05-05' },
];

// ─── APPLICATIONS ─────────────────────────────────────────────────────────────
export const MOCK_APPLICATIONS: ApplicationForm[] = [
  { id: 'app1', userId: 'u7', userName: 'Dev Mehta', email: 'dev@example.com', domain: 'Web Dev', year: '1st Year', branch: 'CSE', whyJoin: 'I want to learn and contribute to the community.', experience: '3 months of self-study in HTML/CSS/JS', status: 'pending', submittedAt: '2026-05-20' },
  { id: 'app2', userId: 'new1', userName: 'John Smith', email: 'john@example.com', domain: 'App Dev', year: '2nd Year', branch: 'IT', whyJoin: 'Looking to collaborate on projects and build my portfolio.', experience: '1 year of Flutter development', status: 'shortlisted', submittedAt: '2026-05-19' },
  { id: 'app3', userId: 'new2', userName: 'Sarah Connor', email: 'sarah@example.com', domain: 'AI/ML', year: '3rd Year', branch: 'CSE', whyJoin: 'Want to work on real-world AI projects.', experience: 'Completed Andrew Ng ML course, 2 personal projects', status: 'accepted', submittedAt: '2026-05-18' },
  { id: 'app4', userId: 'new3', userName: 'Raj Kumar', email: 'raj@example.com', domain: 'Cybersecurity', year: '2nd Year', branch: 'ECE', whyJoin: 'Passionate about security and CTFs.', experience: 'Participated in 3 CTF competitions', status: 'rejected', submittedAt: '2026-05-17' },
];

// ─── DASHBOARD STATS ──────────────────────────────────────────────────────────
export const DASHBOARD_STATS: DashboardStats = {
  totalMembers: 512,
  activeMembers: 342,
  totalEvents: 48,
  eventsThisMonth: 6,
  projectSubmissions: 128,
  certificatesIssued: 320,
  pendingReviews: 14,
};

// ─── LEADERBOARD ──────────────────────────────────────────────────────────────
export const LEADERBOARD = MOCK_USERS.sort((a, b) => b.points - a.points);

// ─── TEAM MEMBERS ─────────────────────────────────────────────────────────────
export const CORE_TEAM = [
  { ...MOCK_USERS[0], position: 'President', department: 'Leadership' },
  { ...MOCK_USERS[1], position: 'Design Lead', department: 'Design' },
  { ...MOCK_USERS[3], position: 'Open Source Lead', department: 'Engineering' },
  { ...MOCK_USERS[7], position: 'AI/ML Lead', department: 'Research' },
  { ...MOCK_USERS[2], position: 'Security Lead', department: 'Engineering' },
  { ...MOCK_USERS[5], position: 'Content Lead', department: 'Content' },
];

// ─── DOMAINS ──────────────────────────────────────────────────────────────────
export const DOMAINS = [
  { name: 'Web Development', icon: 'Globe', count: 145, color: '#2563EB', desc: 'React, Next.js, Node.js, APIs' },
  { name: 'App Development', icon: 'Smartphone', count: 89, color: '#7C3AED', desc: 'Flutter, React Native, iOS, Android' },
  { name: 'AI / ML', icon: 'Brain', count: 112, color: '#059669', desc: 'Python, TensorFlow, PyTorch, LLMs' },
  { name: 'Cybersecurity', icon: 'Shield', count: 67, color: '#DC2626', desc: 'CTF, Pen Testing, Network Security' },
  { name: 'Open Source', icon: 'GitBranch', count: 54, color: '#D97706', desc: 'GitHub, Contributions, OSS Projects' },
  { name: 'Data Science', icon: 'BarChart2', count: 78, color: '#0891B2', desc: 'Analytics, Visualization, Statistics' },
];
