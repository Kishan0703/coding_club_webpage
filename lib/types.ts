// ─── Core Types ───────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'member' | 'core' | 'admin' | 'reviewer';
  domain: string[];
  year: number;
  branch: string;
  rollNo: string;
  bio?: string;
  github?: string;
  linkedin?: string;
  points: number;
  rank: number;
  joinedAt: string;
  badges: string[];
}

export interface Event {
  id: string;
  title: string;
  type: 'workshop' | 'hackathon' | 'seminar' | 'meetup' | 'competition';
  domain: string;
  description: string;
  date: string;
  time: string;
  endDate?: string;
  venue: string;
  mode: 'online' | 'offline' | 'hybrid';
  organizer: string;
  maxSeats?: number;
  registeredCount: number;
  status: 'upcoming' | 'ongoing' | 'past';
  image?: string;
  tags: string[];
  requirements?: string[];
  speakers?: Speaker[];
  agenda?: AgendaItem[];
}

export interface Speaker {
  name: string;
  title: string;
  avatar?: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  team: TeamMember[];
  techStack: string[];
  domain: string;
  github?: string;
  demo?: string;
  thumbnail?: string;
  screenshots?: string[];
  status: 'in-review' | 'accepted' | 'rejected' | 'featured';
  submittedAt: string;
  likes: number;
  views: number;
  event?: string;
  tags: string[];
}

export interface TeamMember {
  userId: string;
  name: string;
  role: string;
  avatar?: string;
}

export interface Certificate {
  id: string;
  userId: string;
  userName: string;
  eventId: string;
  eventTitle: string;
  eventDate: string;
  issuedAt: string;
  type: 'participation' | 'achievement' | 'winner';
  verificationCode: string;
  downloadUrl?: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'pdf' | 'video' | 'blog' | 'github' | 'link';
  domain: string;
  url: string;
  size?: string;
  uploadedBy: string;
  uploadedAt: string;
  downloads: number;
  tags: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  author: string;
  authorAvatar?: string;
  publishedAt: string;
  readTime: number;
  tags: string[];
  likes: number;
  comments: number;
  cover?: string;
}

export interface Submission {
  id: string;
  projectId: string;
  projectTitle: string;
  userId: string;
  status: 'in-review' | 'accepted' | 'rejected' | 'completed';
  submittedAt: string;
  feedback?: string;
  score?: number;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'success' | 'warning' | 'event';
  publishedAt: string;
  author: string;
  pinned: boolean;
  target: 'all' | 'members' | 'core';
}

export interface GalleryAlbum {
  id: string;
  title: string;
  eventId?: string;
  coverImage: string;
  imageCount: number;
  createdAt: string;
  tags: string[];
}

export interface AttendanceRecord {
  userId: string;
  userName: string;
  eventId: string;
  timestamp: string;
  method: 'qr' | 'manual';
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface Sponsor {
  id: string;
  name: string;
  logo: string;
  tier: 'platinum' | 'gold' | 'silver' | 'partner';
  website: string;
}

export interface ApplicationForm {
  id: string;
  userId: string;
  userName: string;
  email: string;
  domain: string;
  year: string;
  branch: string;
  whyJoin: string;
  experience: string;
  portfolio?: string;
  status: 'pending' | 'shortlisted' | 'accepted' | 'rejected';
  submittedAt: string;
}

export interface FeedbackEntry {
  id: string;
  userId: string;
  userName: string;
  avatar?: string;
  eventId?: string;
  eventTitle?: string;
  rating: number;
  comment: string;
  submittedAt: string;
}

export type ThemeMode = 'light' | 'dark';

export interface DashboardStats {
  totalMembers: number;
  activeMembers: number;
  totalEvents: number;
  eventsThisMonth: number;
  projectSubmissions: number;
  certificatesIssued: number;
  pendingReviews: number;
}
