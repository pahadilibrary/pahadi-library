'use client';

import { useEffect, useState } from 'react';

interface Story {
  id: string;
  story_text: string;
  story_native: string;
  native_language: string;
  contributor_name: string;
  region: string;
  instagram: string;
  email: string;
  tag_on_instagram: boolean | null;
  credit_on_site: boolean | null;
  status: string;
  admin_notes: string;
  created_at: string;
}

const answer = (v: boolean | null) => (v === null ? 'Not answered' : v ? 'Yes' : 'No');

/** The stories and lore shared through /contribute/story */
export default function AdminStoriesPage() {
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetch('/api/admin/story-submissions')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => setStories(data.stories || []))
      .catch(() => setFailed(true))
      .finally(() => setLoading(false));
  }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch('/api/admin/story-submissions', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status, admin_notes: stories.find((s) => s.id === id)?.admin_notes || '' }),
    });
    if (res.ok) setStories((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
  }

  async function deleteStory(id: string) {
    if (!confirm('Delete this story permanently?')) return;
    const res = await fetch('/api/admin/story-submissions', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    if (res.ok) setStories((prev) => prev.filter((s) => s.id !== id));
  }

  if (loading) return <div className="admin-page"><p>Loading stories...</p></div>;
  if (failed) {
    return (
      <div className="admin-page">
        <h1>Stories</h1>
        <p>Couldn’t load stories. If this is new, run supabase-story-submissions.sql in the Supabase SQL editor first.</p>
      </div>
    );
  }

  const filtered = filter === 'all' ? stories : stories.filter((s) => s.status === filter);
  const label: Record<string, string> = { pending: 'new', approved: 'used', rejected: 'set aside' };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h1>Stories</h1>
          <p>{stories.filter((s) => s.status === 'pending').length} new, to read</p>
        </div>
        <div className="admin-filter-tabs">
          {['all', 'pending', 'approved', 'rejected'].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`admin-filter-tab ${filter === f ? 'active' : ''}`}>
              {f === 'all' ? 'All' : label[f][0].toUpperCase() + label[f].slice(1)}
              {f !== 'all' && ` (${stories.filter((s) => s.status === f).length})`}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-submissions-list">
        {filtered.map((s) => {
          const first = (s.story_text || s.story_native).split('\n').find((l) => l.trim()) || '';
          return (
            <div key={s.id} className={`admin-submission-card ${s.status}`}>
              <div className="admin-submission-header" onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}>
                <div>
                  <h3>{first.length > 90 ? `${first.slice(0, 90)}…` : first}</h3>
                  <p>
                    by {s.contributor_name || 'someone who left no name'}
                    {s.region && ` from ${s.region}`}
                  </p>
                  <p className="admin-submission-date">
                    {new Date(s.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
                <div className="admin-submission-status">
                  <span className={`admin-badge ${s.status === 'pending' ? 'badge-orange' : s.status === 'approved' ? 'badge-green' : 'badge-gray'}`}>
                    {label[s.status] ?? s.status}
                  </span>
                  <span className="admin-expand-icon">{expandedId === s.id ? '▲' : '▼'}</span>
                </div>
              </div>

              {expandedId === s.id && (
                <div className="admin-submission-body">
                  {s.story_text && (
                    <div className="admin-submission-field">
                      <label>In Hindi or English</label>
                      <pre>{s.story_text}</pre>
                    </div>
                  )}
                  {s.story_native && (
                    <div className="admin-submission-field">
                      <label>In their own language{s.native_language && ` (${s.native_language})`}</label>
                      <pre>{s.story_native}</pre>
                    </div>
                  )}
                  <div className="admin-submission-field">
                    <label>Instagram</label>
                    <p>
                      {s.instagram ? (
                        <a href={`https://instagram.com/${s.instagram}`} target="_blank" rel="noopener noreferrer">@{s.instagram}</a>
                      ) : (
                        'Not given'
                      )}
                    </p>
                  </div>
                  {s.email && (
                    <div className="admin-submission-field">
                      <label>Email</label>
                      <a href={`mailto:${s.email}`}>{s.email}</a>
                    </div>
                  )}
                  <div className="admin-submission-field">
                    <label>Tag them in an Instagram post?</label>
                    <p>{answer(s.tag_on_instagram)}</p>
                  </div>
                  <div className="admin-submission-field">
                    <label>Show their name and region on the site?</label>
                    <p>{answer(s.credit_on_site)}</p>
                  </div>
                  <div className="admin-submission-actions">
                    {s.status !== 'approved' && (
                      <button onClick={() => updateStatus(s.id, 'approved')} className="admin-btn-primary">Mark as used</button>
                    )}
                    {s.status !== 'rejected' && (
                      <button onClick={() => updateStatus(s.id, 'rejected')} className="admin-btn-secondary">Set aside</button>
                    )}
                    {s.status !== 'pending' && (
                      <button onClick={() => updateStatus(s.id, 'pending')} className="admin-btn-secondary">Back to new</button>
                    )}
                    <button onClick={() => deleteStory(s.id)} className="admin-btn-sm btn-danger">Delete</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text)' }}>
            <p>No stories here yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
