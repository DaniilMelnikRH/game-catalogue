import { ComponentStory, ComponentMeta } from '@storybook/react';
import GameCard from '../components/GameCard/GameCard';
import { Game } from '../types/game';

export default {
  title: 'Components/GameCard',
  component: GameCard,
  parameters: {
    layout: 'centered',
  },
} as ComponentMeta<typeof GameCard>;

const mockGame: Game = {
  id: 1,
  title: 'Game',
  thumbnail: 'https://via.placeholder.com/300x200',
  short_description: 'Description Description Description',
  game_url: 'https://example.com',
  genre: 'Action',
  platform: 'PC',
  publisher: 'Publisher',
  developer: 'Developer',
  release_date: '1999-01-01',
  freetogame_profile_url: 'https://example.com',
  rating: 4.5,
};

const Template: ComponentStory<typeof GameCard> = (args) => (
  <div style={{ width: '300px' }}>
    <GameCard {...args} />
  </div>
);

export const Default = Template.bind({});
Default.args = {
  game: mockGame,
  isFavorite: false,
  onFavoriteToggle: (game) => console.log('Toggle favorite', game),
  onClick: () => console.log('Card clicked'),
};

export const Favorite = Template.bind({});
Favorite.args = {
  ...Default.args,
  isFavorite: true,
};