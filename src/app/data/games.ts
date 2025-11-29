// data/games.ts
export type Category = 'Action' | 'Puzzle' | 'Arcade' | 'Sports' | 'Strategy';

export type Game = {
  id: string;            // unique id
  slug: string;          // url-friendly slug
  title: string;
  description?: string;
  thumbnail: string;     // path in /public or external
  iframeUrl: string;     // ex: https://html5.gamedistribution.com/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
  category: Category;
  featured?: boolean;
};
export const games: Game[] = [
  {
    id: 'g1',
    slug: 'sorting-christmas-balls',
    title: 'Sorting Christmas Balls',
    description: 'A festive puzzle game where you sort and arrange colorful Christmas balls.',
    thumbnail: "/thumbnails/1.png",
    iframeUrl: "https://html5.gamedistribution.com/a508edbaeb1d4213aecebbe4115670c2/?gd_sdk_referrer_url=https://gamedistribution.com/games/sorting-xmas-balls/",
    category: 'Puzzle',
    featured: true,
  },
  {
    id: 'g2',
    slug: 'daily-jigsaw-puzzle',
    title: 'Daily Jigsaw Puzzle',
    description: 'Solve beautiful jigsaw puzzles with new challenges every day.',
    thumbnail: '/thumbnails/2.png',
    iframeUrl: 'https://html5.gamedistribution.com/5eebb19f0fcd43849721b95ecf53a700/?gd_sdk_referrer_url=https://gamedistribution.com/games/daily-jigsaw-1/',
    category: 'Puzzle',
  },
  {
    id: 'g3',
    slug: '4-pix-word-quiz',
    title: '4 Pix Word Quiz',
    description: 'Guess the word based on four pictures in this challenging puzzle.',
    thumbnail: '/thumbnails/3.png',
    iframeUrl: "https://html5.gamedistribution.com/992bf414c2fd4a7d8160bcbafd99b6f3/?gd_sdk_referrer_url=https://gamedistribution.com/games/4-pix-word-quiz-1/",
    category: 'Puzzle',
  },
  {
    id: 'g4',
    slug: 'word-sauce-game',
    title: 'Word Sauce',
    description: 'Find all hidden words in this delicious word search game.',
    thumbnail: '/thumbnails/4.png',
    iframeUrl: "https://html5.gamedistribution.com/8d8965a1f1af4d2b884e0bc48737925d/?gd_sdk_referrer_url=https://gamedistribution.com/games/word-sauce/",
    category: 'Puzzle',
  },
  {
    id: 'g5',
    slug: 'hex-sense-puzzle',
    title: 'Hex Sense',
    description: 'Connect the hexagons and solve this mind-bending puzzle.',
    thumbnail: '/thumbnails/5.png',
    iframeUrl: "https://html5.gamedistribution.com/0c93562b5f614eeaabd1515778affdd1/?gd_sdk_referrer_url=https://gamedistribution.com/games/hex-sense/",
    category: 'Puzzle',
  },
  {
    id: 'g6',
    slug: 'inspector-cat-adventure',
    title: 'Inspector Cat',
    description: 'Join Inspector Cat in this action-packed mystery adventure.',
    thumbnail: "/thumbnails/6.png",
    iframeUrl: 'https://html5.gamedistribution.com/c04f402aeb1d43eb8636799451f873b8/?gd_sdk_referrer_url=https://gamedistribution.com/games/inspector-cat/',
    category: 'Action',
    featured: true,
  },
  {
    id: 'g7',
    slug: 'vegamix-match-3',
    title: 'Vegamix Match 3 Village',
    description: 'Match colorful vegetables and build your dream village.',
    thumbnail: '/thumbnails/7.png',
    iframeUrl: "https://html5.gamedistribution.com/8c1bfbc5d6814c8aa3061061e050b8b4/?gd_sdk_referrer_url=https://gamedistribution.com/games/vegamix-match-3-village/",
    category: 'Puzzle',
  },
  {
    id: 'g8',
    slug: 'eternal-fury-rpg',
    title: 'Eternal Fury',
    description: 'Epic RPG adventure with intense battles and magical creatures.',
    thumbnail: '/thumbnails/8.png',
    iframeUrl: 'https://html5.gamedistribution.com/6f6471ecbc2447d29aa1173e591448e3/?gd_sdk_referrer_url=https://gamedistribution.com/games/eternal-fury/',
    category: 'Action',
  },
  {
    id: 'g9',
    slug: 'golden-frontier-strategy',
    title: 'Golden Frontier',
    description: 'Build your empire and explore the wild frontier.',
    thumbnail: '/thumbnails/9.png',
    iframeUrl: 'https://html5.gamedistribution.com/5b3819b9b867407cbe6758b437de2902/?gd_sdk_referrer_url=https://gamedistribution.com/games/golden-frontier/',
    category: 'Action',
  },
  {
    id: 'g10',
    slug: 'paradise-island-2',
    title: 'Paradise Island 2',
    description: 'Build and manage your own tropical paradise island.',
    thumbnail: '/thumbnails/10.png',
    iframeUrl: "https://html5.gamedistribution.com/9cb561d461fe4c3c919e949633e546da/?gd_sdk_referrer_url=https://gamedistribution.com/games/paradise-island-2/",
    category: 'Action',
  },
  {
    id: 'g11',
    slug: 'santa-go-arcade',
    title: 'Santa Go',
    description: 'Help Santa deliver presents in this fun running game.',
    thumbnail: '/thumbnails/11.png',
    iframeUrl: "https://html5.gamedistribution.com/b71a9bdd6b004136a535029ee5f5a6df/?gd_sdk_referrer_url=https://gamedistribution.com/games/santa-go/",
    category: 'Arcade',
  },
  {
    id: 'g12',
    slug: 'capybara-christmas-merge',
    title: 'Capybara Christmas Merge',
    description: 'Merge cute capybaras and create festive decorations.',
    thumbnail: '/thumbnails/12.png',
    iframeUrl: "https://html5.gamedistribution.com/1a09e82198a8432da4f0a9c103187f7e/?gd_sdk_referrer_url=https://gamedistribution.com/games/capybara-xmas-merge/",
    category: 'Arcade',
  },
];
