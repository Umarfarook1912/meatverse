import { mediaUrl } from '@/lib/media/url';

export const ABOUT_HIGHLIGHTS = [
  {
    id: 'shawaya',
    title: 'Authentic Dindigul Shawaya',
    body: 'Legendary taste with true local roots.',
  },
  {
    id: 'infused',
    title: 'Infused Innovation',
    body: 'Cheese-filled Shawaya that melts in every bite.',
  },
  {
    id: 'beverages',
    title: 'Cosmic Beverages',
    body: 'Boba Blasts with flavors from another galaxy.',
  },
  {
    id: 'chicken',
    title: 'Crispy Fried Chicken',
    body: 'Bold crunch, crafted with passion.',
  },
  {
    id: 'desserts',
    title: 'Heavenly Desserts',
    body: 'Sweet finishes for every cosmic journey.',
  },
] as const;

export type AboutHighlightId = (typeof ABOUT_HIGHLIGHTS)[number]['id'];

export const ABOUT_STORY_ASSETS = {
  alien: mediaUrl('/about-story/alien.webp'),
} as const;

/** Story beats for the About page. Narration and bubbles are story lines only, never business claims. */
export const ABOUT_STORY = [
  {
    id: 'hungry',
    number: '01',
    title: 'Empty stomach',
    panel: mediaUrl('/about-story/panel-1-hungry.webp'),
    alt: 'Anime panel: the green Meatverse alien sits hungry in its spaceship, holding its empty stomach',
    bubble: 'So hungry\u2026',
    bubbleKind: 'thought',
    narration: 'Far beyond Earth, one little alien drifted through space with an empty stomach. Out there, everything tasted bland.',
  },
  {
    id: 'smell',
    number: '02',
    title: 'A smell from Earth',
    panel: mediaUrl('/about-story/panel-2-smell.webp'),
    alt: 'Anime panel: a red, smoky aroma rises from a temple town on Earth and reaches the alien in its saucer',
    bubble: 'Sniff sniff\u2026 what is that smell?!',
    bubbleKind: 'speech',
    narration: 'Then a smoky, spicy signal rose from a town on Earth \u2014 Dindigul \u2014 and pulled the alien in.',
  },
  {
    id: 'landing',
    number: '03',
    title: 'Landing at Meatverse',
    panel: mediaUrl('/about-story/panel-3-landing.webp'),
    alt: 'Anime panel: the alien steps out of its saucer in front of the glowing red neon Meatverse restaurant at night',
    bubble: 'Meatverse\u2026!',
    bubbleKind: 'speech',
    narration: 'Following the smell all the way down, the ship touched down at a glowing neon door.',
  },
  {
    id: 'bite',
    number: '04',
    title: 'The first hot bite',
    panel: mediaUrl('/about-story/panel-4-bite.webp'),
    alt: 'Anime panel: the alien takes a huge first bite of hot roasted Shawaya with kuboos, steam and sparks flying',
    bubble: 'HOT! HOT! \u2026SO GOOD!',
    bubbleKind: 'shout',
    narration: 'One bite of hot Shawaya. Steam. Sparks. Stars in its eyes.',
  },
  {
    id: 'joy',
    number: '05',
    title: 'Pure joy',
    panel: mediaUrl('/about-story/panel-5-feast.webp'),
    alt: 'Anime panel: the overjoyed alien with fried chicken, wings, a burger, Shawaya, boba and dessert',
    bubble: 'One more bite\u2026 okay, one more!',
    bubbleKind: 'speech',
    narration: 'Then came the feast.',
  },
  {
    id: 'beyond',
    number: '06',
    title: 'Beyond Earth',
    panel: mediaUrl('/about-story/panel-6-beyond.webp'),
    alt: 'Anime panel: the happy alien waves from its saucer as it flies back into space above Earth',
    bubble: 'I\u2019ll be back for more!',
    bubbleKind: 'speech',
    narration: 'Full and happy, the alien flew home with the taste of Dindigul still glowing inside.',
  },
] as const;

export type AboutStoryBeat = (typeof ABOUT_STORY)[number];
export type BubbleKind = AboutStoryBeat['bubbleKind'];
