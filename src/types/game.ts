export interface Game {
  id: number;
  title: string;
  thumbnail: string;
  short_description: string;
  game_url: string;
  genre: string;
  platform: string;
  publisher: string;
  developer: string;
  release_date: string;
  freetogame_profile_url: string;
  rating?: number;
}

export interface GamesState {
  catalogGames: Game[];
  searchResults: Game[];
  allGames: Game[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  currentGame: Game | null;
}