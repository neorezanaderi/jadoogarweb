export type SceneId = 'scene1' | 'scene2' | 'scene3';

export interface SceneConfig {
  readonly id: SceneId;
  readonly chapterNumber: '01' | '02' | '03';
  readonly basePath: string;
  readonly frameCount: number;
  readonly prefix: string;
  readonly extension: string;
}

export interface FrameDescriptor {
  readonly globalIndex: number;
  readonly sceneId: SceneId;
  readonly sceneFrameNumber: number;
  readonly url: string;
}

export const SCENE_FRAME_COUNT = 96;

export const SCENES: ReadonlyArray<SceneConfig> = [
  {
    id: 'scene1',
    chapterNumber: '01',
    basePath: '/frames/scene1',
    frameCount: SCENE_FRAME_COUNT,
    prefix: 'ezgif-frame-',
    extension: '.jpg',
  },
  {
    id: 'scene2',
    chapterNumber: '02',
    basePath: '/frames/scene2',
    frameCount: SCENE_FRAME_COUNT,
    prefix: 'ezgif-frame-',
    extension: '.jpg',
  },
  {
    id: 'scene3',
    chapterNumber: '03',
    basePath: '/frames/scene3',
    frameCount: SCENE_FRAME_COUNT,
    prefix: 'ezgif-frame-',
    extension: '.jpg',
  },
];

export function padFrameNumber(frameNumber: number): string {
  return String(frameNumber).padStart(3, '0');
}

export function buildFrameUrl(scene: SceneConfig, frameNumber: number): string {
  return `${scene.basePath}/${scene.prefix}${padFrameNumber(frameNumber)}${scene.extension}`;
}

export function getLastFrameUrl(sceneId: SceneId): string {
  const scene = SCENES.find((item) => item.id === sceneId);
  if (!scene) {
    return buildFrameUrl(SCENES[0], SCENE_FRAME_COUNT);
  }
  return buildFrameUrl(scene, scene.frameCount);
}

export const ALL_FRAMES: ReadonlyArray<FrameDescriptor> = SCENES.flatMap((scene, sceneIdx) => {
  const offset = sceneIdx * SCENE_FRAME_COUNT;
  return Array.from({ length: scene.frameCount }, (_, i) => {
    const sceneFrameNumber = i + 1;
    return {
      globalIndex: offset + i,
      sceneId: scene.id,
      sceneFrameNumber,
      url: buildFrameUrl(scene, sceneFrameNumber),
    };
  });
});

export const TOTAL_FRAME_COUNT = ALL_FRAMES.length;

/**
 * Returns the active global frame indices for playback.
 * On mobile, steps every 2nd frame while preserving the final frame of the film.
 */
export function getPlaybackFrameIndices(isMobile: boolean): ReadonlyArray<number> {
  if (!isMobile) {
    return ALL_FRAMES.map((frame) => frame.globalIndex);
  }
  const indices: number[] = [];
  for (let i = 0; i < TOTAL_FRAME_COUNT; i += 2) {
    indices.push(i);
  }
  const lastIndex = TOTAL_FRAME_COUNT - 1;
  if (indices[indices.length - 1] !== lastIndex) {
    indices.push(lastIndex);
  }
  return indices;
}
