import mundo1 from './MUNDO_1_DATASET.json';
// import mundo2 from './MUNDO_2_DATASET.json'; // descomente quando o arquivo existir

import type { WorldDataset, Episode } from '../types/content';

export const AVAILABLE_WORLDS: WorldDataset[] = [
  mundo1 as unknown as WorldDataset,
];

export function getFlatEpisodes(world: WorldDataset): Episode[] {
  return world.journeys
    .slice()
    .sort((a, b) => a.order - b.order)
    .flatMap((j) => j.episodes.slice().sort((a, b) => a.order - b.order));
}

export function getEpisodeById(episodeId: string): Episode | undefined {
  for (const world of AVAILABLE_WORLDS) {
    for (const journey of world.journeys) {
      const ep = journey.episodes.find((e) => e.episode_id === episodeId);
      if (ep) return ep;
    }
  }
  return undefined;
}

export function getEpisodeState(
  episodeId: string,
  completedEpisodes: string[],
  flatIds: string[],
): 'done' | 'current' | 'locked' {
  if (completedEpisodes.includes(episodeId)) return 'done';
  const idx = flatIds.indexOf(episodeId);
  const prev = flatIds[idx - 1];
  if (idx === 0 || (prev && completedEpisodes.includes(prev))) return 'current';
  return 'locked';
}

export function getCurrentEpisode(world: WorldDataset, completedEpisodes: string[]): Episode | undefined {
  return getFlatEpisodes(world).find((ep) => !completedEpisodes.includes(ep.episode_id));
}
