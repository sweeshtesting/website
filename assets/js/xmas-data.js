/*
  Christmas gacha content. Works like gacha-data.js, with its own save and inventory.

  - THREE_STAR / FOUR_STAR: one string per note.
  - FIVE_STAR: text 5 star rewards. VOICE_NOTES also works here, like in gacha-data.js.
  - FAILS: what you get when you lose the 50/50 (coal). `img` is optional.

*/
window.XMAS_DATA = {
  THREE_STAR: [
    'On cold days, I’d love to just hug you close and sit by a fireplace.',
    'I wished for an amazing present last year. Safe to say, Santa delivered this year.',
    'It would be fun to bully kids and tell them Santa doesn’t exist.',
    'I’d build a snowman with you! It won’t be very good, but I would anyway.',
    'I have never seen snow. It’s a dream of mine to see real snow one day.',
    'Last Christmas I gave you my heart, but the very next day you said you were gay.',
    'If it snowed over here, I would suplex you into the snow and run away.',
    'Are you a Christmas tree? Because I want to burn down the forest.',
    'I’d love to decorate an actual Christmas tree with you someday.',
    'May your stay in Mumbai be filled with nothing but joy and peace.',
    'You’re so hot I could bake cookies on you.',
    'I’d say we should make snow angels, but you already are one.',
    'Let’s exchange gifts! I’ll be yours and you will be mine :3',
    'You make me believe in Christmas miracles.',
    'You’re like Mumbai’s traffic on Christmas. Unavoidable and all I can think about when I go outside.',
    'I’d say you deserve coal this holiday, but I would feel bad. You still do.',
    'Would you light a forest on fire if I were to beef with Smokey the Bear?',
    'I adore you from my head to my mistletoe :3',
    'Can I slide down your chimney? I don’t know what this means, but it sounds romantic.',
    'I hope we can celebrate the next Christmas together.',
    'You’re worth melting for.',
    'If we were Santa’s slaves, I’d make you do all the work while I lounge around.',
    'I wondered what giving hot chocolate to a hot person would feel like. It feels great.',
    'I want to eat marshmallows by the campfire with you, but I can’t light a fire to save my life.',
    'I’d give you a red nose just so it would light up when I boop you.',
    'I’d go ice-skating with you, but I am afraid I have already fallen for you.',
    'They say you put the best thing on top of a Christmas tree. So, I won’t be putting you up there, just a dollar store star instead.',
    'I would be eating more Christmas candies, but unfortunately, you’re already so sweet.',
    'Are you an ornament? Because I want to hang with you all season long <3',
    'Do you like candy canes? That’s it, that’s the whole note.'
  ],
  FOUR_STAR: [
    'Christmas was never really a big day for me. It was just like every other day, honestly. But this year, I actually sat down and thought about how I could make it a little special for you.',
    'I hope you liked your little Christmas gift. It wasn’t anything huge, but I really just wanted to make you happy. Seeing you smile is the best part of the holidays for me.',
    'People always talk about the “Christmas spirit” and the “holiday spirit”, and I never really got it. Being with you, I think I’m finally starting to understand what it means.',
    'I hope next year we can spend Christmas together. I don’t even know what we’d do. Maybe just go on a walk down the street and look at a Christmas tree or two.',
    'Something I’d really love to do with you one day is decorate a Christmas tree. I don’t think I’ve ever done that. Have you? I think I’d really, really enjoy it if it were with you.',
    'If we ever get into a snowball fight, don’t worry about losing, because you will. I’d cheat by pre-making a bunch of snowballs, loading them into a snowball launcher, and snowballing the shit out of you.'
  ],
  FIVE_STAR: [],
  VOICE_NOTES: [
    {
      title: 'Christmas voice note',
      src: 'assets/audio/voice/xmas1.mp3',
      transcript: "Merry Christmas! I am hoping for nothing but joy and happy holidays for you. I know Curvet keeps giving out work at random times, but I hope you get to enjoy this trip and the coming new year.\n\nI am looking forward to a lot of things next year in general. We’ll be done with college, so, you know, I’m looking forward to what happens next in life. We’ll be quite busy, I’m sure, but still, you know, I’m looking forward to it.\n\nAnyways, I didn’t really know how this year would end for me. I suppose I thought it would be the same as every other year, but I’m glad I can say that this year ended on a happy note for me.\n\nAnd I want the next year to be filled with nothing but joy and happiness for you, so I’ll do my best to make sure that you will always have a smile on your face.\n\nThank you for making this year all the more special to me. Merry Christmas, Tanvi.",
      // When each word of the transcript is spoken (seconds). Made from the audio; redo if the transcript changes.
      times: [0.0, 1.28, 2.96, 3.44, 3.88, 4.4, 4.76, 5.32, 5.68, 6.2, 6.56, 7.08, 7.96, 8.32, 9.1, 9.26, 9.78, 10.34, 10.74, 11.02, 11.3, 11.58, 11.82, 12.38, 13.02, 13.34, 13.62, 14.02, 14.26, 14.46, 14.66, 15.18, 15.46, 15.94, 16.18, 16.38, 16.86, 17.22, 17.9, 18.26, 18.62, 19.02, 19.54, 19.82, 19.98, 20.22, 20.42, 20.82, 21.26, 21.66, 21.94, 22.9, 23.22, 23.42, 23.7, 23.94, 24.66, 25.06, 25.22, 25.54, 25.9, 26.26, 26.78, 27.14, 27.5, 28.02, 28.42, 28.66, 29.54, 29.98, 30.42, 30.86, 31.42, 31.78, 32.22, 32.54, 32.94, 33.06, 33.3, 33.58, 33.86, 34.22, 34.38, 34.58, 35.2, 35.36, 36.16, 36.52, 36.92, 37.16, 37.48, 37.84, 38.12, 38.44, 38.68, 39.0, 39.28, 39.92, 40.2, 40.6, 40.84, 41.2, 41.6, 41.88, 42.36, 42.8, 43.2, 43.72, 44.2, 44.76, 45.48, 46.0, 46.16, 46.48, 46.8, 47.08, 47.36, 47.64, 48.08, 48.2, 48.36, 48.68, 49.04, 49.28, 49.96, 50.28, 50.64, 50.92, 51.12, 51.56, 52.0, 52.28, 52.52, 52.92, 53.16, 53.56, 53.8, 54.2, 54.48, 55.12, 55.36, 56.08, 56.84, 57.4, 57.64, 58.04, 58.48, 58.68, 58.96, 59.36, 59.56, 59.76, 60.04, 60.52, 60.76, 60.96, 61.48, 61.72, 62.0, 62.5, 63.22, 63.46, 63.78, 64.34, 64.7, 65.38, 65.7, 65.9, 66.22, 66.78, 66.98, 67.46, 67.94, 68.54]
    }
  ],
  FAILS: [
    { id: 'coal', name: 'Coal', img: 'assets/img/xmas/coal.webp', alt: 'Three lumps of coal', text: 'Coal for you!' },
    { id: 'rickroll-xmas', name: 'Christmas Rickroll', img: 'assets/img/rickroll.webp', alt: 'Sparkle giving a thumbs up', text: 'Get rick-rolled loser.', audio: 'assets/audio/rickroll-xmas.mp3' }
  ]
};
