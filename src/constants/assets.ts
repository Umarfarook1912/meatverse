export const ASSETS = {
  brand: {
    wordmark: '/brand/logo-wordmark.jpeg',
    badge: '/brand/logo-badge.jpeg',
  },
  menu: {
    wingStorm: '/menu/wing-storm.jpeg',
    popBlast: '/menu/pop-blast.jpeg',
    cometLollipop: '/menu/comet-lollipop.jpeg',
    zinger: '/menu/zinger.jpeg',
    friedChicken: '/menu/fried-chicken.jpeg',
    tendernauts: '/menu/tendernauts.jpeg',
    nashville: '/menu/nashville.jpeg',
    shawaya: '/menu/shawaya.jpeg',
    infusedShawaya: '/menu/infused-shawaya.jpeg',
  },
  generated: {
    heroBurger: '/generated/hero-burger.jpg',
    crunchyChicken: '/generated/crunchy-chicken.jpg',
    wings: '/generated/crunchy-wings.jpg',
    fries: '/generated/fries.jpg',
    friesVideo: '/generated/fries.mp4',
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
} as const;

/** Isolated Zinger on black, generated to match ref 1. The menu boards stay on the menu pages. */
export const HERO_IMAGE = ASSETS.generated.heroBurger;
