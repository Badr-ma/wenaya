export function prefersShopPoster(reducedMotion: boolean, saveData?: boolean, connectionType?: string) {
  return reducedMotion || saveData === true || connectionType === "slow-2g" || connectionType === "2g";
}

export const HERO_PLAYBACK_VISIBILITY = 0.12;
