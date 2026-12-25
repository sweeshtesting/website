/*
  Christmas gacha content. Works like gacha-data.js, with its own save and inventory.

  - THREE_STAR / FOUR_STAR: one string per note.
  - FIVE_STAR: text 5 star rewards. VOICE_NOTES also works here, like in gacha-data.js.
  - FAILS: what you get when you lose the 50/50 (coal). `img` is optional.

  The 5 star notes below are still placeholders.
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
  FIVE_STAR: [
    'Placeholder 5 star Christmas reward.'
  ],
  VOICE_NOTES: [],
  FAILS: [
    { id: 'coal', name: 'Coal', img: 'assets/img/xmas/coal.webp', alt: 'Three lumps of coal', text: 'Coal for you!' }
  ]
};
