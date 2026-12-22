import type { ComponentType } from 'react';
import BarkhaChaumasi from './BarkhaChaumasi';
import JamnaPaarBijori from './JamnaPaarBijori';
import KhaltuyaAajHo from './KhaltuyaAajHo';
import JidyeriGhasyari from './JidyeriGhasyari';
import KabhiSilaPakhon from './KabhiSilaPakhon';
import LayunChoBhaagChaati from './LayunChoBhaagChaati';
import NayuNayuByoCh from './NayuNayuByoCh';
import RogPuraanuKate from './RogPuraanuKate';
import SaeraBasgyal from './SaeraBasgyal';
import TeriPidaMaDwiAansu from './TeriPidaMaDwiAansu';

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
};
