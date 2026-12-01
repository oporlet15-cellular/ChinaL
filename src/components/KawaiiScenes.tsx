import { StorybookScene } from './StorybookScenes';

export type KawaiiSceneKey =
  | 'dad'
  | 'person'
  | 'patient'
  | 'doctor'
  | 'student'
  | 'food'
  | 'color'
  | 'seal'
  | 'subway'
  | 'museum'
  | 'money'
  | 'clock'
  | 'calendar'
  | 'question'
  | 'idea'
  | 'direction'
  | 'map'
  | 'house'
  | 'school'
  | 'hospital'
  | 'book'
  | 'write'
  | 'laptop'
  | 'phone'
  | 'sun'
  | 'moon'
  | 'fruit'
  | 'clothes'
  | 'music'
  | 'vehicle'
  | 'plane'
  | 'emotion'
  | 'nature'
  | 'numbers'
  | 'sport'
  | 'scale'
  | 'speech'
  | 'action';

export const CONCEPT_IMAGE_MAP: Partial<Record<KawaiiSceneKey, { src: string; alt: string }>> = {
  book: { src: './images/concepts/book.jpg', alt: 'Chibi child happily reading an open storybook by a sunlit window' },
  calendar: { src: './images/concepts/calendar.jpg', alt: 'Chibi child hanging an illustrated wall calendar with a marked date' },
  clock: { src: './images/concepts/clock.jpg', alt: 'Chibi child pointing at a round wooden wall clock in a sunlit room' },
  clothes: { src: './images/concepts/clothes.jpg', alt: 'Joyful chibi character holding a knit sweater beside a sunny boutique clothing rack' },
  color: { src: './images/concepts/color.jpg', alt: 'Joyful chibi child painting a colorful picture on a wooden easel with palette and brushes' },
  dad: { src: './images/concepts/dad.jpg', alt: 'Warm smiling father with glasses holding fresh groceries in a sunlit home hallway' },
  direction: { src: './images/concepts/direction.jpg', alt: 'Curious chibi traveler looking up at a wooden directional signpost at a sunny crossroads' },
  doctor: { src: './images/concepts/doctor.jpg', alt: 'Friendly smiling doctor with stethoscope and clipboard in a sunny clinic office' },
  emotion: { src: './images/concepts/emotion.jpg', alt: 'Overjoyed chibi child hugging a gift box surrounded by warm hearts' },
  food: { src: './images/concepts/food.jpg', alt: 'Joyful chibi child eating steaming dumplings and rice with chopsticks at a sunlit table' },
  fruit: { src: './images/concepts/fruit.jpg', alt: 'Delighted chibi child beside a woven basket overflowing with apples, bananas, grapes, and watermelon' },
  hospital: { src: './images/concepts/hospital.jpg', alt: 'Welcoming sunlit clinic building with red medical cross emblem and parked ambulance' },
  house: { src: './images/concepts/house.jpg', alt: 'Cozy sunlit two-story storybook family house with brick chimney, picket fence, and flower garden' },
  idea: { src: './images/concepts/idea.jpg', alt: 'Excited chibi child at a sunny desk pointing upward beneath a glowing golden lightbulb' },
  laptop: { src: './images/concepts/laptop.jpg', alt: 'Cheerful office worker typing on a laptop at a sunny desk' },
  map: { src: './images/concepts/map.jpg', alt: 'Excited chibi explorer on a park bench opening a colorful folded travel map with pins' },
  money: { src: './images/concepts/money.jpg', alt: 'Smiling chibi character holding a wallet with coins and bills at a sunlit shop counter' },
  moon: { src: './images/concepts/moon.jpg', alt: 'Peaceful chibi child in pajamas by a bedroom window gazing at a glowing crescent moon and starry sky' },
  museum: { src: './images/concepts/museum.jpg', alt: 'Amazed chibi visitor admiring blue-and-white porcelain vases and framed art in a sunlit museum gallery' },
  music: { src: './images/concepts/music.jpg', alt: 'Joyful chibi child wearing headphones playing acoustic guitar with floating musical notes' },
  nature: { src: './images/concepts/nature.jpg', alt: 'Cheerful chibi hiker on a wildflower hillside overlooking a winding blue river, pine trees, and mountains' },
  numbers: { src: './images/concepts/numbers.jpg', alt: 'Happy chibi child stacking colorful wooden counting blocks beside a bright abacus' },
  patient: { src: './images/concepts/patient.jpg', alt: 'Chibi child resting under a cozy quilt with a forehead patch and thermometer on nightstand' },
  person: { src: './images/concepts/person.jpg', alt: 'Friendly chibi character waving warmly on a sunny flower-lined neighborhood sidewalk' },
  phone: { src: './images/concepts/phone.jpg', alt: 'Smiling chibi character on a cozy sofa holding a smartphone with floating chat bubbles' },
  plane: { src: './images/concepts/plane.jpg', alt: 'Delighted chibi traveler with a suitcase waving at an airport window as an airplane takes off' },
  question: { src: './images/concepts/question.jpg', alt: 'Curious chibi child tilting their head under a floating yellow question mark in a sunlit library' },
  scale: { src: './images/concepts/scale.jpg', alt: 'Smiling chibi shopkeeper weighing two colorful gift parcels on a brass two-pan balance scale' },
  school: { src: './images/concepts/school.jpg', alt: 'Charming sunny school building with red roof, leafy courtyard, and students arriving' },
  speech: { src: './images/concepts/speech.jpg', alt: 'Two cheerful chibi friends chatting at a sunlit cafe table with speech bubbles' },
  sport: { src: './images/concepts/sport.jpg', alt: 'Energetic chibi runner in bright sneakers jogging joyfully along a sunny green park track' },
  student: { src: './images/concepts/student.jpg', alt: 'Cheerful chibi student with a backpack holding textbooks in a sunlit school hallway' },
  subway: { src: './images/concepts/subway.jpg', alt: 'Happy chibi commuter waiting safely on a bright subway platform as a metro train pulls in' },
  sun: { src: './images/concepts/sun.jpg', alt: 'Beaming chibi child stretching arms happily in a daisy meadow under warm golden sunbeams' },
  vehicle: { src: './images/concepts/vehicle.jpg', alt: 'Smiling chibi driver peeking from a bright yellow car cruising down a sunny tree-lined street' },
  write: { src: './images/concepts/write.jpg', alt: 'Focused chibi child writing neatly in a notebook with a pencil at a sunlit desk' },
};

export function hasConceptRasterArt(scene: KawaiiSceneKey): boolean {
  return Boolean(CONCEPT_IMAGE_MAP[scene]);
}

interface KawaiiSceneProps {
  scene: KawaiiSceneKey;
  accent: string;
}

/**
 * Renders full-scene 2D chibi storybook artwork (`public/images/concepts/*.jpg`)
 * when available, detailed sunlit storybook SVG scenes for remaining concrete
 * concepts, and a clean calligraphy seal for abstract/grammar words.
 */
export function KawaiiScene({ scene, accent }: KawaiiSceneProps) {
  const raster = CONCEPT_IMAGE_MAP[scene];
  if (raster) {
    return (
      <img
        src={raster.src}
        alt={raster.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    );
  }

  if (scene === 'seal' || scene === 'action') {
    const stroke = '#5A3927';
    return (
      <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
        <rect width="180" height="180" fill="#FDF7EB" />
        <ellipse cx="90" cy="146" rx="44" ry="8" fill="#E6DAC6" />
        <rect x="44" y="42" width="92" height="92" rx="22" fill="#FFFDF8" stroke={stroke} strokeWidth="3.2" />
        <rect x="54" y="52" width="72" height="72" rx="14" fill="none" stroke={accent} strokeWidth="2.4" strokeDasharray="6 5" />
        <circle cx="90" cy="88" r="20" fill={accent} opacity="0.2" />
        <path d="M90 66 L95 82 L111 87 L95 92 L90 108 L85 92 L69 87 L85 82 Z" fill={accent} stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="48" cy="40" r="4" fill="#FACC15" />
        <circle cx="136" cy="42" r="3.5" fill={accent} opacity="0.7" />
      </svg>
    );
  }

  return <StorybookScene scene={scene} />;
}
