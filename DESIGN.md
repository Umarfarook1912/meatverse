# Meatverse — static site design document

Phase 1 is a static, animated, responsive marketing site. This document is the build spec. The Next.js app is not part of this step. Supabase, accounts, and ordering wait until the client approves the static site and it is deployed.

Visual source: `ref1.jpeg`. Brand source: `logo1.jpeg` and `logo.jpeg`. Content source: the nine menu posters and nine dish posters in this folder. Structure and motion patterns come from the Malaysian site (`D:\malaysia_site`). Engineering rules come from Gifwoods (`D:\gifwoods\.cursor\rules`).

`ref2.jpeg` and `ref3.jpeg` stay in the folder as client files. They are not the layout, type, or color source. The Malaysian site is forest green and gold serif. Meatverse keeps that site’s section rhythm and motion, and uses the black neon look from ref 1.

---

## 1. Brand

| Item | Value | Source |
|---|---|---|
| Name | MEATVERSE | `logo1.jpeg`, `logo.jpeg` |
| Tagline | Taste Beyond Earth | Circular badge on `logo.jpeg` |
| Claim | 100% Halal | Every menu and dish poster |
| Place line | First Shawaya in Dindigul | `dish8.jpeg`, `dish9.jpeg` |
| Voice | Short, loud, uppercase headlines. Plain sentences under them. | Ref 1 body copy |

Header lockup: `logo1.jpeg` (alien head, orbit ring, MEATVERSE wordmark, black field). It sits on the black nav and blends in.

Badge: `logo.jpeg` (gold-rimmed circle, alien, wordmark, tagline). Footer and favicon source. Phase 1 uses the JPEG. An SVG trace can replace it later without changing layout.

Missing, and left as TODO in the UI until the client sends them:

- Phone
- WhatsApp number
- Street address
- Opening hours
- Map pin
- Social links

Do not invent contact details, combo prices, or copy that is not on the posters or the logo.

---

## 2. Color

Black is the page. White is type. Lime `#8CDE1F` is the alien brand. Red is the ref 1 energy: the accent word in the headline, the active nav underline, the neon ring, and the ORDER NOW pill.

| Token | Hex | Use |
|---|---|---|
| `background` | `#000000` | Page |
| `surface` | `#0C0C0C` | Cards, dropdowns, mobile sheet |
| `surface-raised` | `#141414` | Hovered cards |
| `line` | `#1F1F1F` | Hairlines, dividers |
| `text` | `#FFFFFF` | Headlines, nav, prices |
| `text-muted` | `#A3A3A3` | Body, captions |
| `lime` | `#8CDE1F` | Brand mark, focus ring, small highlights |
| `lime-hover` | `#6BB816` | Lime hover and pressed |
| `neon` | `#FF2B2B` | Accent word, active link, neon stroke |
| `neon-deep` | `#E10600` | Primary button fill |
| `neon-glow` | `#FF2B2B` at low alpha | Hero light bars and ring bloom |

Selection: neon background, black text.

Components use token classes (`bg-background`, `text-neon`, `text-lime`). Hex values live in the theme file only. This is the Gifwoods design-token rule, retargeted to this palette.

Lime and red stay in separate jobs. Lime marks the brand. Red marks action and the ref 1 headline. A button is red. A focus ring is lime.

---

## 3. Type

Ref 1 headlines are ultra-condensed, black weight, italic, uppercase. The free match shipped with `next/font` is **Barlow Condensed**, weight 900, italic.

Nav and body on ref 1 are a plain geometric sans. That face is **Inter**.

Brush and grunge lettering stays inside the customer posters. CSS does not imitate it.

| Role | Family | Weight | Case | Notes |
|---|---|---|---|---|
| Display | Barlow Condensed | 900 italic | Uppercase | Hero and section titles. Tight leading, about `0.9`. One word in `text-neon`, the rest `text-white`, as in THE / ZINGER / BURGER. |
| Eyebrow | Inter | 600 | Uppercase | Wide tracking, about `0.22em`. Small, muted or white. Example: `MEATVERSE`. |
| Nav | Inter | 500 | Sentence case | Active item is neon with a 2px neon underline. |
| Body | Inter | 400 | Sentence case | `text-muted`, relaxed leading, max width about 36rem on hero copy. |
| Price | Barlow Condensed | 700 | — | White numerals, rupee sign. |
| Button | Inter | 700 | Uppercase | Tracking about `0.08em`. |

Sizes, mobile first:

- Hero display: `text-5xl` → `sm:text-6xl` → `lg:text-8xl`
- Section display: `text-4xl` → `lg:text-6xl`
- Body: `text-sm` → `lg:text-base`
- Nav: `text-sm`

If the client later supplies the exact commercial font file used in ref 1, swap the display token only. Layout does not change.

---

## 4. Layout system

Shared chrome on every page:

- Sticky top nav, black, full width, about 72px. Logo left. Links center on desktop. Register as a text link with a user icon. ORDER NOW as a neon pill with a neon outline, top right, matching ref 1.
- Below `lg`, links collapse into a full-height black sheet. ORDER NOW stays visible in the bar.
- Footer: circular badge, tagline, nav repeat, halal line, TODO contact block.

Page width: `max-w-7xl`, padding `px-4 sm:px-6 lg:px-8`.

Hero (home, desktop) matches ref 1:

- Left column: eyebrow, three-line italic display, one short paragraph, red pill with a chevron.
- Right column: product on a black stage, neon ellipse orbiting it, thin red light bars in the background, a dark plinth under the food.
- Mobile: type first, product second. The neon ring stays, smaller.
- Tablet (`md`): same stack as mobile until `lg`, then the split.

Primary button: fully rounded, `bg-neon-deep`, white uppercase label, subtle neon outer glow. Hover lightens toward `neon`.

Secondary button: transparent, 1px neon border, neon text. Used where ref 1 uses an outline pill.

Cards: `bg-surface`, 1px `line` border, radius `rounded-2xl`. Hover lifts 4px and the border shifts to neon at low alpha.

---

## 5. Information architecture

Multi-page App Router. Ref 1’s nav is a set of destinations. Home still stacks animated sections the way the Malaysian site does.

```mermaid
flowchart TD
  visitor[Visitor]
  layout[RootLayout_Nav_Footer]
  home[Home]
  menu[Menu]
  category[Category_page]
  combos[Combos]
  about[About]
  franchise[Franchise]
  contact[Contact]
  data[Static_data_menu.ts]
  posters[public_menu_and_dish_jpegs]
  later[Later_Supabase]

  visitor --> layout
  layout --> home
  layout --> menu
  layout --> combos
  layout --> about
  layout --> franchise
  layout --> contact
  menu --> category
  data --> home
  data --> menu
  data --> category
  data --> combos
  posters --> category
  later -.-> data
```

Nav labels, in order: Home, Menu, Combos, About Us, Franchise, Contact, Register, Order Now.

| Route | Phase 1 behavior |
|---|---|
| `/` | Cinematic home |
| `/menu` | Category index from typed data |
| `/menu/[slug]` | Story poster plus priced sizes |
| `/combos` | Share meals already priced on the posters |
| `/about` | Brand, halal, Dindigul |
| `/franchise` | Static layout. Submit does not save |
| `/contact` | Static layout. Submit does not save |
| Register | Link only, to a note that accounts open after launch |
| Order Now | Link only, to `/contact` |

Checkout, accounts, and a live menu CMS are phase 4. The static data file is the seam they replace.

---

## 6. Pages

### Home `/`

1. **Hero.** Eyebrow `MEATVERSE`. Display `THE` / `ZINGER` / `BURGER` with ZINGER in neon. Body from the spirit of ref 1: signature crispy chicken, crunchy, juicy, bold Meatverse flavour. Button `ORDER NOW` to `/contact`. Product is a crop of the Zinger from `menu4.jpeg` or `dish6.jpeg`, on black, with a CSS neon ring. Posters are designed boards, not transparent cutouts, so the crop sits in a black stage rather than a fake cutout.
2. **Signature strip.** Four short claims taken from the posters: 100% Halal, Bold flavour, Freshly fried, Made to order.
3. **Category grid.** Nine categories. Each card: name, one-line hook, from-price, link to `/menu/[slug]`.
4. **Shawaya line.** “First Shawaya in Dindigul.” Two cards: Shawaya and Infused Shawaya, linking to their category pages. Copy comes from `dish8.jpeg` and `dish9.jpeg`.
5. **Closing CTA.** Repeat ORDER NOW.

### Menu `/menu`

Filter chips: All, Wings, Popcorn, Lollipop, Burgers, Fried chicken, Strips, Shawaya.

Cards are built from typed items so a phone can read the price. Each card shows name, short line, from-price, and a link. A “View board” control opens the full poster in a lightbox. The poster is the artwork. The card is the menu.

### Category `/menu/[slug]`

- Display title in Barlow Condensed italic. One word in neon.
- Story board (`dish*.jpeg`) as the visual, full width on mobile, beside the copy on desktop.
- Priced sizes as rows: name, portion note, price in INR.
- Add-ons on their own row when the poster has one (cheese ₹30, extra kuboos ₹15).
- Halal line.
- Link to the matching poster lightbox.

Slugs:

| Slug | Title |
|---|---|
| `wing-storm` | Wing Storm |
| `pop-blast` | Pop Blast |
| `comet-lollipop` | Comet Lollipop |
| `zinger` | Zinger Burgers |
| `fried-chicken` | Fried Chicken |
| `tendernauts` | Tendernauts |
| `nashville` | Nashville Burgers |
| `shawaya` | Shawaya Chicken |
| `infused-shawaya` | Infused Shawaya |

### Combos `/combos`

Share meals already printed on the posters. No new prices.

| Name | Price | Source item |
|---|---|---|
| Party 12 | ₹259 | Wing Storm |
| Mega Pop | ₹229 | Pop Blast |
| Family Bucket | ₹539 | Fried chicken, 8 pc |
| Tender Crew | ₹379 | Tendernauts, 8 pc |
| Shawaya Full | ₹449 | Shawaya, 3 kuboos |
| Infused Shawaya Full | ₹559 | Infused Shawaya, 3 kuboos |

### About `/about`

Three blocks, copy only from assets already in hand:

- Taste Beyond Earth (logo badge).
- 100% Halal (poster badges).
- First Shawaya in Dindigul: slow roasted, bold flavour, Arabian spices, served with kuboos (`dish8.jpeg`). Infused Shawaya adds the spice injection story from `dish9.jpeg` in one short paragraph, without reproducing the whole poster as body text.

### Franchise `/franchise`

Static page: who it is for, what the brand is (halal, Dindigul shawaya, crispy chicken range), and a form (name, phone, city, message). The button label is `Send enquiry`. Phase 1 shows a clear note that enquiries are not stored yet, and does not fake a success state that implies a server received it. Wire-up is phase 4.

### Contact `/contact`

Address, phone, hours, and map render as labeled placeholders (`TODO`) until the client sends them. Same form rule as franchise. ORDER NOW from the header lands here.

### Register

Header item routes to `/register`, a single static screen: accounts open after launch, link back to the menu. No password fields in phase 1.

---

## 7. Menu inventory

Prices in INR, read from the posters. Story boards carry the description. Menu boards carry the price.

### Wing Storm — `menu1.jpeg`, story `dish3.jpeg`

Chicken wings. Hook: Not just wings. A full crunch experience.

| Item | Price | Note |
|---|---|---|
| Solo Wings 4 | ₹89 | Light snack |
| Winger 6ix | ₹129 | Solo portion |
| Winger 8 | ₹169 | More value |
| Party 12 | ₹259 | Heavy eaters, also a combo |

### Pop Blast — `menu2.jpeg`, story `dish4.jpeg`

Chicken popcorn. Hook: Bite-sized. Big crunch. Bold flavour.

| Item | Price | Note |
|---|---|---|
| Mini Pop | ₹99 | 100g |
| Power Pop | ₹189 | 200g |
| Mega Pop | ₹229 | 250g, also a combo |

### Comet Lollipop — `menu3.jpeg`, story `dish5.jpeg`

Hook: One bite, endless craving.

| Item | Price | Note |
|---|---|---|
| Comet Lollipop 4 | ₹119 | 4 pieces |
| Comet Lollipop 6 | ₹169 | 6 pieces |
| Comet Lollipop 8 | ₹229 | 8 pieces |

### Zinger Burgers — `menu4.jpeg`, layers `dish6.jpeg`

Signature. Hook: The crunch that owns the city. Hero category.

| Item | Price | Note |
|---|---|---|
| Solo Zinger | ₹119 | Most ordered. Crispy chicken and creamy mayo |
| Zinger Core | ₹169 | No bun |
| Double Zinger | ₹189 | Double chicken |
| Make it cheesy | ₹30 | Add-on |

### Fried chicken — `menu5.jpeg`, story `dish1.jpeg`

Hook: Bold crunch. Juicy punch. Bucket line on the poster: Bold is our nature.

| Item | Price | Note |
|---|---|---|
| Solo Bite | ₹69 | 1 pc |
| Twin Strike | ₹139 | 2 pc |
| Trio Crunch | ₹199 | 3 pc, most ordered |
| Fried Feast | ₹339 | 5 pc |
| Family Bucket | ₹539 | 8 pc, also a combo |

### Tendernauts — `menu6.jpeg`, story `dish2.jpeg`

Chicken strips, tenderloin. Hook: Tender inside. Crunch outside.

| Item | Price | Note |
|---|---|---|
| Tender Trio | ₹159 | 3 pc |
| Tender Feast | ₹259 | 5 pc |
| Tender Crew | ₹379 | 8 pc, also a combo |

### Nashville Burgers — `menu7.jpeg`, build `dish7.jpeg`

Hook: Bold. Spicy. Nashville.

| Item | Price | Note |
|---|---|---|
| Nashville Solo | ₹149 | |
| Nashville Core | ₹199 | No bun |
| Nashville Double | ₹219 | |

### Shawaya Chicken — `menu9.jpeg`, story `dish8.jpeg`

Hook: Slow roasted. Bold flavour. First Shawaya in Dindigul.

| Item | Price | Note |
|---|---|---|
| Quarter | ₹139 | 1 kuboos |
| Half | ₹239 | 2 kuboos |
| Full | ₹449 | 3 kuboos, also a combo |
| Extra kuboos | ₹15 | Each |

### Infused Shawaya — `menu8.jpeg`, story `dish9.jpeg`

Hook: Slow roasted. Spice infused. Juicy inside.

| Item | Price | Note |
|---|---|---|
| Quarter | ₹169 | 1 kuboos |
| Half | ₹299 | 2 kuboos |
| Full | ₹559 | 3 kuboos, also a combo |
| Extra kuboos | ₹15 | Each |

`menu8.jpeg` is Infused Shawaya (higher prices). `menu9.jpeg` is Shawaya Chicken (lower prices). Keep that pairing. The filenames are easy to swap by mistake.

---

## 8. Assets

Phase 1 copies the JPEGs into the app `public/` tree when the app is created. Filenames in constants, never scattered as string literals in components.

```
public/
  brand/logo-wordmark.jpeg    ← logo1.jpeg
  brand/logo-badge.jpeg       ← logo.jpeg
  menu/wing-storm.jpeg        ← menu1.jpeg
  menu/pop-blast.jpeg         ← menu2.jpeg
  menu/comet-lollipop.jpeg    ← menu3.jpeg
  menu/zinger.jpeg            ← menu4.jpeg
  menu/fried-chicken.jpeg     ← menu5.jpeg
  menu/tendernauts.jpeg       ← menu6.jpeg
  menu/nashville.jpeg         ← menu7.jpeg
  menu/infused-shawaya.jpeg   ← menu8.jpeg
  menu/shawaya.jpeg           ← menu9.jpeg
  dishes/fried-chicken.jpeg   ← dish1.jpeg
  dishes/tendernauts.jpeg     ← dish2.jpeg
  dishes/wing-storm.jpeg      ← dish3.jpeg
  dishes/pop-blast.jpeg       ← dish4.jpeg
  dishes/comet-lollipop.jpeg  ← dish5.jpeg
  dishes/zinger.jpeg          ← dish6.jpeg
  dishes/nashville.jpeg       ← dish7.jpeg
  dishes/shawaya.jpeg         ← dish8.jpeg
  dishes/infused-shawaya.jpeg ← dish9.jpeg
  ref/ref1.jpeg               ← layout reference, not shown on the site
```

Originals stay in `D:\meatverse\` as the client drop. The app reads only `public/`.

Hero crop: the stacked Zinger on the right of `menu4.jpeg`, or the assembled burger on `dish6.jpeg`. Prefer the assembled burger if the crop can sit cleanly on black. Document the chosen file in `src/constants/assets.ts` when the app is built.

Every content image has alt text: dish name plus “Meatverse”, for example `Solo Zinger burger, Meatverse`.

---

## 9. Motion

Same approach as `D:\malaysia_site\src\components\Hero.tsx` and `src\components\motion\`: Framer Motion variants, `useReducedMotion` short-circuits them.

| Moment | Behavior |
|---|---|
| Hero headline | Each line rises from a clipped mask, staggered, ease-out, about 0.8s. |
| Hero copy and button | Fade and rise after the headline. |
| Hero product | Slow float, about 6s, small Y travel. |
| Neon ring | SVG ellipse, slow rotation, about 18s, linear. Stroke `neon`, soft glow. |
| Light bars | Opacity pulse, low amplitude. |
| Sections | Reveal once, on enter, rise 24px and fade. |
| Cards | Hover lift 4px, border toward neon. |
| Mobile sheet | Slide from the right, about 0.25s. |
| Lightbox | Fade the scrim, scale the poster from 0.96. |

`useReducedMotion`: no travel, no rotation, content visible immediately.

Skip large CSS blurs. The Malaysian hero already avoids them for performance. Glow is a radial gradient or a low-opacity box-shadow, not `backdrop-filter`.

---

## 10. Responsive

Tailwind defaults, mobile first.

| Width | Behavior |
|---|---|
| Default to `md` | Stacked hero. Hamburger. Menu cards one column. Category story above the price list. |
| `md` | Menu cards two columns. Signature strip in a 2×2. |
| `lg` and up | Ref 1 split hero. Inline nav. Category page is story left, prices right, or the reverse on Zinger so the food leads. Combos in three columns. |

Touch targets at least 44px. The ORDER NOW pill stays in the top bar at every width. Focus states use the lime ring. Reduced-motion and keyboard use are part of the build, matching the Gifwoods global standards.

---

## 11. Stack for the later build

Documented here. Not installed by this document.

Aligned with Gifwoods (`D:\gifwoods\package.json`: Next 16, Tailwind 4) and with the motion library already used on the Malaysian site.

- Next.js App Router, React 19
- Tailwind CSS v4, tokens in the theme
- `next/font` for Barlow Condensed and Inter
- Framer Motion
- `lucide-react` for the user icon, chevron, and sheet close
- `output: 'export'` so the approved site can be hosted as static files before any backend
- Fast Refresh is `next dev`. No extra refresh package

Left out of phase 1 on purpose: Supabase, NextAuth, TanStack Query, shadcn admin, payment, email. Gifwoods has those for a shop. Meatverse does not need them to ship the static site.

Suggested app shape when the build starts:

```
src/
  app/
    layout.tsx
    page.tsx
    menu/page.tsx
    menu/[slug]/page.tsx
    combos/page.tsx
    about/page.tsx
    franchise/page.tsx
    contact/page.tsx
    register/page.tsx
  components/
    layout/        Header, Footer, MobileNav
    home/          Hero, SignatureStrip, CategoryGrid
    menu/          MenuCard, PriceList, PosterLightbox
    motion/        variants.ts
  data/menu.ts
  types/menu.ts
  constants/
    routes.ts
    assets.ts
    site.ts        name, tagline, TODO contact
  lib/utils/cn.ts
```

One component per file. Files stay under 200 lines. Types live in `src/types`. Routes, copy, and asset paths live in `src/constants`. Server Components by default. `'use client'` only on the header sheet, hero motion, lightbox, and form shells.

Each page exports metadata: title `Page · Meatverse`, description from the tagline.

Data shape the CMS will later replace:

```ts
type MenuItem = {
  id: string;
  name: string;
  priceInr: number;
  note: string;
  badge?: 'bestseller' | 'best-value' | 'most-ordered' | 'family';
};

type MenuCategory = {
  slug: string;
  name: string;
  hook: string;
  menuImage: string;
  dishImage: string;
  items: MenuItem[];
  addons?: MenuItem[];
};
```

---

## 12. Cursor rules to add when the app starts

Copy the Gifwoods rule set and retarget it. Do not copy the gold palette, shop routes, or admin groups.

| Gifwoods rule | Meatverse change |
|---|---|
| `D:\gifwoods\.cursor\rules\global-standards.mdc` | Keep: DRY, files under 200 lines, no magic values, mobile-first, Tailwind only, semantic HTML. |
| `D:\gifwoods\.cursor\rules\design-tokens.mdc` | Replace gold and brown with the tokens in section 2. |
| `D:\gifwoods\.cursor\rules\nextjs-patterns.mdc` | Server Components, metadata, `loading.tsx`. Drop `(auth)` and `(admin)` until phase 4. |
| `D:\gifwoods\.cursor\rules\component-structure.mdc` | Layout, home, and menu folders from section 11. Named exports. |
| `D:\gifwoods\.cursor\rules\typescript-types.mdc` | Types in `src/types`. No `any`. |

---

## 13. Phases

```mermaid
flowchart LR
  phase1[Phase1_ThisDocument]
  phase2[Phase2_StaticSite]
  phase3[Phase3_DeployExport]
  phase4a[Phase4_Leads]
  phase4b[Phase4_MenuCMS]
  phase4c[Phase4_AccountsAndOrders]

  phase1 --> phase2
  phase2 --> phase3
  phase3 --> phase4a
  phase4a --> phase4b
  phase4b --> phase4c
```

1. **This document.** Spec only.
2. **Static animated site.** Next.js, Tailwind, the pages in section 6, data from section 7, motion from section 9. Client reviews it locally.
3. **Deploy** the static export after the client approves. Still no database.
4. **Supabase, one feature at a time,** after deploy:
   - Franchise and contact leads (forms start saving).
   - Menu CMS (replaces `src/data/menu.ts`; the `MenuCategory` shape stays).
   - Register and orders (Register and Order Now become real). Payment is its own decision and is not specified here.

Phase 2 starts only when this document is accepted and a build is requested. Phase 4 starts only after the static site is deployed and the client asks for that feature.
