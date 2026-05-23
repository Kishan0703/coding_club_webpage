'use client';
import { FileText, Download, BookOpen, Brain, Video, Layers3, ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const RESOURCES = [
  { id: 1, title: 'React Crash Course Notes', type: 'PDF', size: '2.4 MB', category: 'Frontend', desc: 'Hooks, routing, state, and a practical component checklist.' },
  { id: 2, title: 'Data Structures Cheat Sheet', type: 'PDF', size: '1.1 MB', category: 'Core CS', desc: 'Quick references for arrays, trees, graphs, and complexity.' },
  { id: 3, title: 'Git & GitHub Guide', type: 'PDF', size: '3.5 MB', category: 'Tools', desc: 'Branching, pull requests, conflict resolution, and review flow.' },
  { id: 4, title: 'Machine Learning Basics', type: 'PDF', size: '5.2 MB', category: 'AI/ML', desc: 'Foundations of training, evaluation, and model selection.' },
  { id: 5, title: 'Backend with Node.js', type: 'Slides', size: '4.8 MB', category: 'Backend', desc: 'Routing, APIs, authentication, and deployment notes.' },
  { id: 6, title: 'UI/UX Design Principles', type: 'Figma', size: '12 MB', category: 'Design', desc: 'Layout rhythm, accessibility, and interface decisions.' },
  { id: 7, title: 'System Design Interview Prep', type: 'PDF', size: '8.1 MB', category: 'Core CS', desc: 'Scaling basics, caching, queues, and architecture patterns.' },
  { id: 8, title: 'Docker for Beginners', type: 'PDF', size: '2.9 MB', category: 'DevOps', desc: 'Images, containers, compose files, and deployment workflows.' },
  { id: 9, title: 'Build Night Starter Kit', type: 'Link', size: 'Live', category: 'Workflow', desc: 'A curated pack with templates, checklists, and demo examples.' },
  { id: 10, title: 'Interview Prep Sprint', type: 'PDF', size: '6.2 MB', category: 'Placement', desc: 'Weekly prep plan with DSA, system design, and mock interview prompts.' },
];

const RESOURCE_HIGHLIGHTS = [
  { title: 'Pinned study track', text: 'A guided path for members who want to move from fundamentals to deployment.' },
  { title: 'Review-ready templates', text: 'Templates for project docs, README files, and launch posts.' },
  { title: 'Updated every month', text: 'New notes and handpicked links are added after workshops and club sessions.' },
];

export default function ResourcesPage() {
  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />
      <section className="section bg-secondary min-h-screen">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>RESOURCES</h1>
            <p className="text-lg text-muted mt-2">Notes, PDFs, guides, and launch-ready references for our community.</p>
          </div>
          <div className="grid-3 mb-10" style={{ gap: 'var(--space-4)', marginBottom: 'var(--space-10)' }}>
            {RESOURCE_HIGHLIGHTS.map(item => (
              <div key={item.title} className="card" style={{ padding: 'var(--space-5)' }}>
                <div className="badge badge-outline mb-3 w-fit" style={{ width: 'fit-content' }}>{item.title}</div>
                <p className="text-sm text-muted">{item.text}</p>
              </div>
            ))}
          </div>
          <div className="grid-2 max-w-4xl mx-auto">
            {RESOURCES.map(res => (
              <div key={res.id} className="card flex items-start justify-between" style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-4)' }}>
                <div className="flex items-center gap-4" style={{ display: 'flex' }}>
                  <div className="avatar avatar-md bg-blue" style={{ color: 'white' }}>
                    {res.type === 'PDF' ? <BookOpen size={20} /> : res.type === 'Slides' ? <Layers3 size={20} /> : res.type === 'Figma' ? <Brain size={20} /> : res.type === 'Link' ? <ArrowUpRight size={20} /> : res.type === 'Video' ? <Video size={20} /> : <FileText size={20} />}
                  </div>
                  <div>
                    <div className="badge badge-outline mb-1 text-[10px]">{res.category}</div>
                    <h3 className="font-bold">{res.title}</h3>
                    <div className="text-xs text-muted mt-1">{res.type} • {res.size}</div>
                    <p className="text-sm text-muted mt-2" style={{ maxWidth: 420 }}>{res.desc}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-2)' }}>
                  <button className="btn-icon btn-ghost" aria-label={`Download ${res.title}`}><Download size={20} /></button>
                  <span className="text-xs text-muted">Updated content</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
