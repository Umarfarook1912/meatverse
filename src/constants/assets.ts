export const ASSETS = {
  brand: {
    mark: '/brand/logo-mark.webp',
    /** Transparent alien-and-ring mark for the browser tab and home screen icon. */
    icon: '/brand/favicon.png',
    markSpin: '/brand/logo-mark-spin.webp',
  },
  menu: {
    wingStorm: '/menu-boards/wing-storm.jpeg',
    popBlast: '/menu-boards/pop-blast.jpeg',
    cometLollipop: '/menu-boards/comet-lollipop.jpeg',
    zinger: '/menu-boards/zinger.jpeg',
    friedChicken: '/menu-boards/fried-chicken.jpeg',
    tendernauts: '/menu-boards/tendernauts.jpeg',
    nashville: '/menu-boards/nashville.jpeg',
    shawaya: '/menu-boards/shawaya.jpeg',
    infusedShawaya: '/menu-boards/infused-shawaya.jpeg',
  },
  dishes: {
    wingStorm: '/dishes/wing-storm.jpeg',
    popBlast: '/dishes/pop-blast.jpeg',
    cometLollipop: '/dishes/comet-lollipop.jpeg',
    zinger: '/dishes/zinger.jpeg',
    friedChicken: '/dishes/fried-chicken.jpeg',
    tendernauts: '/dishes/tendernauts.jpeg',
    nashville: '/dishes/nashville.jpeg',
    shawaya: '/dishes/shawaya.jpeg',
    infusedShawaya: '/dishes/infused-shawaya.jpeg',
  },
  /** AI food photos on black and red neon. The posters above stay for the lightboxes. */
  photos: {
    wingStorm: '/generated/menu/wing-storm.webp',
    popBlast: '/generated/menu/pop-blast.webp',
    cometLollipop: '/generated/menu/comet-lollipop.webp',
    zinger: '/generated/menu/zinger.webp',
    friedChicken: '/generated/menu/fried-chicken.webp',
    tendernauts: '/generated/menu/tendernauts.webp',
    nashville: '/generated/menu/nashville.webp',
    shawaya: '/generated/menu/shawaya.webp',
    infusedShawaya: '/generated/menu/infused-shawaya.webp',
  },
  hero: {
    scene: '/generated/hero-scene.webp',
    burger: '/generated/hero-burger.webp',
  },
  clips: {
    fries: { video: '/generated/clips/fries.mp4', poster: '/generated/clips/fries.webp' },
    wings: { video: '/generated/clips/wings.mp4', poster: '/generated/clips/wings.webp' },
    zinger: { video: '/generated/clips/zinger.mp4', poster: '/generated/clips/zinger.webp' },
    popBlast: { video: '/generated/clips/pop-blast.mp4', poster: '/generated/clips/pop-blast.webp' },
    shawaya: { video: '/generated/clips/shawaya.mp4', poster: '/generated/clips/shawaya.webp' },
  },
} as const;
