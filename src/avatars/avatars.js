// Avatar icons: Twemoji graphics (c) Twitter, Inc and other contributors, CC BY 4.0.
// A profile stores the icon id (the file name without extension); older profiles may still hold an emoji.
const files = import.meta.glob('./svg/*.svg', {eager: true, query: '?url', import: 'default'});

const urls = Object.fromEntries(
    Object.entries(files).map(([path, url]) => [path.slice('./svg/'.length, -'.svg'.length), url]),
);

const ANIMALS = ['fox', 'panda', 'octopus', 'owl', 'frog', 'tiger', 'unicorn', 'whale', 'monkey', 'dog', 'cat', 'rabbit',
    'lion', 'penguin', 'turtle', 'dinosaur', 'bee', 'butterfly', 'koala', 'shark', 'bear', 'pig', 'cow', 'chicken',
    'chick', 'hedgehog', 'otter', 'sloth', 'dolphin', 'seal'];

const GAMES = ['gamepad', 'joystick', 'invader', 'rocket', 'ufo', 'soccer', 'basketball', 'dice', 'puzzle', 'trophy',
    'star', 'fire', 'lightning', 'rainbow', 'target', 'robot', 'wizard', 'hero', 'ninja', 'crown', 'palette', 'guitar',
    'pizza', 'donut', 'balloon', 'kite', 'teddy', 'gift', 'skateboard', 'castle'];

export const AVATAR_GROUPS = [
    {id: 'animals', label: 'Animals', icons: ANIMALS},
    {id: 'games', label: 'Games', icons: GAMES},
];

export const DEFAULT_AVATAR = ANIMALS[0];

export const avatarUrl = (id) => urls[id];

export const avatarLabel = (id) => id.charAt(0).toUpperCase() + id.slice(1);
