'use client';
import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-default)',
      paddingTop: 'var(--space-16)',
      paddingBottom: 'var(--space-8)',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div className="grid-4" style={{ marginBottom: 'var(--space-12)' }}>
          
          {/* Brand Col */}
          <div className="flex-col gap-4" style={{ display: 'flex' }}>
            <Link href="/" className="flex items-center gap-2" style={{ textDecoration: 'none', marginBottom: 'var(--space-2)' }}>
              <div style={{ display: 'flex', position: 'relative', width: 24, height: 24 }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: 16, height: 16, border: '2px solid var(--text-primary)' }} />
                <div style={{ position: 'absolute', bottom: 0, right: 0, width: 16, height: 16, border: '2px solid var(--text-primary)', background: 'var(--bg-card)' }} />
              </div>
              <span style={{ fontWeight: 800, letterSpacing: '0.05em', fontSize: '1rem' }}>CODING CLUB</span>
            </Link>
            <p className="text-sm text-muted" style={{ maxWidth: '280px' }}>
              Code. Create. Collaborate.<br />
              A community of curious minds building the future through tech.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="text-muted hover:text-primary transition-fast">GitHub</Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex-col gap-3" style={{ display: 'flex' }}>
            <h4 className="text-sm font-semibold mb-2">Quick Links</h4>
            <Link href="/" className="text-sm text-muted hover:text-primary">Home</Link>
            <Link href="/about" className="text-sm text-muted hover:text-primary">About Us</Link>
            <Link href="/events" className="text-sm text-muted hover:text-primary">Events</Link>
            <Link href="/projects" className="text-sm text-muted hover:text-primary">Projects</Link>
          </div>

          {/* Resources */}
          <div className="flex-col gap-3" style={{ display: 'flex' }}>
            <h4 className="text-sm font-semibold mb-2">Resources & More</h4>
            <Link href="/resources" className="text-sm text-muted hover:text-primary">Notes & PDFs</Link>
            <Link href="/resources" className="text-sm text-muted hover:text-primary">Blogs</Link>
            <Link href="/gallery" className="text-sm text-muted hover:text-primary">Gallery</Link>
            <Link href="/leaderboard" className="text-sm text-muted hover:text-primary">Leaderboard</Link>
          </div>

          {/* Newsletter */}
          <div className="flex-col gap-4" style={{ display: 'flex' }}>
            <h4 className="text-sm font-semibold mb-2">Stay Updated</h4>
            <p className="text-sm text-muted">Subscribe to our newsletter for latest events and resources.</p>
            <div className="flex gap-2" style={{ display: 'flex', marginTop: 'var(--space-2)' }}>
              <input type="email" placeholder="Enter your email" className="input" style={{ flex: 1 }} />
              <button className="btn btn-primary">Subscribe</button>
            </div>
            <div className="flex-col gap-2 mt-4" style={{ display: 'flex', marginTop: 'var(--space-4)' }}>
              <div className="flex items-center gap-2 text-sm text-muted" style={{ display: 'flex' }}>
                <Mail size={14} /> hello@codingclub.edu
              </div>
              <div className="flex items-center gap-2 text-sm text-muted" style={{ display: 'flex' }}>
                <MapPin size={14} /> Computer Center, Main Block
              </div>
            </div>
          </div>
        </div>

        <div className="divider" style={{ margin: 'var(--space-8) 0' }} />

        <div className="flex items-center justify-between flex-wrap gap-4" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <p className="text-xs text-muted">© 2026 Coding Club. All rights reserved.</p>
          <div className="flex gap-4" style={{ display: 'flex' }}>
            <Link href="#" className="text-xs text-muted hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="text-xs text-muted hover:text-primary">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
