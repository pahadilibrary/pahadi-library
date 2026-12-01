import type { ComponentType } from 'react';
import JidyeriGhasyari from './JidyeriGhasyari';

/** Hand-drawn covers, by song slug. Songs not listed get the automatic landscape. */
export const CUSTOM_COVERS: Record<string, ComponentType<{ className?: string }>> = {
  'Jidyeri-Ghasyari': JidyeriGhasyari,
};
