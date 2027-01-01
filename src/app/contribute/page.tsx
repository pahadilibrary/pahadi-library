import type { Metadata } from 'next';
import Link from 'next/link';
import { SongDoorArt, StoryDoorArt } from '@/components/contribute/ContributeArt';

const siteUrl = 'https://himalayafolk.com';
const description =
  'Share a folk story, the lore of your village devta, or a Pahadi folk song with Himalaya Folk. Write it in your own language, with Hindi or English if you can.';

export const metadata: Metadata = {
  title: 'Contribute a story or a song',
  description,
  alternates: { canonical: `${siteUrl}/contribute` },
  openGraph: {
    title: 'Contribute a story or a song',
    description,
    url: `${siteUrl}/contribute`,
    type: 'website',
    siteName: 'Himalaya Folk',
    images: [{ url: `${siteUrl}/images/og-default.jpg`, width: 1200, height: 630, alt: 'Contribute to Himalaya Folk' }],
  },
  twitter: { card: 'summary_large_image', title: 'Contribute a story or a song', description, images: [`${siteUrl}/images/og-default.jpg`] },
};

const DOORS = [
  {
    href: '/contribute/story',
    no: 'Folklore',
    title: 'A story, or a lore',
    text: 'The tale of a devta, a place, a fair, a hero or a ghost, the way your village tells it. Write it in Hindi or English, in your own language, or both.',
    asks: ['The story', 'In your language', 'Your name & region, if you like'],
    cta: 'Share a story',
    Art: StoryDoorArt,
  },
  {
    href: '/contribute/song',
    no: 'Songs',
    title: 'A song',
    text: 'The lyrics of a folk song you know, from a wedding, the fields or your own family. Found a mistake in a song already here? Send the correction the same way.',
    asks: ['The lyrics', 'A translation, if you have one', 'Where it is sung'],
    cta: 'Share a song',
    Art: SongDoorArt,
  },
];

const STEPS = [
  { title: 'You share it', text: 'In any language, in a few lines or many. Nothing in the story form is required.' },
  { title: 'We read it, and write it down', text: 'We check it, translate it into English and Hindi, and keep your own words as you gave them.' },
  { title: 'It joins the archive', text: 'On the site, and sometimes on Instagram. Your name goes with it only if you say so.' },
];

export default function ContributePage() {
  return (
    <>
      <section className="hf-page-head cb-head">
        <div className="hf-wrap">
          <span className="hf-label">Contribute</span>
          <h1 className="hf-h1">Tell us what you remember</h1>
          <p className="hf-lede">
            Himalaya Folk is written by the people who remember. A story your grandmother told, the lore of your village devta,
            a song from a wedding: choose one, and share it the way it was told to you.
          </p>
          <p className="hf-hand cb-head-note" aria-hidden="true">every village remembers something</p>
        </div>
      </section>

      <section className="hf-wrap cb-doors" aria-label="What would you like to share?">
        {DOORS.map(({ href, no, title, text, asks, cta, Art }) => (
          <Link key={href} href={href} className="cb-door">
            <span className="cb-door-mat">
              <Art className="cb-door-art" title={false} />
            </span>
            <span className="cb-door-body">
              <span className="hf-card-no">{no}</span>
              <span className="cb-door-title">{title}</span>
              <span className="cb-door-text">{text}</span>
              <span className="cb-door-asks">
                {asks.map((a) => (
                  <span key={a} className="cb-chip">{a}</span>
                ))}
              </span>
              <span className="hf-btn hf-btn--deodar cb-door-btn">
                {cta} <span aria-hidden="true">→</span>
              </span>
            </span>
          </Link>
        ))}
      </section>

      <div className="hf-roof" aria-hidden="true" />
      <section className="hf-wool cb-steps-band">
        <div className="hf-wrap">
          <div className="hf-section-head">
            <div>
              <span className="hf-label">After you share</span>
              <h2 className="hf-h2">How it reaches the archive</h2>
            </div>
          </div>
          <ol className="cb-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="cb-step">
                <span className="hf-hand cb-step-no" aria-hidden="true">{i + 1}</span>
                <h3 className="cb-step-title">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="cb-steps-note">
            Want to see what others have shared? Read the <Link href="/folklore">folklore</Link> and the{' '}
            <Link href="/songs">songs</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
