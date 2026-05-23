'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Code2, Users, Rocket, ShieldCheck, CalendarDays } from 'lucide-react';

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />
      <section className="section bg-secondary min-h-screen">
        <div className="container">
          <div className="text-center mb-16">
            <h1 className="hero-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>ABOUT US</h1>
            <p className="text-lg text-muted mt-2">Building the future through code, community, and consistency.</p>
          </div>
          <div className="grid-2 mb-10" style={{ gap: 'var(--space-4)' }}>
            <div className="card" style={{ padding: 'var(--space-5)' }}>
              <div className="badge badge-blue mb-3">What we do</div>
              <h2 className="text-xl font-bold mb-2">Learn by building</h2>
              <p className="text-muted">Weekly sessions, design critiques, review circles, and demo days keep the club practical instead of theoretical.</p>
            </div>
            <div className="card" style={{ padding: 'var(--space-5)' }}>
              <div className="badge badge-success mb-3">What you get</div>
              <h2 className="text-xl font-bold mb-2">A launchpad for growth</h2>
              <p className="text-muted">Members get projects, teammates, feedback, and visibility across campus and beyond.</p>
            </div>
          </div>

          <div className="card max-w-5xl mx-auto p-8" style={{ padding: 'var(--space-8)' }}>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted mb-8 leading-relaxed">
              We are a group of passionate students dedicated to learning, sharing, and building innovative software solutions. 
              Our mission is to foster a community where anyone can learn to code, collaborate on meaningful projects, and grow as a developer.
            </p>
            <div className="grid-3 mb-12" style={{ gap: 'var(--space-4)' }}>
              <div className="p-4 border border-default rounded-lg">
                <Code2 size={20} className="mb-3" />
                <h3 className="font-bold text-lg mb-2 text-primary">Ship real work</h3>
                <p className="text-sm text-muted">We focus on project-based learning so members build a portfolio as they learn.</p>
              </div>
              <div className="p-4 border border-default rounded-lg">
                <Users size={20} className="mb-3" />
                <h3 className="font-bold text-lg mb-2 text-primary">Find your people</h3>
                <p className="text-sm text-muted">Small squads, peer reviews, and team events make collaboration natural.</p>
              </div>
              <div className="p-4 border border-default rounded-lg">
                <Rocket size={20} className="mb-3" />
                <h3 className="font-bold text-lg mb-2 text-primary">Launch faster</h3>
                <p className="text-sm text-muted">From idea to deployment, we help members move with structure and momentum.</p>
              </div>
            </div>
            <ul className="text-muted leading-relaxed mb-12" style={{ listStyleType: 'disc', paddingLeft: 'var(--space-4)' }}>
              <li className="mb-2"><strong>Workshops:</strong> Hands-on sessions covering web dev, app dev, AI, and more.</li>
              <li className="mb-2"><strong>Hackathons:</strong> Competitions to challenge your skills and build real products.</li>
              <li className="mb-2"><strong>Projects:</strong> Collaborative open-source projects where you can contribute and learn.</li>
              <li className="mb-2"><strong>Networking:</strong> Connect with peers, alumni, and industry professionals.</li>
              <li className="mb-2"><strong>Mentorship:</strong> Support from leads, alumni, and reviewers who help turn rough ideas into good products.</li>
              <li className="mb-2"><strong>Showcases:</strong> Demo nights and portfolio reviews so members can present their work with confidence.</li>
            </ul>

            <h2 className="text-2xl font-bold mb-4">Our Core Values</h2>
            <div className="grid-2 gap-6 mb-12">
              <div className="p-4 border border-default rounded-lg">
                <h3 className="font-bold text-lg mb-2 text-primary">Inclusivity</h3>
                <p className="text-sm text-muted">We welcome students from all backgrounds, regardless of their prior coding experience.</p>
              </div>
              <div className="p-4 border border-default rounded-lg">
                <h3 className="font-bold text-lg mb-2 text-primary">Innovation</h3>
                <p className="text-sm text-muted">We push boundaries, encouraging out-of-the-box thinking and creative problem-solving.</p>
              </div>
              <div className="p-4 border border-default rounded-lg">
                <h3 className="font-bold text-lg mb-2 text-primary">Collaboration</h3>
                <p className="text-sm text-muted">We believe the best software is built together. Teamwork is at the heart of everything we do.</p>
              </div>
              <div className="p-4 border border-default rounded-lg">
                <h3 className="font-bold text-lg mb-2 text-primary">Continuous Learning</h3>
                <p className="text-sm text-muted">Tech moves fast. We focus on adaptability and lifelong learning over mastering a single tool.</p>
              </div>
              <div className="p-4 border border-default rounded-lg">
                <h3 className="font-bold text-lg mb-2 text-primary">Ownership</h3>
                <p className="text-sm text-muted">Members are encouraged to take initiative, lead ideas, and own what they build end to end.</p>
              </div>
            </div>

            <h2 className="text-2xl font-bold mb-4">Club History</h2>
            <p className="text-muted leading-relaxed">
              Founded in 2019 by a small group of enthusiastic computer science students, the Coding Club started as a weekly meetup in the library to discuss algorithms. Over the years, it has evolved into the largest technical society on campus, hosting annual flagship hackathons attended by hundreds of students across the region, and launching dozens of successful open-source projects that are used by the student body every day.
            </p>
            <div className="mt-8 grid-2" style={{ gap: 'var(--space-4)' }}>
              <div className="card" style={{ padding: 'var(--space-5)' }}>
                <div className="flex items-center gap-2 mb-3" style={{ display: 'flex' }}><CalendarDays size={18} /> <span className="font-semibold">Our cadence</span></div>
                <p className="text-sm text-muted">Workshops, build nights, monthly showcases, and hackathons keep the club active year-round.</p>
              </div>
              <div className="card" style={{ padding: 'var(--space-5)' }}>
                <div className="flex items-center gap-2 mb-3" style={{ display: 'flex' }}><ShieldCheck size={18} /> <span className="font-semibold">Our standard</span></div>
                <p className="text-sm text-muted">We value original work, thoughtful collaboration, and clear communication across every project.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
