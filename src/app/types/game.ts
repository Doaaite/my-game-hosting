// types/game.ts
export type Category = 'Action' | 'Puzzle' | 'Arcade' | 'Sports' | 'Strategy';
export interface Game {
  id: string;
  slug: string;
  title: string;
  description?: string;
  thumbnail: string;
  iframeUrl: string;
  category: Category;
  featured?: boolean;
}
