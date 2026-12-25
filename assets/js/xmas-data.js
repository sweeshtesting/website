/*
  Christmas gacha content. Works like gacha-data.js, with its own save and inventory.

  - THREE_STAR / FOUR_STAR: one string per note.
  - FIVE_STAR: text 5 star rewards. VOICE_NOTES also works here, like in gacha-data.js.
  - FAILS: what you get when you lose the 50/50 (coal). `img` is optional.

  PLACEHOLDER CONTENT: swap these for the real Christmas notes.
*/
window.XMAS_DATA = {
  THREE_STAR: [
    'Placeholder Christmas note 1.',
    'Placeholder Christmas note 2.',
    'Placeholder Christmas note 3.'
  ],
  FOUR_STAR: [
    'Placeholder 4 star Christmas note.'
  ],
  FIVE_STAR: [
    'Placeholder 5 star Christmas reward.'
  ],
  VOICE_NOTES: [],
  FAILS: [
    { id: 'coal', name: 'Coal', img: 'assets/img/xmas/coal.webp', alt: 'Three lumps of coal', text: 'Coal for you!' }
  ]
};
