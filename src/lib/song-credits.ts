/**
 * People to credit on a song's page, beyond the singer: who recorded it,
 * who translated it, whose research the story comes from, and the team
 * they're with (linked).
 */
export interface Team {
  name: string;
  url: string;
}

export interface SongCredit {
  label: string;
  /** A person's name, or the team's own name when the team as a whole is credited */
  name: string;
  /** The team the person is with; when `name` is the team itself, its link */
  team?: Team;
}

export const ZEDTELLS: Team = { name: 'Zedtells', url: 'https://www.zedtells.com/' };

export const SONG_CREDITS: Record<string, SongCredit[]> = {
  tenfa: [
    { label: 'Recorded by', name: 'Team Zedtells', team: ZEDTELLS },
    { label: 'Translated by', name: 'Pramiti Negi', team: ZEDTELLS },
    { label: 'Story & notes', name: 'Team Zedtells', team: ZEDTELLS },
  ],
};

export function creditsFor(slug: string): SongCredit[] {
  return SONG_CREDITS[slug] ?? [];
}

/** True when a credit names the team itself rather than a person in it. */
export function isTeamCredit(c: SongCredit): boolean {
  return Boolean(c.team) && c.name === `Team ${c.team!.name}`;
}
