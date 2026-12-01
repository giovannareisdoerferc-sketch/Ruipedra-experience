/**
 * Replaceable media slots.
 *
 * HERO VIDEO — to use authorised RUIPEDRA footage, place an H.264 MP4
 * (1920×1080, ≤ 8 MB, no audio) at public/videos/hero.mp4 and set
 * `video: "/videos/hero.mp4"`. The poster is shown while it loads and
 * whenever the video is not set.
 */
export const heroMedia: { video: string | null; poster: string } = {
  video: null,
  poster: "/images/hero/hero-facade.webp",
};

/** Section imagery (all company photographs from ruipedra.pt — see ASSETS.md). */
export const sectionMedia = {
  facility: "/images/production/ruipedra-facility.webp",
  architecture: "/images/architecture/architecture-01.webp",
  workedSurface: "/images/production/worked-surface-01.webp",
  workedSurface2: "/images/production/worked-surface-02.webp",
};
