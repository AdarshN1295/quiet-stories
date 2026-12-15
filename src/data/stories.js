import rawStories from './stories.json'

// Picks up any image dropped into src/assets/Stories/<story-no>/ — no code
// changes needed to add covers or chapter art for a story.
// Expected file names inside each story's folder:
//   hp-cover.*  -> homeImage (shown on the homepage / story cards)
//   st-cover.*  -> storyImage (story page banner background)
//   cp1.* .. cpN.* -> chapter[N - 1].image
const storyImageModules = import.meta.glob("/src/assets/Stories/*/*.{png,jpg,jpeg,webp}", {
  eager: true,
  query: "?url",
  import: "default",
});

export const storyAssets = Object.entries(storyImageModules).reduce((map, [path, url]) => {
  const match = path.match(/\/Stories\/([^/]+)\/([^/.]+)\.[^./]+$/);
  if (!match) return map;
  const [, no, name] = match;
  map[no] = map[no] || {};
  map[no][name] = url;
  return map;
}, {});

function withStoryImages(story) {
  const assets = storyAssets[story.no] || {};
  return {
    ...story,
    homeImage: story.cardImage || assets["hp-cover"] || story.image,
    storyImage: story.bannerImage || assets["st-cover"] || story.image,
    chapters: story.chapters.map((chapter, index) => ({
      ...chapter,
      image: chapter.imageOverride || assets[`cp${index + 1}`] || chapter.image,
    })),
  };
}

export const stories = rawStories.filter((story) => !story.hidden).map(withStoryImages);

export function getStoryByNo(no) {
  return stories.find((story) => story.no === no);
}

export function getAdjacentStories(no) {
  const index = stories.findIndex((story) => story.no === no);
  const prev = stories[(index - 1 + stories.length) % stories.length];
  const next = stories[(index + 1) % stories.length];
  return { prev, next };
}
