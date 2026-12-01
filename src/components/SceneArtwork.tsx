interface SceneArtworkProps {
  sceneKey: string;
  className?: string;
}

const SCENE_IMAGE_MAP: Record<string, { src: string; alt: string }> = {
  'cat-1': {
    src: './images/scenes/cat-1.jpg',
    alt: 'Chibi orange kitten daydreaming of a pastel blue fish',
  },
  'cat-2': {
    src: './images/scenes/cat-2.jpg',
    alt: 'Chibi orange kitten peeking under a pastel wooden table',
  },
  'cat-3': {
    src: './images/scenes/cat-3.jpg',
    alt: 'Chibi girl holding out a pastel blue bowl with a steaming cooked fish',
  },
  'cat-4': {
    src: './images/scenes/cat-4.jpg',
    alt: 'Happy chibi orange kitten smiling beside its fish bowl',
  },
  'rain-1': {
    src: './images/scenes/rain-1.jpg',
    alt: 'Chibi girl catching gentle pastel blue raindrops',
  },
  'rain-2': {
    src: './images/scenes/rain-2.jpg',
    alt: 'Surprised chibi girl opening her backpack after forgetting her umbrella',
  },
  'rain-3': {
    src: './images/scenes/rain-3.jpg',
    alt: 'Two chibi friends sharing a big pale-yellow umbrella in the rain',
  },
  'rain-4': {
    src: './images/scenes/rain-4.jpg',
    alt: 'Two happy chibi friends arriving safely at a glowing front porch under a bright yellow umbrella',
  },
  'cafe-1': {
    src: './images/scenes/cafe-1.jpg',
    alt: 'Chibi boy surprised by an unexpectedly sweet iced caramel coffee',
  },
  'cafe-2': {
    src: './images/scenes/cafe-2.jpg',
    alt: 'Chibi girl puzzled by a bitter hot coffee cup',
  },
  'cafe-3': {
    src: './images/scenes/cafe-3.jpg',
    alt: 'Two chibi characters laughing while swapping their coffee cups',
  },
  'cafe-4': {
    src: './images/scenes/cafe-4.jpg',
    alt: 'Two joyful chibi friends clinking iced coffee and hot latte cups across a sunlit wooden cafe table',
  },
  'tale-horse': {
    src: './images/scenes/tale-horse.jpg',
    alt: 'Gentle chibi grandfather standing peacefully beside a fluffy chibi horse',
  },
  'tale-noodles': {
    src: './images/scenes/tale-noodles.jpg',
    alt: 'Chibi girl holding a steaming bowl of tomato-and-egg noodles under a warm lantern',
  },
  'tale-tea': {
    src: './images/scenes/tale-tea.jpg',
    alt: 'Chibi girl holding a warm pastel ceramic teacup surrounded by mint leaves',
  },
};

export function SceneArtwork({ sceneKey, className = 'w-full aspect-square' }: SceneArtworkProps) {
  const asset = SCENE_IMAGE_MAP[sceneKey] ?? SCENE_IMAGE_MAP['tale-tea'];

  return (
    <div className={`bg-[#FCF8F0] overflow-hidden flex items-center justify-center ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        loading="lazy"
        decoding="async"
        className="w-full h-full object-cover"
      />
    </div>
  );
}
