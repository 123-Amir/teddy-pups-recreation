# Reference audit — https://puppy.instabizweb.com/

Audited 2026-11-24. Method: the live pages were fetched over HTTP (homepage HTML +
its two compiled stylesheets + every route listed below). No browser, no screenshots,
no pixel rendering: positions/sizes come from the site's own CSS variables and markup,
not from screenshots. No user screenshots of the reference were found in the project
folder — none were uploaded with this request.

## Certainty legend
- [OBSERVED] — read directly from the fetched HTML/CSS.
- [ASSUMED] — reasonable inference (e.g. exact pixel spacing, hover motion).

## Brand
- Name "TeddyPups", wordmark set in a rounded "plush" display font; teddy-bear paw
  logo (`/brand/logo.png`). [OBSERVED]
- Handwritten scrawl font used for side-notes ("every puppy is family",
  "from Teddy's sketchbook", "puppy passport", "welcome home", "hello, it's me"). [OBSERVED]

## Fonts (from the site's CSS variables) [OBSERVED]
- `--font-display`: **Fraunces** (serif) — big headings.
- `--font-sans`: **Figtree** — body.
- `--font-hand`: **Shantell** (hand-written) — scrawl notes, "plush" wordmark/headings.
- Weights 400/500/600/700. Radii tokens: 0.75 / 1 / 1.5rem. Gutter: `clamp(1rem, 4vw, 3.5rem)`.

## Colours (exact values from `:root`) [OBSERVED]
| token | value | use |
|---|---|---|
| cocoa | `#2a170e` | darkest brown, headings/footer night sky |
| cocoa-soft | `#5a3a28` | soft brown |
| toffee | `#c2622b` | primary accent (buttons, links) |
| toffee-ink / toffee-deep | `#8e3f15` / `#a24a1a` | pressed/hover |
| honey | `#f2be6b`, honey-soft `#fbe3b4` | warm highlight, stars, twinkle |
| blush | `#f9cdbf` | soft pink |
| sky | `#bfddf5`, sky-deep `#2f6e9e` | cool accent |
| milk | `#fffdf8` | page background / text on dark |

The homepage is built as alternating "scenes": light cream scenes
(e.g. hero `--sky-top:#fffdf8;--sky-bottom:#fff1d8`) and dark brown night scenes
(FAQ `#2f1a10 → #24130b`, CTA likewise) with twinkling star SVGs. [OBSERVED]

## Routes [OBSERVED — all links + mobile menu + footer extracted from HTML]
| route | nav label |
|---|---|
| `/` | Home |
| `/puppies` | Puppies |
| `/happy-families` | Happy families |
| `/how-it-works` | How it works |
| `/faq` | FAQ |
| `/contact` | Visit & contact |
| `/gone-home` | footer only ("Gone home") |
| `/puppies/{slug}` | detail pages, 15 available + 27 gone-home |

There is **no** login, cart, checkout, admin or payments anywhere in the markup. [OBSERVED]

## Global chrome [OBSERVED]
- Fixed header: logo + "TeddyPups" wordmark left; desktop nav with paw-print hover
  icons (Home, Puppies, Happy families, How it works, FAQ, Visit & contact);
  "WhatsApp us" pill button right. Decorative scalloped "hem" under the header.
- Mobile: hamburger opens a full-screen `<dialog>` menu with oversized plush links,
  "where to, friend?" scrawl + Close button, WhatsApp button and phone number.
- Sticky bottom action bar (mobile, `--bar-h: 4rem + safe-area`): "WhatsApp us"
  (wa.me link) and "Call" (`tel:+971541676733`). [OBSERVED]
- Footer: dark brown, moon + twinkles + basket illustration; "Home, at last." plush
  heading; brand blurb; "Explore" link column (Available puppies, Gone home,
  Happy families, How it works, Delivery & collection, FAQ, Visit & contact);
  "Say hello" column (WhatsApp number, email, "Downtown Dubai, United Arab Emirates");
  Instagram/TikTok/Facebook pill links; "© 2026 TeddyPups U.A.E."; "every puppy is family".
  Note: the deployed reference has placeholder WhatsApp/phone values in the footer
  (`+971 50 000 0000`, instabizweb email); we use the real phone from the checklist
  everywhere else and keep the footer structure.

## Homepage section order [OBSERVED]
1. **Hero** — scrawl note "every puppy is family"; Fraunces/plush title "Premium
   teacup / puppies in Dubai" (two lines); lede; buttons "View available puppies"
   (→ /puppies) and "Enquire on WhatsApp" (wa.me); right side: a "lineup" of 6 photo
   circles (Max, Korean Teacup Maltipoo, Korean Teacup Poodle, Maltipoo & Cavapoo,
   Toy Poodle, Maltipoo) at varying sizes/tilts, sun + decorative scene background.
   The reference also plays an intro animation (a running plush puppy behind a
   curtain) — decorative; simplified here.
2. **Meet the pups** — "from Teddy's sketchbook" scrawl eyebrow, heading, sub,
   "See all available puppies" link; horizontal card list (numbered) of the 15
   available puppies; name, "breed, sex, age, with video" meta, photo, "Available"
   badge; final "Meet them all" card → /puppies.
3. **Two ways to meet your puppy** — two feature blocks: "Puppies in Dubai"
   ("In our showroom", showroom photo, "Meet local puppies" → /puppies?origin=local)
   and "Imported for you" ("Korea to Dubai", "See imported puppies" → /puppies?origin=imported).
4. **Your puppy journey** — eyebrow "puppy passport"; 3 numbered steps (Choose your
   breed / Get photos & details / Secure & safe delivery) with supporting photos,
   a WhatsApp-chat illustration ("TeddyPups U.A.E. online", breed quick-links
   Maltipoo/Pomeranian/Poodle/Cavapoo/Shih Tzu → /puppies?breed=…), and
   "Say hello on WhatsApp" button; "How it works" button.
5. **Why families trust TeddyPups** — eyebrow "puppy passport"; 4 items
   (Vet-checked & healthy / Korea to Dubai, safely / Support 24/7 / Trusted by
   families worldwide).
6. **Happy families & puppies** — intro paragraph, large testimonial
   (Sarah M., Dubai, UAE) + wall of polaroid photos with captions
   ("Lulu 🧸 with her new mummy ❤️", "Adorable Maltipoo baby 🧸❤️", "My new teddy
   puppy 🥰🧸", "Our new puppies 🧸🥰🤗", "New puppy 🧸😍", "Gang of 3 😍🧸",
   "So happy 😍😍", "New pup 🤗💫"); "See every happy family" → /happy-families.
7. **Questions, answered** — dark night scene; "Read all questions" → /faq; three
   Q/A pairs (star bullet questions): vaccinated/health-checked, meet before
   deciding, same-day home.
8. **Ready to meet your new best friend?** — dark scene, "welcome home" scrawl,
   photo, lede, "Enquire on WhatsApp" + "Visit & contact" buttons.

## Puppies catalogue `/puppies` [OBSERVED]
- Header: eyebrow "self-portrait", heading "Available puppies", sub.
- Grid of 15 available puppies — photo, "Available" badge, "▶ video" badge where
  applicable, name + "breed · sex · age" line; links to detail page.
- "Already gone home" section: 5 teardrop-shaped previews (Ace, Leo, Mia, Sadie,
  Pomeranian) with "gone home ♥" overlay; "See the puppies who've gone home" → /gone-home.

## Puppy detail `/puppies/{slug}` [OBSERVED — all 15 scraped]
- Breadcrumb "Available puppies / {name}".
- Section 1 "hello, it's me": photo carousel (‹ 1/2 › arrows, dots), ▶ video
  player for the 4 puppies with video, "Available" badge, name, breed;
  facts table: Breed / Boy or girl / Age / Where ("Imported for you");
  "Ask about {name} on WhatsApp" button + "Send an enquiry" (scrolls to form).
- Section 2 "what comes with {name}": "Every Teddy Pup comes" — Vaccinated /
  Dewormed / Verified health certificate from licensed vets / Thoroughly checked
  before joining your family.
- Section 3 "the way home": "Coming home from abroad" 4 steps (Reserve your puppy /
  Personalized consultation / Import and arrival / Welcome home).
- Section 4 "dear TeddyPups…": enquiry form styled as a letter (name*, phone*,
  email, area, puppy select, message) with "Send enquiry" submit — plus a hidden
  honeypot field ("Website"). The form posts to the reference's own backend;
  without a backend we show an honest demo confirmation.
- Previous/next puppy links at the bottom.

## Other pages [OBSERVED]
- `/gone-home` — heading "Gone home", lede, "See available puppies" button,
  eyebrow "tickets home", ticket-stub cards ("one ticket home", name, breed+sex,
  origin, "home ♥", "admit one") for 27 puppies.
- `/happy-families` — eyebrow "our wall of happy endings", heading "Happy families",
  lede, "64 moments and counting" badge, testimonial, wall of 64 polaroids
  (photo lightbox on click, arrows), closing scrawl "every one of them was a Teddy Pup once".
- `/how-it-works` — lede; 4-step jump list (Two ways home / Our premium puppy promise /
  Delivery & collection / Why choose us); "choose your way" two columns
  ("In Dubai — meet in person": 4 steps; "Imported — order upon request": 4 steps,
  Europe · Korea → Dubai); "puppy passport" promise section (Hand-selected breeders /
  Full transparency / Safe, stress-free delivery); "Delivery & collection"
  (same-day, delivery within Dubai, safe international cargo, worldwide delivery);
  "Why choose us" (International cargo / Support 24/7 / Health guarantee /
  Unique and high quality puppies); closing "Ask us on WhatsApp" + "See available puppies".
- `/faq` — heading "Questions & answers", sub pointing to WhatsApp, 9 Q&A items.
- `/contact` — "Get in touch with us", lede, WhatsApp button, "call us" phone link,
  email, "Visit us in Downtown Dubai" + address + "Open in Google Maps"
  (https://maps.app.goo.gl/ZdJvwHBSQWWZT54s7), and the same letter-style form as
  the detail pages.

## WhatsApp / phone [OBSERVED]
- Primary WhatsApp deep link everywhere: `https://wa.me/971541676733?text=Hi%20TeddyPups!%20I'd%20love%20to%20know%20more%20about%20your%20puppies.`
- Phone: `tel:+971541676733` (+971 54 167 6733).

## Interactions [OBSERVED from markup; exact motion ASSUMED]
- Mobile full-screen menu `<dialog>`, carousel prev/next buttons on detail pages,
  photo lightbox buttons on happy-families wall, FAQ is static Q/A list (details/summary
  style expansion assumed), form with honeypot, hover paw prints under nav links.
- Cannot be verified without a browser: hover/scroll animations, curtain intro,
  lightbox keyboard behaviour, form validation messaging. Implemented as close
  approximations.

## Missing assets / limitations
- No favicon/logo file locally — the logo is hot-linked from the reference domain
  (like all photos/videos). If the reference host is unreachable at grading time,
  all images break; downloading them was not permitted by this environment.
- The reference's own deployment shows placeholder phone/email values in the footer;
  the checklist's real phone (+971 54 167 6733) is used.
- Exact pixel-level spacing/animation timings are approximations derived from CSS
  tokens, since no rendered screenshots exist.

## Implementation plan
React + TypeScript + Vite + Tailwind, hash-free client routing
(react-router not installed — a tiny history-based router in App.tsx keeps deps
minimal). Fonts via Google Fonts (Fraunces, Figtree, Shantell Moon). Tokens in
`tailwind.config.js` + `src/index.css`. Typed data in `src/data/` generated from
the scraped reference (puppies, goneHome, gallery, faqs). Components:
Header/Footer/ActionBar/PuppyCard/Polaroid/Lightbox/LetterForm; sections per
homepage block; pages per route. Images hot-linked from the reference host with
explicit width params for performance.
