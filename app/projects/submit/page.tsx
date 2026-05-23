'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Check, ChevronLeft, ChevronRight, Upload, Plus, X, GitBranch, Link2 } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function SubmitProjectPage() {
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  
  const [formData, setFormData] = useState({
    title: '',
    tagline: '',
    domain: '',
    event: '',
    description: '',
    problem: '',
    impact: '',
    techStack: [] as string[],
    github: '',
    demo: '',
    linkedin: '',
    repo: '',
    team: [{ name: 'Arjun Sharma', role: 'Lead' }]
  });

  const [techInput, setTechInput] = useState('');

  const nextStep = () => { if (step < totalSteps) setStep(step + 1); };
  const prevStep = () => { if (step > 1) setStep(step - 1); };

  const handleTechAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && techInput.trim()) {
      e.preventDefault();
      if (!formData.techStack.includes(techInput.trim())) {
        setFormData({ ...formData, techStack: [...formData.techStack, techInput.trim()] });
      }
      setTechInput('');
    }
  };

  const removeTech = (tech: string) => {
    setFormData({ ...formData, techStack: formData.techStack.filter(t => t !== tech) });
  };

  return (
    <div style={{ paddingTop: 'var(--navbar-h)' }}>
      <Navbar />

      <section className="section bg-secondary min-h-screen">
        <div className="container">
          <div className="mb-8" style={{ marginBottom: 'var(--space-8)' }}>
            <Link href="/projects" className="flex items-center gap-2 text-sm text-muted hover:text-primary mb-4" style={{ display: 'inline-flex' }}>
              <ChevronLeft size={16} /> Back to Projects
            </Link>
            <h1 className="text-3xl font-bold">Submit Your Project</h1>
            <p className="text-muted mt-2">Share what you&apos;ve built with the community.</p>
          </div>

          <div className="grid" style={{ gridTemplateColumns: '1fr 340px', gap: 'var(--space-8)', alignItems: 'start' }}>
            <div className="card" style={{ background: 'var(--bg-card-solid)' }}>
              
              {/* STEPPER */}
              <div className="stepper">
                {[1, 2, 3, 4].map(s => (
                  <div key={s} className={`step ${step === s ? 'active' : ''} ${step > s ? 'completed' : ''}`}>
                    <div className="step-indicator">
                      {step > s ? <Check size={16} /> : s}
                    </div>
                    {s < 4 && <div className="step-line"></div>}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mb-8 px-2 text-xs text-muted font-medium" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-8)', padding: '0 8px' }}>
                <span>Basic Info</span>
                <span style={{ marginLeft: '-15px' }}>Project Info</span>
                <span style={{ marginLeft: '-15px' }}>Links & Media</span>
                <span>Team & Submit</span>
              </div>

              <div className="divider" style={{ margin: 'var(--space-6) 0' }} />

              {/* FORM STEPS */}
              <div style={{ minHeight: '400px' }}>
                {step === 1 && (
                  <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                    <h3 className="text-xl font-bold mb-2">Basic Information</h3>
                    <div className="input-group">
                      <label className="input-label">Project Title</label>
                      <input type="text" className="input" placeholder="e.g. StudyBuddy" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
                    </div>
                    <div className="input-group">
                      <label className="input-label">Short Tagline</label>
                      <input type="text" className="input" placeholder="A one-sentence description of what it does" value={formData.tagline} onChange={e => setFormData({...formData, tagline: e.target.value})} />
                    </div>
                    <div className="grid-2">
                      <div className="input-group">
                        <label className="input-label">Domain</label>
                        <select className="select" value={formData.domain} onChange={e => setFormData({...formData, domain: e.target.value})}>
                          <option value="">Select domain</option>
                          <option>Web Dev</option>
                          <option>App Dev</option>
                          <option>AI/ML</option>
                          <option>Cybersecurity</option>
                        </select>
                      </div>
                      <div className="input-group">
                        <label className="input-label">Event (Optional)</label>
                        <select className="select" value={formData.event} onChange={e => setFormData({...formData, event: e.target.value})}>
                          <option value="">Select event</option>
                          <option>HackClub 2026</option>
                          <option>Web Dev Workshop Project</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                    <h3 className="text-xl font-bold mb-2">Project Details</h3>
                    <div className="input-group">
                      <label className="input-label">Full Description</label>
                      <textarea className="textarea" placeholder="Explain the problem you're solving and how your solution works..." style={{ height: '150px' }} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
                    </div>
                    <div className="grid-2">
                      <div className="input-group">
                        <label className="input-label">Problem Statement</label>
                        <textarea className="textarea" placeholder="What user problem does this solve?" style={{ height: '110px' }} value={formData.problem} onChange={e => setFormData({...formData, problem: e.target.value})}></textarea>
                      </div>
                      <div className="input-group">
                        <label className="input-label">Impact / Outcome</label>
                        <textarea className="textarea" placeholder="What changed after building this?" style={{ height: '110px' }} value={formData.impact} onChange={e => setFormData({...formData, impact: e.target.value})}></textarea>
                      </div>
                    </div>
                    <div className="input-group">
                      <label className="input-label">Tech Stack</label>
                      <input type="text" className="input mb-2" placeholder="Type a technology and press Enter" value={techInput} onChange={e => setTechInput(e.target.value)} onKeyDown={handleTechAdd} style={{ marginBottom: 'var(--space-2)' }} />
                      <div className="flex flex-wrap gap-2" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                        {formData.techStack.map(tech => (
                          <div key={tech} className="chip flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            {tech} <X size={14} style={{ cursor: 'pointer' }} onClick={() => removeTech(tech)} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                    <h3 className="text-xl font-bold mb-2">Links & Media</h3>
                    <div className="grid-2">
                      <div className="input-group">
                        <label className="input-label">GitHub Repository URL</label>
                        <input type="url" className="input" placeholder="https://github.com/..." value={formData.repo} onChange={e => setFormData({...formData, repo: e.target.value})} />
                      </div>
                      <div className="input-group">
                        <label className="input-label">Deployed App URL</label>
                        <input type="url" className="input" placeholder="https://..." value={formData.demo} onChange={e => setFormData({...formData, demo: e.target.value})} />
                      </div>
                    </div>
                    <div className="grid-2">
                      <div className="input-group">
                        <label className="input-label">LinkedIn Post URL (Optional)</label>
                        <input type="url" className="input" placeholder="https://linkedin.com/post/..." value={formData.linkedin} onChange={e => setFormData({...formData, linkedin: e.target.value})} />
                      </div>
                      <div className="input-group">
                        <label className="input-label">Documentation / Notion Link</label>
                        <input type="url" className="input" placeholder="https://..." />
                      </div>
                    </div>
                    <div className="grid-2">
                      <div className="input-group">
                        <label className="input-label">README / Case Study Link</label>
                        <input type="url" className="input" placeholder="https://..." />
                      </div>
                      <div className="input-group">
                        <label className="input-label">Feature Video / Demo Reel</label>
                        <input type="url" className="input" placeholder="https://youtube.com/..." />
                      </div>
                    </div>
                    <div className="input-group mt-4" style={{ marginTop: 'var(--space-4)' }}>
                      <label className="input-label mb-2">Project Thumbnail</label>
                      <div className="file-upload">
                        <Upload size={32} className="mx-auto text-muted mb-4" style={{ margin: '0 auto', marginBottom: 'var(--space-4)' }} />
                        <p className="font-semibold">Click to upload or drag and drop</p>
                        <p className="text-xs text-muted mt-1">SVG, PNG, JPG or GIF (max. 5MB)</p>
                      </div>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="animate-fade-in flex-col gap-6" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                    <h3 className="text-xl font-bold mb-2">Team & Submit</h3>
                    
                    <div>
                      <div className="flex items-center justify-between mb-4" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-4)' }}>
                        <label className="input-label m-0">Team Members</label>
                        <button className="btn-ghost text-xs text-blue flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Plus size={14} /> Add Member
                        </button>
                      </div>
                      
                      <div className="flex-col gap-3" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                        {formData.team.map((m, i) => (
                          <div key={i} className="flex items-center gap-4 p-3 border border-default rounded" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', padding: '12px', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)' }}>
                            <div className="avatar avatar-md">{m.name.charAt(0)}</div>
                            <div className="flex-1" style={{ flex: 1 }}>
                              <div className="font-semibold text-sm">{m.name}</div>
                              <div className="text-xs text-muted">{m.role}</div>
                            </div>
                            {i > 0 && <button className="btn-icon-sm text-error"><X size={16}/></button>}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-secondary rounded border border-default mt-4" style={{ padding: 'var(--space-4)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)', marginTop: 'var(--space-4)' }}>
                      <h4 className="font-semibold text-sm mb-2">Ready to submit?</h4>
                      <p className="text-xs text-muted">By submitting, you confirm that this project follows the club&apos;s code of conduct and is an original work.</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="divider" style={{ margin: 'var(--space-6) 0' }} />

              <div className="flex justify-between items-center" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button className="btn btn-secondary" onClick={prevStep} disabled={step === 1}>
                  <ChevronLeft size={16} /> Back
                </button>
                
                {step < totalSteps ? (
                  <button className="btn btn-primary" onClick={nextStep}>
                    Next Step <ChevronRight size={16} />
                  </button>
                ) : (
                  <Link href="/my-submissions" className="btn btn-primary">
                    Submit Project
                  </Link>
                )}
              </div>

            </div>

            {/* PREVIEW SIDEBAR */}
            <div className="hidden lg:block sticky" style={{ top: 'calc(var(--navbar-h) + var(--space-8))' }}>
              <div className="text-sm font-semibold text-muted uppercase tracking-widest mb-4">Live Preview</div>
              <div className="card">
                <div className="badge badge-outline mb-3 w-fit" style={{ width: 'fit-content' }}>{formData.domain || 'Domain'}</div>
                <h3 className="text-xl font-bold mb-2">{formData.title || 'Project Title'}</h3>
                <p className="text-sm text-muted mb-6" style={{ minHeight: '40px' }}>
                  {formData.tagline || 'Project tagline will appear here...'}
                </p>
                {formData.description && <p className="text-sm text-secondary mb-4" style={{ lineHeight: 1.6 }}>{formData.description}</p>}
                
                {formData.techStack.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
                    {formData.techStack.map(tech => <span key={tech} className="chip">{tech}</span>)}
                  </div>
                )}

                <div className="divider" style={{ margin: 'var(--space-4) 0' }} />

                <div className="flex-col gap-3" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  <div className="flex" style={{ display: 'flex' }}>
                    {formData.team.map((member, i) => (
                      <div key={i} className="avatar avatar-sm border-2 border-card" style={{ marginLeft: i > 0 ? -10 : 0, border: '2px solid var(--bg-card-solid)', zIndex: 10 - i }}>
                        {member.name.charAt(0)}
                      </div>
                    ))}
                  </div>
                  <span className="text-xs text-muted">{formData.team.length} member(s)</span>
                  <div className="flex items-center gap-2 text-xs text-muted" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <GitBranch size={12} /> {formData.repo || 'Repo link pending'}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <Link2 size={12} /> {formData.demo || 'Deployment link pending'}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg> {formData.linkedin || 'LinkedIn post pending'}
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
