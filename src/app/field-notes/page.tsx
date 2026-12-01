import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Field Notes — Coming Soon',
  description: 'Stories from the hills, written by anyone who has one — on Himalayan culture, music and memory. Coming soon.',
};

export default function FieldNotesPage() {
  return (
    <div className="coming-soon-page">
      <div className="coming-soon-inner">
        <span className="section-label">Coming Soon</span>
        <h1>Field Notes</h1>
        <p>
          Stories from the hills — conversations with village elders, songs heard on mountain paths, and
          the culture quietly changing with each passing generation.
        </p>
        <p>
          An open space: anyone with a story from the Himalayas will be able to write here.
        </p>
        <div className="coming-soon-divider">&#9650;</div>
        <p className="coming-soon-sub">Check back soon.</p>
      </div>
    </div>
  );
}
