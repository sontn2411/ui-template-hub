export const SIDEBAR_SECTIONS = [
  {
    title: 'MENU',
    hasSearch: true,
    items: [
      { id: 'home', label: 'Home', index: 0, iconKey: 'home' },
      { id: 'play', label: 'Continue watching', index: 1, iconKey: 'play' },
      { id: 'plus', label: 'My List', index: 2, iconKey: 'plus', badge: '7' },
      { id: 'tv', label: 'Series', index: 3, iconKey: 'tv' },
      { id: 'movies', label: 'Movies', index: 4, iconKey: 'movies' },
      { id: 'games', label: 'Games', index: 5, iconKey: 'games' },
    ],
  },
  {
    title: 'DISCOVERY',
    hasSearch: false,
    items: [
      { id: 'discovery', label: 'Releases', index: 6, iconKey: 'discovery' },
      { id: 'favorites', label: 'Popular', index: 7, iconKey: 'favorites' },
    ],
  },
  {
    title: 'GENERAL',
    hasSearch: false,
    items: [
      { id: 'settings', label: 'Settings', index: 8, iconKey: 'settings' },
      { id: 'logout', label: 'Log out', index: 9, iconKey: 'logout' },
    ],
  },
];
