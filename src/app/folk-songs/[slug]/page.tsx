import { redirect } from 'next/navigation';

// Folk Songs is "coming soon" for now — any old folk song link goes to that page.
// The previous detail page lives in git history (commit 419f70e) for when it returns.
export default function FolkSongDetailPage() {
  redirect('/folk-songs');
}
