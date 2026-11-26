// Data scraped from the reference site (puppy.instabizweb.com) on 2026-11-24.
// Puppy photos and videos are served locally from public/assets.

export const SITE = {
  name: 'TeddyPups',
  fullName: 'TeddyPups U.A.E.',
  phoneDisplay: '+971 54 167 6733',
  phoneHref: 'tel:+971541676733',
  whatsapp:
    "https://wa.me/971541676733?text=Hi%20TeddyPups!%20I'd%20love%20to%20know%20more%20about%20your%20puppies.",
  mapsUrl: 'https://maps.app.goo.gl/ZdJvwHBSQWWZT54s7',
  location: 'Downtown Dubai, United Arab Emirates',
  email: 'woof@teddypups.ae',
} as const;

export interface Puppy {
  slug: string;
  name: string;
  breed: string;
  sex: string;
  age: string;
  photos: string[];
  video: string | null;
  cardPhoto: string;
}

export const PUPPIES: Puppy[] = [
  {
    "slug": "maltipoo-max-male",
    "name": "Max",
    "breed": "Maltipoo",
    "sex": "boy",
    "age": "3 months",
    "photos": [
      "/assets/puppies/maltipoo-max-male-1.jpg",
      "/assets/puppies/maltipoo-max-male-2.jpg"
    ],
    "video": "/assets/videos/maltipoo-max-male.mp4",
    "cardPhoto": "/assets/puppies/maltipoo-max-male-1.jpg"
  },
  {
    "slug": "korean-teacup-maltipoo-female",
    "name": "Korean Teacup Maltipoo",
    "breed": "Korean Teacup Maltipoo",
    "sex": "girl",
    "age": "2 months",
    "photos": [
      "/assets/puppies/korean-teacup-maltipoo-female-1.jpg",
      "/assets/puppies/korean-teacup-maltipoo-female-2.jpg",
      "/assets/puppies/korean-teacup-maltipoo-female-3.jpg",
      "/assets/puppies/korean-teacup-maltipoo-female-4.jpg"
    ],
    "video": "/assets/videos/korean-teacup-maltipoo-female.mp4",
    "cardPhoto": "/assets/puppies/korean-teacup-maltipoo-female-1.jpg"
  },
  {
    "slug": "korean-teacup-poodle-female",
    "name": "Korean Teacup Poodle",
    "breed": "Korean Teacup Poodle",
    "sex": "girl",
    "age": "2 months",
    "photos": [
      "/assets/puppies/korean-teacup-poodle-female-1.jpg",
      "/assets/puppies/korean-teacup-poodle-female-2.jpg",
      "/assets/puppies/korean-teacup-poodle-female-3.jpg",
      "/assets/puppies/korean-teacup-poodle-female-4.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/korean-teacup-poodle-female-1.jpg"
  },
  {
    "slug": "maltipoo-cavapoo-male",
    "name": "Maltipoo & Cavapoo",
    "breed": "Maltipoo & Cavapoo",
    "sex": "boy",
    "age": "3 months Maltipoo & 2 months Cavapoo",
    "photos": [
      "/assets/puppies/maltipoo-cavapoo-male-1.jpg",
      "/assets/puppies/maltipoo-cavapoo-male-2.jpg",
      "/assets/puppies/maltipoo-cavapoo-male-3.jpg"
    ],
    "video": "/assets/videos/maltipoo-cavapoo-male.mp4",
    "cardPhoto": "/assets/puppies/maltipoo-cavapoo-male-1.jpg"
  },
  {
    "slug": "toy-poodle-male-female",
    "name": "Toy Poodle",
    "breed": "Toy Poodle",
    "sex": "boy & girl",
    "age": "2 months",
    "photos": [
      "/assets/puppies/toy-poodle-male-female-1.jpg",
      "/assets/puppies/toy-poodle-male-female-2.jpg",
      "/assets/puppies/toy-poodle-male-female-3.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/toy-poodle-male-female-1.jpg"
  },
  {
    "slug": "maltipoo-female-2",
    "name": "Maltipoo",
    "breed": "Maltipoo",
    "sex": "girl",
    "age": "3 months",
    "photos": [
      "/assets/puppies/maltipoo-female-2-1.jpg",
      "/assets/puppies/maltipoo-female-2-2.jpg",
      "/assets/puppies/maltipoo-female-2-3.jpg",
      "/assets/puppies/maltipoo-female-2-4.jpg"
    ],
    "video": "/assets/videos/maltipoo-female-2.mp4",
    "cardPhoto": "/assets/puppies/maltipoo-female-2-1.jpg"
  },
  {
    "slug": "pomeranian-female",
    "name": "Pomeranian",
    "breed": "Pomeranian",
    "sex": "girl",
    "age": "3 months",
    "photos": [
      "/assets/puppies/pomeranian-female-1.jpg",
      "/assets/puppies/pomeranian-female-2.jpg",
      "/assets/puppies/pomeranian-female-3.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/pomeranian-female-1.jpg"
  },
  {
    "slug": "copper-male",
    "name": "Copper",
    "breed": "Cavapoo",
    "sex": "boy",
    "age": "2 months",
    "photos": [
      "/assets/puppies/copper-male-1.jpg",
      "/assets/puppies/copper-male-2.jpg",
      "/assets/puppies/copper-male-3.jpg",
      "/assets/puppies/copper-male-4.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/copper-male-1.jpg"
  },
  {
    "slug": "shitzu-female",
    "name": "Shih Tzu",
    "breed": "Shih Tzu",
    "sex": "girl",
    "age": "2 months",
    "photos": [
      "/assets/puppies/shitzu-female-1.jpg",
      "/assets/puppies/shitzu-female-2.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/shitzu-female-1.jpg"
  },
  {
    "slug": "shitzu-male",
    "name": "Shih Tzu",
    "breed": "Shih Tzu",
    "sex": "boy",
    "age": "2 months",
    "photos": [
      "/assets/puppies/shitzu-male-1.jpg",
      "/assets/puppies/shitzu-male-2.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/shitzu-male-1.jpg"
  },
  {
    "slug": "maltipoo-female-1",
    "name": "Maltipoo",
    "breed": "Maltipoo",
    "sex": "girl",
    "age": "2.5 months",
    "photos": [
      "/assets/puppies/maltipoo-female-1-1.jpg",
      "/assets/puppies/maltipoo-female-1-2.jpg",
      "/assets/puppies/maltipoo-female-1-3.jpg",
      "/assets/puppies/maltipoo-female-1-4.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/maltipoo-female-1-1.jpg"
  },
  {
    "slug": "maltipoo-female",
    "name": "Maltipoo",
    "breed": "Maltipoo",
    "sex": "girl",
    "age": "2 months",
    "photos": [
      "/assets/puppies/maltipoo-female-1.jpg",
      "/assets/puppies/maltipoo-female-2.jpg",
      "/assets/puppies/maltipoo-female-3.jpg",
      "/assets/puppies/maltipoo-female-4.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/maltipoo-female-1.jpg"
  },
  {
    "slug": "korean-teacup-pomeranian-1",
    "name": "Korean Teacup Pomeranian",
    "breed": "Korean Teacup Pomeranian",
    "sex": "girl",
    "age": "2 months",
    "photos": [
      "/assets/puppies/korean-teacup-pomeranian-1-1.jpg",
      "/assets/puppies/korean-teacup-pomeranian-1-2.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/korean-teacup-pomeranian-1-1.jpg"
  },
  {
    "slug": "korean-teacup-pomeranian",
    "name": "Korean Teacup Pomeranian",
    "breed": "Korean Teacup Pomeranian",
    "sex": "girl",
    "age": "2 months",
    "photos": [
      "/assets/puppies/korean-teacup-pomeranian-1.jpg",
      "/assets/puppies/korean-teacup-pomeranian-2.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/korean-teacup-pomeranian-1.jpg"
  },
  {
    "slug": "korean-teacup-pomeranian-male",
    "name": "Korean Teacup Pomeranian",
    "breed": "Korean Teacup Pomeranian",
    "sex": "boy",
    "age": "2 months",
    "photos": [
      "/assets/puppies/korean-teacup-pomeranian-male-1.jpg",
      "/assets/puppies/korean-teacup-pomeranian-male-2.jpg",
      "/assets/puppies/korean-teacup-pomeranian-male-3.jpg",
      "/assets/puppies/korean-teacup-pomeranian-male-4.jpg"
    ],
    "video": null,
    "cardPhoto": "/assets/puppies/korean-teacup-pomeranian-male-1.jpg"
  }
] 

export interface GoneHomePup {
  href: string;
  name: string;
  breed: string;
  sex: string;
  origin: string;
  photo: string;
}

export const GONE_HOME: GoneHomePup[] = [
  {
    "href": "pomeranian-ace-boy",
    "name": "Ace",
    "breed": "Pomeranian",
    "sex": "boy",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/pomeranian-ace-boy.jpg"
  },
  {
    "href": "poodle-leo-male",
    "name": "Leo",
    "breed": "Poodle",
    "sex": "boy",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/poodle-leo-male.jpg"
  },
  {
    "href": "maltipoo-mia-girl",
    "name": "Mia",
    "breed": "Maltipoo",
    "sex": "girl",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/maltipoo-mia-girl.jpg"
  },
  {
    "href": "maltipoo-sadie-girl",
    "name": "Sadie",
    "breed": "Maltipoo",
    "sex": "girl",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/maltipoo-sadie-girl.jpg"
  },
  {
    "href": "blue-marle-pomeranian",
    "name": "Pomeranian",
    "breed": "Boy",
    "sex": "",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/blue-marle-pomeranian.jpg"
  },
  {
    "href": "pomsky-ollie-boy",
    "name": "Ollie",
    "breed": "Pomsky",
    "sex": "boy",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/pomsky-ollie-boy.jpg"
  },
  {
    "href": "maltipoo-bruno-boy",
    "name": "Bruno",
    "breed": "Maltipoo",
    "sex": "boy",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/maltipoo-bruno-boy.jpg"
  },
  {
    "href": "maltese-buddy-male",
    "name": "Buddy",
    "breed": "Maltese",
    "sex": "boy",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/maltese-buddy-male.jpg"
  },
  {
    "href": "maltese-charlie-male",
    "name": "Charlie",
    "breed": "Maltese",
    "sex": "boy",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/maltese-charlie-male.jpg"
  },
  {
    "href": "pomeranian-daisy-girl",
    "name": "Daisy",
    "breed": "Pomeranian",
    "sex": "girl",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/pomeranian-daisy-girl.jpg"
  },
  {
    "href": "pomeranian-bella-female",
    "name": "Bella",
    "breed": "Pomeranian",
    "sex": "girl",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/pomeranian-bella-female.jpg"
  },
  {
    "href": "poodle-teddy-male",
    "name": "Teddy",
    "breed": "Poodle",
    "sex": "boy",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/poodle-teddy-male.jpg"
  },
  {
    "href": "poodle-molly-female",
    "name": "Molly",
    "breed": "Poodle",
    "sex": "girl",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/poodle-molly-female.jpg"
  },
  {
    "href": "pomski-coco-girl",
    "name": "Coco",
    "breed": "Pomsky",
    "sex": "girl",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/pomski-coco-girl.jpg"
  },
  {
    "href": "pomsky-rosie-girl",
    "name": "Rosie",
    "breed": "Pomsky",
    "sex": "girl",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/pomsky-rosie-girl.jpg"
  },
  {
    "href": "pomeranian-leo-boy",
    "name": "Leo",
    "breed": "Pomeranian",
    "sex": "boy",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/pomeranian-leo-boy.jpg"
  },
  {
    "href": "poodle-molly-girl",
    "name": "Molly",
    "breed": "Poodle",
    "sex": "girl",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/poodle-molly-girl.jpg"
  },
  {
    "href": "poodle-rocky-boy",
    "name": "Rocky",
    "breed": "Poodle",
    "sex": "boy",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/poodle-rocky-boy.jpg"
  },
  {
    "href": "maltipoo-sophie-girl",
    "name": "Sophie",
    "breed": "Maltipoo",
    "sex": "girl",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/maltipoo-sophie-girl.jpg"
  },
  {
    "href": "maltipoo-lola-girl",
    "name": "Lola",
    "breed": "Maltipoo",
    "sex": "girl",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/maltipoo-lola-girl.jpg"
  },
  {
    "href": "pomeranian-rex-boy",
    "name": "Rex",
    "breed": "Pomeranian",
    "sex": "boy",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/pomeranian-rex-boy.jpg"
  },
  {
    "href": "pomsky-finn-male",
    "name": "Finn",
    "breed": "Pomsky",
    "sex": "boy",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/pomsky-finn-male.jpg"
  },
  {
    "href": "maltipoo-zoe-girl",
    "name": "Zoe",
    "breed": "Maltipoo",
    "sex": "girl",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/maltipoo-zoe-girl.jpg"
  },
  {
    "href": "pomeranian-mimi-girl",
    "name": "Mimi",
    "breed": "Pomeranian",
    "sex": "girl",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/pomeranian-mimi-girl.jpg"
  },
  {
    "href": "bichon-bailey-boy",
    "name": "Bailey",
    "breed": "Bichon",
    "sex": "boy",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/bichon-bailey-boy.jpg"
  },
  {
    "href": "puppy",
    "name": "Maltipoo",
    "breed": "Girl",
    "sex": "",
    "origin": "TeddyPups",
    "photo": "/assets/gone-home/puppy.jpg"
  },
  {
    "href": "maltipo",
    "name": "Poodle",
    "breed": "Girl",
    "sex": "",
    "origin": "Dubai showroom",
    "photo": "/assets/gone-home/maltipo.jpg"
  }
] 

export interface WallItem {
  caption: string;
  url: string;
}

export const HAPPY_WALL: WallItem[] = [
  {
    "caption": "",
    "url": "/assets/wall/wall-01.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-02.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-03.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-04.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-05.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-06.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-07.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-08.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-09.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-10.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-11.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-12.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-13.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-14.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-15.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-16.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-17.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-18.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-19.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-20.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-21.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-22.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-23.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-24.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-25.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-26.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-27.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-28.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-29.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-30.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-31.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-32.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-33.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-34.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-35.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-36.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-37.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-38.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-39.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-40.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-41.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-42.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-43.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-44.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-45.jpg"
  },
  {
    "caption": "Lulu 🧸 with her new mummy ❤️",
    "url": "/assets/wall/wall-46.jpg"
  },
  {
    "caption": "Adorable Maltipoo baby 🧸❤️",
    "url": "/assets/wall/wall-47.jpg"
  },
  {
    "caption": "My new teddy puppy 🥰🧸",
    "url": "/assets/wall/wall-48.jpg"
  },
  {
    "caption": "Our new puppies 🧸🥰🤗",
    "url": "/assets/wall/wall-49.jpg"
  },
  {
    "caption": "New puppy 🧸😍",
    "url": "/assets/wall/wall-50.jpg"
  },
  {
    "caption": "Gang of 3 😍🧸",
    "url": "/assets/wall/wall-51.jpg"
  },
  {
    "caption": "So happy 😍😍",
    "url": "/assets/wall/wall-52.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-53.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-54.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-55.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-56.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-57.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-58.jpg"
  },
  {
    "caption": "New pup 🤗💫",
    "url": "/assets/wall/wall-59.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-60.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-61.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-62.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-63.jpg"
  },
  {
    "caption": "",
    "url": "/assets/wall/wall-64.jpg"
  }
] 

export const TESTIMONIAL = {
  quote:
    'TeddyPups truly made our dream a reality. They supported us at every step of the import journey. Our Maltipoo arrived healthy, cheerful, and absolutely perfect. Having 24/7 support throughout the process gave us complete peace of mind.',
  author: 'Sarah M.',
  place: 'Dubai, UAE',
} as const;

export const FAQS = [
  {
    q: 'Are your puppies vaccinated and health-checked?',
    a: 'Yes. All our puppies come with a verified health certificate from licensed vets. Every puppy is vaccinated, dewormed, and thoroughly checked before joining your family.',
  },
  {
    q: 'Can I meet a puppy before I decide?',
    a: 'Yes. Come meet our locally available puppies in our Downtown Dubai showroom and spend time bonding before making your decision.',
  },
  {
    q: 'Can I take my puppy home the same day?',
    a: 'Local puppies are available immediately, so you can take your puppy home the same day.',
  },
  {
    q: 'Do you import puppies from abroad?',
    a: 'Yes. Through our Order Upon Request service we source rare and premium teacup breeds from the most reputable, certified breeders across Europe, Korea, and beyond — and we handle the import for you.',
  },
  {
    q: 'How does an imported puppy travel to Dubai?',
    a: 'We manage every part of the import process, including health checks, travel arrangements, and the necessary documentation, so your puppy arrives happy, healthy, and stress-free.',
  },
  {
    q: 'Will I see photos and health details first?',
    a: 'Yes. Photos, videos, and health certificates are shared before your puppy travels, and our team sends real photos and health details directly on WhatsApp.',
  },
  {
    q: 'Do you deliver?',
    a: 'Yes. We deliver within Dubai, and our trusted international cargo partners deliver puppies safely to loving homes all around the world.',
  },
  {
    q: 'Which breeds do you usually have?',
    a: 'Breeds we regularly have include Maltipoo, Pomeranian, Poodle and Bichon, plus rare teacup lines such as Korean teacup poodles, Maltese, Pom and Yorkie.',
  },
  {
    q: 'Is there help after my puppy comes home?',
    a: 'Yes. Our team is available 24/7 and offers advice on training, nutrition, and general care to ensure a smooth transition for you and your new furry friend.',
  },
] as const;

export const HERO_LINEUP_SLUGS = [
  'maltipoo-max-male',
  'korean-teacup-maltipoo-female',
  'korean-teacup-poodle-female',
  'maltipoo-cavapoo-male',
  'toy-poodle-male-female',
  'maltipoo-female-2',
] as const;

export const SHOWROOM_PHOTOS = [
  '/assets/showroom-1.jpg',
  '/assets/showroom-2.jpg',
  '/assets/showroom-3.jpg',
  '/assets/showroom-4.jpg',
] as const;

export const CTA_PHOTO = '/assets/cta.webp';
