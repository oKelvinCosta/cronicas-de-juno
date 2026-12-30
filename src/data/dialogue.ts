export * from './dialogue/loreAndCodex.ts';
export { ACT1_STAGE_NARRATIVES } from './dialogue/act1Narratives.ts';
export { ACT2_STAGE_NARRATIVES, ULTIMATE_QUOTES, JUNO1_PROOF_ECHO } from './dialogue/act2Narratives.ts';

import type { StageNarrative } from './dialogue/loreAndCodex.ts';
import { ACT1_STAGE_NARRATIVES } from './dialogue/act1Narratives.ts';
import { ACT2_STAGE_NARRATIVES } from './dialogue/act2Narratives.ts';

export const STAGE_NARRATIVES: Record<string, StageNarrative> = {
  ...ACT1_STAGE_NARRATIVES,
  ...ACT2_STAGE_NARRATIVES,
};
