import type { ComponentType } from 'react';
import BarkhaChaumasi from './BarkhaChaumasi';
import JamnaPaarBijori from './JamnaPaarBijori';
import KhaltuyaAajHo from './KhaltuyaAajHo';
import JhauliyeCover from './Jhauliye';
import JidyeriGhasyari from './JidyeriGhasyari';
import JumiJumiRohru from './JumiJumiRohru';
import KabhiSilaPakhon from './KabhiSilaPakhon';
import LayunChoBhaagChaati from './LayunChoBhaagChaati';
import MamaRauniya from './MamaRauniya';
import ManaikiPeerh from './ManaikiPeerh';
import NayuNayuByoCh from './NayuNayuByoCh';
import RogPuraanuKate from './RogPuraanuKate';
import SachManaNaMana from './SachManaNaMana';
import SaeraBasgyal from './SaeraBasgyal';
import TeriPidaMaDwiAansu from './TeriPidaMaDwiAansu';
import TenfaCover from './Tenfa';

/**
 * Hand-drawn covers, by song slug. A song not listed here gets an automatic
 * landscape drawn from its title (see SongArt) until it has its own cover.
 */
export const CUSTOM_COVERS: Record<string, ComponentType<{ className?: string }>> = {
  'Jidyeri-Ghasyari': JidyeriGhasyari,
  'kabhi-sila-pakhon': KabhiSilaPakhon,
  '-layu-cho-bhaag-chaati-ki-lyrics': LayunChoBhaagChaati,
  'nayu-nayu-byo-ch': NayuNayuByoCh,
  'rog-puraanu-kate': RogPuraanuKate,
  'teri-pida-ma-dwi-aansu': TeriPidaMaDwiAansu,
  'saera-basgyal': SaeraBasgyal,
  'barkha-chaumasi': BarkhaChaumasi,
  'jamna-paar-bijori': JamnaPaarBijori,
  'khaltuya-aaj-ho': KhaltuyaAajHo,
  'sach-mana-na-mana': SachManaNaMana,
  jhauliye: JhauliyeCover,
  'jumi-jumi-rohru-ri-jaatre': JumiJumiRohru,
  'mama-rauniya': MamaRauniya,
  tenfa: TenfaCover,
  'manaiki-peerh': ManaikiPeerh,
};

/**
 * Each cover's seal colour (the play button stamped on it), picked from the
 * cover's own palette. `ink` is the play mark's colour: cream unless the seal
 * is light enough to need a dark mark.
 */
export const COVER_ACCENTS: Record<string, { color: string; ink?: string }> = {
  'Jidyeri-Ghasyari': { color: '#6B3D7A' },
  'kabhi-sila-pakhon': { color: '#5E5B80' },
  '-layu-cho-bhaag-chaati-ki-lyrics': { color: '#4E6272' },
  'nayu-nayu-byo-ch': { color: '#2E6A8E' },
  'rog-puraanu-kate': { color: '#A12A2F' },
  'teri-pida-ma-dwi-aansu': { color: '#E2C27A', ink: '#0F141B' },
  'saera-basgyal': { color: '#A8742C' },
  'barkha-chaumasi': { color: '#2E4A3B' },
  'jamna-paar-bijori': { color: '#2E3A7A' },
  'khaltuya-aaj-ho': { color: '#C46E1E' },
  'sach-mana-na-mana': { color: '#1F6B66' },
  jhauliye: { color: '#2E6B47' },
  'jumi-jumi-rohru-ri-jaatre': { color: '#8A3A5C' },
  'mama-rauniya': { color: '#4A4670' },
  tenfa: { color: '#5B4A8A' },
  'manaiki-peerh': { color: '#4F604A' },
};

export const DARK_SEAL = { color: '#0F141B', ink: '#F7F5F0' };

export function coverAccent(slug: string): { color: string; ink: string } {
  const a = COVER_ACCENTS[slug];
  return a ? { color: a.color, ink: a.ink ?? '#F7F5F0' } : DARK_SEAL;
}
