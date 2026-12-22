/* Spotto: demo data, state and interactions. No dependencies. */
(() => {
'use strict';

/* ---------- Demo data (all fictional) ---------- */
const COLORS = { lime: '#ccff33', coral: '#ff6a47', pink: '#ffb9df', blue: '#2340ff', sky: '#a9d3ff', lilac: '#d9d2ff', butter: '#ffd84d', mint: '#a8efcf' };
const SIZES = { wear: ['XS', 'S', 'M', 'L', 'XL'], shoe: ['37', '38', '39', '40', '41', '42'] };
const CATS = [
  { id: 'all', name: 'Everything', pic: 'spike', bg: 'lilac' },
  { id: 'style', name: 'Style', pic: 'ember', bg: 'sky' },
  { id: 'extras', name: 'Shoes and bags', pic: 'bloom', bg: 'pink' },
  { id: 'beauty', name: 'Beauty', pic: 'lipstick', bg: 'butter' },
  { id: 'tech', name: 'Tech', pic: 'halo', bg: 'lime' },
  { id: 'home', name: 'Home', pic: 'butter', bg: 'coral' }
];
// id, name, seller, category, price, type (cut = sticker, photo = crop), tile colour, saves, blurb, options
const PRODUCTS = [
  ['halo', 'Halo Mono', 'Noon Audio', 'tech', 129, 'cut', 'butter', 9120, 'Over-ear headphones with a soft clamp and thirty hours between charges.', ['Ink', 'Bone']],
  ['bloom', 'Bloom Heel', 'Petal & Pike', 'extras', 118, 'cut', 'pink', 8450, 'A printed satin heel that does all the talking.', SIZES.shoe],
  ['rally', 'Rally Runner', 'Offside', 'extras', 142, 'cut', 'mint', 11830, 'Chunky sole, swappable laces, five colours that should not work together and do.', SIZES.shoe],
  ['butter', 'Butter Armchair', 'Slow Rooms', 'home', 390, 'cut', 'lilac', 6240, 'A small armchair with a big opinion. Fits through most doors.', ['Butter', 'Moss']],
  ['sorbet', 'Sorbet Flap Bag', 'Halfmoon', 'extras', 96, 'cut', 'lime', 7310, 'Three scoops of colour on a chain strap.', ['Sorbet', 'Liquorice']],
  ['ember', 'Ember Bomber', 'Loose Thread', 'style', 110, 'cut', 'sky', 5980, 'A light bomber for the week when it is neither warm nor cold.', SIZES.wear],
  ['spike', 'Spike the Cactus', 'Potluck', 'home', 22, 'cut', 'lilac', 10240, 'Needs water about as often as you need a haircut.', ['With pot']],
  ['clack', 'Clack 75', 'Keyhole', 'tech', 149, 'cut', 'coral', 8010, 'A compact mechanical keyboard with a very satisfying thock.', ['Soft', 'Clicky']],
  ['lagoon', 'Lagoon Satchel', 'Halfmoon', 'extras', 176, 'cut', 'butter', 4890, 'Pebbled leather, brass clasp, room for a book and a snack.', ['Lagoon']],
  ['dew', 'Dew Drops Oil', 'Glasshouse', 'beauty', 38, 'cut', 'mint', 9470, 'Three drops, damp skin, done.', ['30 ml', '50 ml']],
  ['lipstick', 'Slip Lipstick', 'Big Mouth', 'beauty', 24, 'cut', 'pink', 8820, 'A true red with a balm finish.', ['Stop', 'Yield', 'Go']],
  ['moss', 'Moss Flask', 'Refill Club', 'home', 34, 'cut', 'coral', 5120, 'Keeps cold things cold until you remember where you left it.', ['500 ml', '750 ml']],
  ['blank', 'Blank Watch', 'Noon Audio', 'tech', 99, 'cut', 'blue', 4310, 'A smartwatch that mostly leaves you alone.', ['Chalk', 'Ink']],
  ['drops', 'Fern Drops', 'Tiny Vault', 'extras', 54, 'cut', 'lime', 6660, 'Statement earrings, surprisingly light.', ['One size']],
  ['speckle', 'Speckle Set', 'Slow Rooms', 'home', 58, 'cut', 'sky', 3980, 'One jug, four cups, no two alike.', ['Set of 5']],
  ['crew', 'Cloud Crew', 'Loose Thread', 'style', 68, 'cut', 'coral', 4420, 'Heavyweight cotton, brushed inside, washed twice.', SIZES.wear],
  ['rounds', 'Soleil Rounds', 'Daylight', 'extras', 64, 'cut', 'butter', 7750, 'Thin gold frames with bottle-green lenses.', ['One size']],
  ['drift', 'Drift Wired', 'Noon Audio', 'tech', 89, 'cut', 'sky', 2870, 'For people who still like a cable.', ['Tan', 'Ink']],
  ['pack', 'Field Pack', 'Offside', 'extras', 88, 'cut', 'lime', 5340, 'Laptop, lunch, jumper. Nothing more to organise.', ['Navy', 'Moss']],
  ['candle', 'Low Light Candle', 'Glasshouse', 'home', 28, 'cut', 'lilac', 3560, 'Smoked fig and a little bit of campfire.', ['220 g']],
  ['mintpot', 'Mint Pot', 'Potluck', 'home', 18, 'cut', 'pink', 4180, 'Aloe in a mint glaze. A good first plant.', ['With pot']],
  ['moon', 'Moon Phase Chain', 'Tiny Vault', 'extras', 46, 'cut', 'blue', 6020, 'A crescent on a fine chain, made to be layered.', ['45 cm', '60 cm']],
  ['bronze', 'Dusk Bronzer', 'Big Mouth', 'beauty', 29, 'cut', 'butter', 3870, 'Cream bronzer that melts in with fingers.', ['Dusk', 'Dawn']],
  ['liner', 'Heartliner', 'Big Mouth', 'beauty', 19, 'cut', 'lime', 5210, 'A felt-tip liner that stays put through a sad film.', ['Ink', 'Cocoa']],
  ['loaf', 'Loaf Sofa', 'Slow Rooms', 'home', 1290, 'cut', 'pink', 7090, 'Three seats of deep green velvet.', ['Forest', 'Rust']],
  ['crane', 'Crane Lamp', 'Slow Rooms', 'home', 95, 'cut', 'butter', 2950, 'Bends where you need it and stays there.', ['Graphite']],
  ['mug', 'Plain Good Mug', 'Potluck', 'home', 16, 'cut', 'coral', 3340, 'Holds a proper amount of tea.', ['Single', 'Pair']],
  ['saddle', 'Saddle Sofa', 'Slow Rooms', 'home', 1650, 'cut', 'sky', 5530, 'Tan leather that looks better every year you spill on it.', ['Saddle']],
  ['tomato', 'Tomato Pot', 'Potluck', 'home', 120, 'cut', 'mint', 4760, 'Six litres of enamel for soup season.', ['6 l']],
  ['hoodie', 'Sunny Crop Hoodie', 'Loose Thread', 'style', 62, 'photo', 'sky', 12480, 'Cropped, boxy, very yellow.', SIZES.wear],
  ['joggers', 'Sunny Joggers', 'Loose Thread', 'style', 58, 'photo', 'butter', 11020, 'The other half of the outfit you will live in.', SIZES.wear],
  ['haze', 'Blue Haze Rounds', 'Daylight', 'extras', 58, 'photo', 'sky', 8890, 'Mirrored blue lenses for permanently good weather.', ['One size']],
  ['stripe', 'Pinstripe Slouch', 'Offside', 'style', 84, 'photo', 'mint', 7640, 'Wide-leg trousers made for big steps.', SIZES.wear],
  ['peace', 'Peace Out Tee', 'Offside', 'style', 32, 'photo', 'pink', 6980, 'Cropped cotton tee with a bony hello on the front.', SIZES.wear],
  ['trucker', 'Washed Trucker', 'Loose Thread', 'style', 92, 'photo', 'sky', 8130, 'A denim jacket that fits a hoodie underneath.', SIZES.wear],
  ['feral', 'Feral Shirt', 'Night Bus', 'style', 74, 'photo', 'butter', 5870, 'Short-sleeve leopard. Subtle, if you ask a leopard.', SIZES.wear],
  ['patch', 'Patch Knit', 'Loose Thread', 'style', 98, 'photo', 'coral', 6450, 'Diamonds of caramel and cream in a soft wool blend.', SIZES.wear],
  ['minthood', 'Mint Condition Hoodie', 'Offside', 'style', 66, 'photo', 'mint', 7220, 'Zip-up in the exact green of good toothpaste.', SIZES.wear],
  ['blush', 'Blush Crew', 'Loose Thread', 'style', 64, 'photo', 'pink', 5090, 'A faded pink sweatshirt that goes with everything.', SIZES.wear],
  ['plum', 'Plum Gown', 'Night Bus', 'style', 188, 'photo', 'lilac', 4640, 'Off the shoulder, floor length, no notes.', SIZES.wear],
  ['rider', 'Dust Rider Jacket', 'Night Bus', 'style', 240, 'photo', 'pink', 9310, 'Soft brown leather with an off-centre zip.', SIZES.wear],
  ['overcast', 'Overcast Coat', 'Halfmoon', 'style', 210, 'photo', 'sky', 6870, 'A long wool coat the colour of a clear morning.', SIZES.wear],
  ['beltbag', 'Rosy Belt Bag', 'Halfmoon', 'extras', 72, 'photo', 'pink', 5410, 'Hands-free, hip-high, smooth pink leather.', ['Rose']],
  ['chalk', 'Chalk Boots', 'Petal & Pike', 'extras', 134, 'photo', 'lilac', 5760, 'White ankle boots with a sturdy heel.', SIZES.shoe],
  ['arc', 'Arc Floor Lamp', 'Slow Rooms', 'home', 140, 'photo', 'butter', 3120, 'A slim brass lamp that leans in to read with you.', ['Brass']],
  ['print', 'Dark Side Print', 'Corner Press', 'home', 45, 'photo', 'coral', 2680, 'One black circle, framed and ready to hang.', ['A3', 'A2']],
  ['olive', 'Signal Field Jacket', 'Offside', 'style', 128, 'photo', 'lime', 7480, 'Four pockets, all of them useful.', SIZES.wear],
  ['beanie', 'Low Tide Beanie', 'Loose Thread', 'extras', 26, 'photo', 'sky', 3990, 'Ribbed knit with a deep cuff.', ['Black', 'Rust']],
  ['poppy', 'Poppy Tea Dress', 'Petal & Pike', 'style', 84, 'person', 'butter', 9860, 'Red florals, wide belt, enough skirt to spin in.', SIZES.wear]
].map(([id, name, seller, cat, price, kind, bg, saves, blurb, opts]) => ({ id, name, seller, cat, price, kind, bg, saves, blurb, opts,
  img: kind === 'cut' ? `assets/cut/${id}.webp` : kind === 'person' ? `assets/cut/${id}-person.webp` : `assets/img/p-${id}.webp` }));
const P = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));

const CREATORS = [
  { id: 'mika', name: 'Mika Oduya', handle: '@mikaoduya', fans: 412000, pic: 'mika', ar: 1.501, pos: '60% 40%', bio: 'Colour first, questions later. Beauty you can do on a bus.', colls: { 'Loud little things': ['drops', 'lipstick', 'bloom'], 'Five-minute face': ['dew', 'bronze', 'liner'] } },
  { id: 'teo', name: 'Teo Varga', handle: '@teo.varga', fans: 287000, pic: 'teo', ar: .852, pos: '45% 20%', bio: 'Layers, leather and the art of a good collar.', colls: { 'Good jackets only': ['rider', 'ember', 'olive'], 'Sun is out': ['rounds', 'haze', 'feral'] } },
  { id: 'juno', name: 'Juno Park', handle: '@junopark', fans: 655000, pic: 'juno', ar: .665, pos: '50% 15%', bio: 'Big sleeves, small bags, long walks.', colls: { 'Main character': ['poppy', 'sorbet', 'overcast'], 'Weekend uniform': ['hoodie', 'joggers', 'chalk'] } },
  { id: 'ines', name: 'Ines Calder', handle: '@inescalder', fans: 198000, pic: 'ines', ar: .667, pos: '45% 48%', bio: 'Second-hand first. Knitwear in all weather.', colls: { 'Soft on purpose': ['patch', 'crew', 'blush'], 'Old gold': ['moon', 'lagoon', 'drops'] } },
  { id: 'dax', name: 'Dax Romero', handle: '@daxromero', fans: 341000, pic: 'dax', ar: 1.501, pos: '62% 40%', bio: 'Desk setups, loud shoes, quiet headphones.', colls: { 'Desk, but nice': ['clack', 'halo', 'crane'], 'Out the door': ['rally', 'pack', 'blank'] } },
  { id: 'wren', name: 'Wren Abara', handle: '@wrenabara', fans: 224000, pic: 'wren', ar: .728, pos: '50% 20%', bio: 'Small flat, slow mornings, too many plants.', colls: { 'Sit down': ['butter', 'loaf', 'candle'], 'Kitchen table': ['speckle', 'tomato', 'mug'] } }
];
const EXTRA = { remy: { id: 'remy', name: 'Remy Sol', handle: '@remysol' } };
const C = { ...Object.fromEntries(CREATORS.map(c => [c.id, c])), ...EXTRA };

const POSTS = [
  { id: 'neon', by: 'mika', cat: 'style', ar: .668, t: '12m', likes: 24310, coms: 412, tag: 'dopaminedressing', cap: 'Walked past this wall and had to go home and change.', items: [['stripe', 62, 70]], alt: 'Wide pinstripe trousers mid-stride against a teal wall under a neon sign', talk: [['m1', 'the trousers are doing SO much work'], ['m4', 'where is this wall']] },
  { id: 'livingroom', by: 'wren', cat: 'home', ar: 1.501, fr: 1.15, fx: 40, t: '26m', likes: 9870, coms: 156, tag: 'smallflatclub', cap: 'Moved the sofa forty centimetres. Whole new flat.', items: [['saddle', 42, 74]], alt: 'Bright living room with a tan leather sofa and tall plants', talk: [['m5', 'this is how it starts. next you will paint'], ['m2', 'forty centimetres changed my life too']] },
  { id: 'yellowwall', by: 'juno', cat: 'extras', ar: 1.501, fr: .86, fx: 54, t: '41m', likes: 38120, coms: 702, tag: 'yellowseason', cap: 'Round glasses fix everything. I will not be taking questions.', items: [['rounds', 57, 30]], alt: 'Creator holding round sunglasses in front of a yellow wall', talk: [['m6', 'one question. where from'], ['m3', 'tap the spot, it is right there']] },
  { id: 'facekit', by: 'mika', cat: 'beauty', ar: 1, t: '1h', likes: 17640, coms: 288, tag: 'fiveminuteface', cap: 'Everything I own that survived the clear-out.', items: [['lipstick', 40, 73], ['bronze', 67, 25]], alt: 'Flat lay of brushes, bronzer, mascara and red lipstick on sand', talk: [['m1', 'the lightning bolts though'], ['m5', 'brush routine please']] },
  { id: 'feral', by: 'teo', cat: 'style', ar: .667, t: '1h', likes: 21450, coms: 345, tag: 'thriftflip', cap: 'Leopard is a neutral. Moving on.', items: [['feral', 40, 52], ['rounds', 52, 21]], alt: 'Short-sleeve leopard shirt and round sunglasses on a black background', talk: [['m2', 'correct'], ['m6', 'saying this to my boss tomorrow']] },
  { id: 'desk', by: 'dax', cat: 'tech', ar: 1.632, fr: 1.1, fx: 52, t: '2h', likes: 13290, coms: 231, tag: 'desktour', cap: 'Lights low, headphones on, phone in the other room.', items: [['halo', 41, 64], ['mintpot', 66, 67]], alt: 'Person wearing headphones at a wide monitor in a dark blue room', talk: [['m3', 'phone in the other room is the real tip'], ['m4', 'what lamp is that']] },
  { id: 'pinkwall', by: 'juno', cat: 'style', ar: 1.501, fr: .9, fx: 52, t: '3h', likes: 19980, coms: 267, tag: 'dopaminedressing', cap: 'Friendly from a distance.', items: [['peace', 50, 50]], alt: 'Black cropped tee with a skeleton peace sign against a pink brick wall', talk: [['m1', 'bone to pick with you: sold out in my size'], ['m6', 'ha']] },
  { id: 'bloom', by: 'ines', cat: 'extras', ar: 1, t: '3h', likes: 28770, coms: 519, tag: 'bigshoeenergy', cap: 'They look like a painting and walk like a dare.', items: [['bloom', 46, 62]], alt: 'Blue floral stiletto heels on a white plinth', talk: [['m5', 'walk like a dare, goodbye'], ['m1', 'saved, unsaved, saved again']] },
  { id: 'mint', by: 'teo', cat: 'style', ar: .8, t: '4h', likes: 11200, coms: 143, tag: 'matchingset', cap: 'Same shop, same day, did not plan it.', items: [['minthood', 55, 53]], alt: 'Two friends in mint tops sitting on weathered wooden stairs', talk: [['m4', 'you absolutely planned it']] },
  { id: 'cactus', by: 'wren', cat: 'home', ar: .816, t: '5h', likes: 31240, coms: 610, tag: 'tinyplants', cap: 'Meet Spike. Low maintenance, great posture.', items: [['spike', 50, 62]], alt: 'Small cactus in a terracotta pot on a pink background', talk: [['m2', 'better posture than me'], ['m3', 'mine is called Gary']] },
  { id: 'denimblue', by: 'teo', cat: 'style', ar: .667, t: '6h', likes: 16030, coms: 198, tag: 'thriftflip', cap: 'Blue on blue on blue. Hoodie under denim forever.', items: [['trucker', 70, 62]], alt: 'Laughing person in a denim jacket over a grey hoodie by a blue wall', talk: [['m6', 'this is the only outfit I know how to do']] },
  { id: 'kitchen', by: 'wren', cat: 'home', ar: 1.501, fr: 1, fx: 52, t: '8h', likes: 8420, coms: 97, tag: 'smallflatclub', cap: 'Soup is a two-person job if you talk enough.', items: [['tomato', 50, 78]], alt: 'Two people cooking together with a red enamel pot', talk: [['m5', 'recipe or it did not happen']] },
  { id: 'plum', by: 'mika', cat: 'style', ar: .702, t: '10h', likes: 26660, coms: 374, tag: 'dopaminedressing', cap: 'Purple on purple. The earrings asked to be included.', items: [['plum', 58, 70], ['drops', 61, 38]], alt: 'Off-shoulder plum gown and long earrings against a violet wall', talk: [['m1', 'THE EARRINGS']] },
  { id: 'patch', by: 'ines', cat: 'style', ar: .665, t: '12h', likes: 14350, coms: 162, tag: 'softseason', cap: 'Wore it for the wind, kept it for the photos.', items: [['patch', 40, 40]], alt: 'Caramel and cream diamond knit on a rocky shore', talk: [['m5', 'need this in every colour']] },
  { id: 'lips', by: 'mika', cat: 'beauty', ar: 1.501, fr: 1.05, fx: 38, t: '14h', likes: 12080, coms: 204, tag: 'fiveminuteface', cap: 'Blot, wait, one more layer. That is the whole trick.', items: [['lipstick', 35, 61], ['liner', 62, 26]], alt: 'Close-up of lipstick being applied with a brush', talk: [['m6', 'the liner is so sharp']] },
  { id: 'blush', by: 'ines', cat: 'style', ar: .667, t: '16h', likes: 10470, coms: 118, tag: 'softseason', cap: 'Pink sweatshirt, rusty skip, perfect Sunday.', items: [['blush', 28, 34]], alt: 'Faded pink sweatshirt and ripped jeans by an industrial skip', talk: [['m4', 'the skip is the accessory']] }
];
const POLL = { q: 'Settle this. Your next chair is…', a: ['Butter yellow', 'Deep green'], v: [1840, 1395] };

const LOOPS = [
  { id: 'poppy', by: 'juno', item: 'poppy', views: '1.2M', likes: 88400, cap: 'Does it spin? A test.', pos: '50% 30%', scenes: [['One dress.', '50% 30%', 1.02], ['Look at the belt.', '50% 55%', 1.9], ['It spins.', '50% 90%', 1.5]] },
  { id: 'rally', by: 'dax', item: 'rally', views: '890K', likes: 61200, cap: 'Five colours, one shoe', pos: '70% 70%', scenes: [['Too many colours?', '50% 50%', 1.02], ['Never.', '65% 70%', 1.8], ['Swap the laces.', '30% 35%', 1.9]] },
  { id: 'ember', by: 'teo', item: 'ember', views: '640K', likes: 40900, cap: 'The in-between jacket', pos: '50% 50%', scenes: [['Not cold. Not warm.', '50% 50%', 1.02], ['Light as a shirt.', '45% 30%', 1.8], ['Ribbed cuffs.', '80% 95%', 1.9]] },
  { id: 'dew', by: 'mika', item: 'dew', views: '1.6M', likes: 120300, cap: 'Three drops. That is it.', pos: '55% 60%', scenes: [['Damp skin first.', '50% 40%', 1.02], ['Three drops.', '55% 65%', 2], ['Press, do not rub.', '80% 40%', 1.6]] },
  { id: 'moon', by: 'ines', item: 'moon', views: '410K', likes: 33700, cap: 'How to layer without knots', pos: '50% 60%', scenes: [['Short chain first.', '48% 15%', 1.5], ['Then the moon.', '45% 90%', 1.7], ['No knots.', '50% 50%', 1.02]] },
  { id: 'candle', by: 'wren', item: 'candle', views: '730K', likes: 52800, cap: 'Ten seconds of calm', pos: '45% 50%', scenes: [['Stop scrolling.', '50% 50%', 1.02], ['Breathe in.', '40% 40%', 1.8], ['Okay, carry on.', '70% 90%', 1.6]] },
  { id: 'teo', by: 'teo', item: 'rider', views: '980K', likes: 74500, cap: 'Break in a leather jacket', pos: '45% 48%', scenes: [['Day one: stiff.', '45% 30%', 1.02], ['Wear it on the sofa.', '40% 60%', 1.7], ['Day thirty.', '45% 10%', 1.8]] }
];

const LOOKS = [
  { id: 'milan', name: 'Blue morning', by: 'juno', ar: .667, fr: .8, fy: 85, items: [['overcast', 34, 62], ['beltbag', 40, 49], ['chalk', 70, 88]], alt: 'Long blue coat, pink belt bag and white boots in a cathedral square with pigeons' },
  { id: 'room', name: 'Reading corner', by: 'wren', ar: 1.134, fr: 1.134, items: [['butter', 51, 62], ['arc', 38, 24], ['print', 53, 37]], alt: 'Yellow armchair, brass lamp and abstract print in a grey room' },
  { id: 'olive', name: 'Utility day', by: 'ines', ar: .667, fr: .84, fy: 25, items: [['olive', 40, 60], ['beanie', 56, 21], ['crew', 54, 78]], alt: 'Olive field jacket and black beanie against a concrete wall' }
];

const TAGS = [['yellowseason', 150], ['desktour', 60], ['thriftflip', 105], ['tinyplants', 75], ['dopaminedressing', 90], ['fiveminuteface', 55], ['smallflatclub', 130], ['softseason', 70]];
const RANK = [['rally', 38], ['spike', 31], ['dew', 27], ['clack', 19], ['sorbet', 16]];
const MEMBERS = { m1: 'Priya', m2: 'Kofi', m3: 'Andre', m4: 'Finn', m5: 'Lotte', m6: 'Saoirse' };
const TALK = [
  { by: 'm3', pic: 'pack', ar: .667, item: 'pack', text: 'Four months of trains and it still looks new. The front pocket is smaller than it looks, that is my only moan.', re: 214, alt: 'Navy backpack against a pale wall' },
  { by: 'm1', text: 'Does the Mint Pot come with the plant or do I need to find one?', reply: ['m5', 'With the plant! Mine arrived with a little care card and a baby one growing on the side.'], pic: 'mintpot', ar: 1.503, item: 'mintpot', re: 96, alt: 'Aloe plant in a mint-green pot' },
  { by: 'm5', pic: 'mug', ar: 1.501, item: 'mug', text: 'It is just a mug. It is also the only one I use now.', re: 377, alt: 'White mug on a white table' },
  { by: 'm6', pic: 'lagoon', ar: .787, item: 'lagoon', text: 'Darker in person than on my phone. Kept it anyway, and it fits a paperback.', re: 158, alt: 'Teal leather satchel beside a plant' },
  { by: 'm4', pic: 'beanie', ar: 1.501, item: 'beanie', text: 'Packed for three days. Wore the beanie for all of them, once indoors.', re: 141, alt: 'Folded knits, jeans, a rust beanie and yellow tulips on a bed' },
  { by: 'm2', pic: 'liner', ar: 1.333, item: 'liner', text: 'Survived a wedding, a cry and a taxi. In that order.', re: 402, alt: 'Black liquid liner and a drawn heart on pink' }
];
const EVENTS = [
  { id: 'ev1', dow: 6, h: 18, name: 'Curl class with Mika', by: 'mika', pic: 'upbeauty', what: 'Beauty' },
  { id: 'ev2', dow: 0, h: 11, name: 'Throwing plates, politely', by: 'wren', pic: 'upplates', what: 'Home' },
  { id: 'ev3', dow: 2, h: 20, name: 'Light your desk like a film', by: 'dax', pic: 'uptech', what: 'Tech' },
  { id: 'ev4', dow: 4, h: 19, name: 'One rail, every colour', by: 'ines', pic: 'uprack', what: 'Style' }
];
const CHAT = [['m1', 'that jacket has been three jackets'], ['m4', 'show the lining again'], ['m6', 'adding to bag as we speak'], ['m2', 'do you ship the chaos too'], ['m5', 'the stitching!!'], ['m3', 'first time here, hi all'], ['m1', 'can you do a denim one next'], ['m4', 'okay the yellow panel is genius'], ['m5', 'who else is watching from bed'], ['m2', 'pinned item just changed, quick']];

/* ---------- Helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const money = n => '$' + n.toLocaleString('en-US');
const short = n => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.0', '') + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'K' : n >= 1e3 ? (n / 1e3).toFixed(1).replace('.0', '') + 'K' : String(n);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const catName = id => (CATS.find(c => c.id === id) || {}).name;
const ava = (id, s = 36) => `<img class="ava" src="assets/img/a-${id === 'remy' ? 'live' : id}.webp" alt="" width="${s}" height="${s}" loading="lazy">`;
const pic = (n, alt, sizes, w = 1120) => `<img src="assets/img/${n}-560.webp" ${w ? `srcset="assets/img/${n}-560.webp 560w, assets/img/${n}-${w}.webp 1000w" sizes="${sizes}"` : ''} alt="${esc(alt)}" loading="lazy" decoding="async">`;
// Map a point on the full photo (percent) to the visible crop of a cover-fitted frame.
function at(x, y, ar, fr = ar, fx = 50, fy = 50) {
  if (fr < ar) { const k = fr / ar, off = (1 - k) * fx / 100; x = (x / 100 - off) / k * 100; }
  else if (fr > ar) { const k = ar / fr, off = (1 - k) * fy / 100; y = (y / 100 - off) / k * 100; }
  return `left:${x.toFixed(1)}%;top:${y.toFixed(1)}%`;
}
const tile = p => `<span class="tile ${p.kind}" style="--bg:${COLORS[p.bg]}"><img src="${p.img}" alt="" loading="lazy" decoding="async"></span>`;
const spot = (id, style) => { const p = P[id]; const l = parseFloat(style.slice(5)); return `<button class="tag ${l > 50 ? 'flip' : ''}" type="button" style="${style}" data-product="${id}"><i class="dot"></i><span>${p.name}<b>${money(p.price)}</b></span></button>`; };

/* ---------- State ---------- */
const KEY = 'spotto-v1';
const blank = () => ({ bag: [], saved: [], liked: [], follow: [], remind: [], taste: {}, vote: null, same: [], coms: {}, shop: null });
let S = blank();
try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { /* storage unavailable: keep going in memory */ }
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* same */ } };
const has = (k, id) => S[k].includes(id);
const flip = (k, id) => { const on = !has(k, id); S[k] = on ? [...S[k], id] : S[k].filter(x => x !== id); persist(); return on; };
const learn = (cat, n) => { S.taste[cat] = Math.max(0, (S.taste[cat] || 0) + n); persist(); };

const toastBox = $('#toasts');
function toast(html, act) {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<span>${html}</span>`;
  if (act) { const b = document.createElement('button'); b.type = 'button'; b.textContent = act[0]; b.onclick = () => { act[1](); t.remove(); }; t.append(b); }
  const box = toastBox, host = $$('dialog[open]').pop() || document.body; host.append(box);
  while (box.children.length > 1) box.firstChild.remove();
  box.append(t); setTimeout(() => t.remove(), act ? 5000 : 3200);
}
function counts() {
  const n = { bag: S.bag.reduce((a, l) => a + l.q, 0), saved: S.saved.length };
  $$('[data-count]').forEach(e => { const v = n[e.dataset.count]; if (e.textContent && +e.textContent !== v && v) { e.classList.remove('bump'); void e.offsetWidth; e.classList.add('bump'); } e.textContent = v || ''; e.hidden = !v; });
  $$('[data-open=bag]').forEach(b => b.setAttribute('aria-label', `Shopping bag, ${n.bag} ${n.bag === 1 ? 'item' : 'items'}`));
  $$('.tool-saved').forEach(b => b.setAttribute('aria-label', `Wishlist, ${n.saved} saved`));
}
function syncButtons(root = document) {
  $$('[data-save]', root).forEach(b => { const on = has('saved', b.dataset.save); b.setAttribute('aria-pressed', on); if (b.dataset.words) b.lastChild.textContent = on ? 'Saved' : 'Save'; });
  $$('[data-like]', root).forEach(b => { const on = has('liked', b.dataset.like); b.setAttribute('aria-pressed', on); const n = $('span', b); if (n) n.textContent = short(+b.dataset.n + (on ? 1 : 0)); });
  $$('[data-follow]', root).forEach(b => { const on = has('follow', b.dataset.follow); b.setAttribute('aria-pressed', on); b.textContent = on ? 'Following' : 'Follow'; b.setAttribute('aria-label', `${on ? 'Following' : 'Follow'} ${C[b.dataset.follow].name}`); });
}
function addToBag(id, opt) {
  const p = P[id]; opt = opt || p.opts[0];
  const l = S.bag.find(x => x.id === id && x.o === opt); l ? l.q++ : S.bag.push({ id, o: opt, q: 1 });
  learn(p.cat, 2); persist(); counts();
  if ($('#dlg-bag').open) renderBag(); else toast(`${esc(p.name)} is in your bag`, ['View bag', () => open('bag')]);
}

/* ---------- Dialogs ---------- */
let opener = null;
function open(name) {
  const d = $('#dlg-' + name); if (!d || d.open) return;
  if (['menu', 'search', 'bag', 'saved', 'profile'].includes(name)) $$('dialog[open]').forEach(x => x.close());
  toastBox.replaceChildren();
  if (!$('dialog[open]')) opener = document.activeElement;
  ({ bag: renderBag, saved: renderSaved, profile: renderProfile, search: () => renderSearch('') }[name] || (() => {}))();
  d.showModal(); d.scrollTop = 0;
  if (name === 'search') { $('#searchInput').value = ''; $('#searchInput').focus(); }
}
$$('dialog').forEach(d => {
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.addEventListener('close', () => { if (!toastBox.isConnected || d.contains(toastBox)) document.body.append(toastBox); if (d.id === 'dlg-player') stopPlayer(); if (!$('dialog[open]') && opener && opener.isConnected) opener.focus({ preventScroll: true }); });
});
const xBtn = '<button class="round close" type="button" data-close aria-label="Close">' + ic('x') + '</button>';

function quickView(id) {
  const p = P[id], seen = POSTS.filter(o => o.items.some(i => i[0] === id)).slice(0, 3), by = CREATORS.find(c => Object.values(c.colls).flat().includes(id));
  const d = $('#dlg-quick');
  d.innerHTML = `${xBtn}<div class="q-pic">${tile(p)}</div><div class="q-body">
    <p class="q-by">${esc(p.seller)}</p><h2 id="q-name">${p.name}</h2><p class="price">${money(p.price)}</p><p>${p.blurb}</p>
    <fieldset class="opts"><legend>${p.opts === SIZES.wear || p.opts === SIZES.shoe ? 'Size' : 'Option'}</legend>${p.opts.map((o, i) => `<label><input type="radio" name="opt" value="${o}" ${i === (p.opts.length > 3 ? 2 : 0) ? 'checked' : ''}><span>${o}</span></label>`).join('')}</fieldset>
    <div class="q-act"><button class="btn btn-cobalt" type="button" data-qadd="${id}">Add to bag</button><button class="btn btn-ghost" type="button" data-save="${id}" data-words="1">${ic('save')}<span>Save</span></button></div>
    ${by ? `<button class="q-from" type="button" data-store="${by.id}">${ava(by.id, 40)}<span>In ${by.name}’s storefront</span>${ic('right')}</button>` : ''}
    ${seen.length ? `<div class="q-seen"><h3>Spotted in</h3>${seen.map(o => `<button type="button" data-thread="${o.id}" aria-label="Open post by ${C[o.by].name}"><img src="assets/img/${o.id}-560.webp" alt="" loading="lazy"></button>`).join('')}</div>` : ''}</div>`;
  $$('dialog[open]').forEach(x => { if (x.id !== 'dlg-player') x.close(); });
  if (!d.open) { if (!$('dialog[open]')) opener = document.activeElement; d.showModal(); }
  d.scrollTop = 0; syncButtons(d);
}

function renderBag() {
  const sum = S.bag.reduce((a, l) => a + P[l.id].price * l.q, 0);
  $('#dlg-bag').innerHTML = `${xBtn}<h2 id="bag-h">Your bag</h2>${S.bag.length ? `<ul class="lines">${S.bag.map((l, i) => { const p = P[l.id]; return `<li><button type="button" class="thumb" data-product="${p.id}" aria-label="View ${p.name}">${tile(p)}</button><div><h3>${p.name}</h3><p>${l.o}</p><div class="qty"><button type="button" data-q="-1" data-i="${i}" aria-label="One fewer ${p.name}">${ic('minus')}</button><span>${l.q}</span><button type="button" data-q="1" data-i="${i}" aria-label="One more ${p.name}">${ic('plus')}</button></div></div><b>${money(p.price * l.q)}</b></li>`; }).join('')}</ul>
    <div class="total"><p><span>Subtotal</span><b>${money(sum)}</b></p><button class="btn btn-cobalt" type="button" id="checkout">Go to checkout</button><p class="msg" id="coMsg" role="status"></p></div>`
    : `<div class="empty"><span class="big-eyes" aria-hidden="true"><i class="eye"><b></b></i><i class="eye"><b></b></i></span><p>Nothing in here yet. The feed can fix that.</p><a class="btn btn-lime" href="#discover">Find something</a></div>`}`;
}
function renderSaved() {
  $('#dlg-saved').innerHTML = `${xBtn}<h2 id="saved-h">Wishlist</h2>${S.saved.length ? `<div class="saved-grid">${[...S.saved].reverse().map(id => { const p = P[id]; return `<div><button type="button" class="thumb" data-product="${id}" aria-label="View ${p.name}">${tile(p)}</button><h3>${p.name}</h3><p>${money(p.price)}</p><div class="row"><button class="btn btn-small btn-ink" type="button" data-add="${id}">Add to bag</button><button class="round" type="button" data-save="${id}" aria-pressed="true" aria-label="Remove ${p.name} from wishlist">${ic('save')}</button></div></div>`; }).join('')}</div>`
    : `<div class="empty"><span class="big-eyes" aria-hidden="true"><i class="eye"><b></b></i><i class="eye"><b></b></i></span><p>Tap the bookmark on anything you want to come back to.</p><a class="btn btn-lime" href="#shop">See the sticker wall</a></div>`}`;
}
function topTaste() { return Object.entries(S.taste).filter(t => t[1] > 0).sort((a, b) => b[1] - a[1]); }
function renderProfile() {
  const t = topTaste(), max = t.length ? t[0][1] : 1;
  $('#dlg-profile').innerHTML = `${xBtn}<h2 id="pro-h">Hi, guest</h2><p class="muted">This is a demo profile. It lives in this browser and nowhere else.</p>
    <dl class="stats"><div><dt>Liked</dt><dd>${S.liked.length}</dd></div><div><dt>Saved</dt><dd>${S.saved.length}</dd></div><div><dt>Following</dt><dd>${S.follow.length}</dd></div></dl>
    <h3 class="sub-h">Your taste so far</h3>${t.length ? `<ul class="taste">${t.map(([c, n]) => `<li><span>${catName(c)}</span><i style="width:${Math.round(n / max * 100)}%"></i></li>`).join('')}</ul>` : '<p class="muted">Like, save or bag something and it shows up here.</p>'}
    ${S.follow.length ? `<h3 class="sub-h">Following</h3><ul class="follow-list">${S.follow.map(id => `<li>${ava(id, 44)}<span>${C[id].name}</span><button class="btn btn-small btn-follow" type="button" data-follow="${id}">Follow</button></li>`).join('')}</ul>` : ''}
    <button class="btn btn-ghost" type="button" id="resetDemo">Reset demo</button>`;
  syncButtons($('#dlg-profile'));
}
const KW = { joggers: 'yellow tracksuit', butter: 'yellow chair', soleil: 'yellow', hoodie: 'yellow tracksuit', poppy: 'red', tomato: 'red kitchen', lipstick: 'red makeup', clack: 'desk', crane: 'desk light', halo: 'desk', lagoon: 'teal blue', trucker: 'denim blue', overcast: 'blue', spike: 'plant green', mintpot: 'plant green', moss: 'green water bottle', plum: 'purple dress' };
function renderSearch(q) {
  const out = $('#searchOut'); q = q.trim().toLowerCase().replace(/^[#@]/, '');
  if (!q) { out.innerHTML = `<h3 class="sub-h">People are looking for</h3><div class="pills">${['yellow', 'desk', 'jacket', 'red', 'plant', 'audio'].map(w => `<button type="button" class="pill" data-q-word="${w}">${w}</button>`).join('')}</div><h3 class="sub-h">Most saved</h3><div class="find-grid">${[...PRODUCTS].sort((a, b) => b.saves - a.saves).slice(0, 6).map(find).join('')}</div>`; return; }
  const words = q.split(/\s+/), hit = s => words.every(w => s.toLowerCase().includes(w));
  const pr = PRODUCTS.filter(p => hit([p.name, p.seller, p.blurb, catName(p.cat), p.opts.join(' '), KW[p.id] || '', POSTS.filter(o => o.items.some(i => i[0] === p.id)).map(o => o.tag + ' ' + o.alt).join(' ')].join(' ')));
  const cr = CREATORS.filter(c => hit(c.name + ' ' + c.handle + ' ' + c.bio + ' ' + Object.keys(c.colls).join(' '))), tg = TAGS.filter(t => hit(t[0]));
  out.innerHTML = pr.length + cr.length + tg.length ? `
    ${cr.length ? `<h3 class="sub-h">People</h3><div class="find-people">${cr.map(c => `<button type="button" data-store="${c.id}">${ava(c.id, 48)}<span><b>${c.name}</b>${c.handle}</span></button>`).join('')}</div>` : ''}
    ${tg.length ? `<h3 class="sub-h">Tags</h3><div class="pills">${tg.map(t => `<button type="button" class="pill" data-tag="${t[0]}">#${t[0]}</button>`).join('')}</div>` : ''}
    ${pr.length ? `<h3 class="sub-h">${pr.length} ${pr.length === 1 ? 'find' : 'finds'}</h3><div class="find-grid">${pr.map(find).join('')}</div>` : ''}`
    : `<div class="empty"><span class="big-eyes" aria-hidden="true"><i class="eye"><b></b></i><i class="eye"><b></b></i></span><p>Nothing spotted for “${esc(q)}”. Try a colour, a room or a person.</p></div>`;
}
const find = p => `<button type="button" class="find" data-product="${p.id}">${tile(p)}<span>${p.name}<b>${money(p.price)}</b></span></button>`;

function openStore(id) {
  const c = C[id], d = $('#dlg-store');
  d.innerHTML = `${xBtn}<header><img src="assets/img/${c.pic}-560.webp" alt="Portrait of ${c.name}" style="object-position:${c.pos}"><div><p>${c.handle}</p><h2 id="st-name">${c.name}</h2><p>${c.bio}</p><p><b>${short(c.fans)}</b> followers</p><button class="btn btn-lime btn-follow" type="button" data-follow="${id}">Follow</button></div></header>
  ${Object.entries(c.colls).map(([n, ids]) => `<section><h3>${n}</h3><div class="st-row">${ids.map(i => { const p = P[i]; return `<div><button class="thumb" type="button" data-product="${i}" aria-label="View ${p.name}">${tile(p)}</button><p>${p.name}<b>${money(p.price)}</b></p><button class="btn btn-small btn-ink" type="button" data-add="${i}">Add to bag</button></div>`; }).join('')}</div></section>`).join('')}`;
  $$('dialog[open]').forEach(x => x.close()); opener = opener || document.activeElement; d.showModal(); d.scrollTop = 0; syncButtons(d);
}
function openThread(id) {
  const o = POSTS.find(x => x.id === id), d = $('#dlg-thread'), mine = S.coms[id] || [];
  d.innerHTML = `${xBtn}<div class="th-pic" style="aspect-ratio:${o.ar}">${pic(o.id, o.alt, '50vw')}${o.items.map(([i, x, y]) => spot(i, at(x, y, o.ar))).join('')}</div>
   <div class="th-side"><button class="by" type="button" data-store="${o.by}">${ava(o.by, 44)}<span><b id="th-name">${C[o.by].name}</b>${C[o.by].handle}</span></button><p class="th-cap">${o.cap} <button class="hash" type="button" data-tag="${o.tag}">#${o.tag}</button></p>
   <ul class="coms">${o.talk.map(([m, t]) => `<li>${ava(m, 34)}<p><b>${MEMBERS[m]}</b>${t}</p></li>`).join('')}${mine.map(t => `<li><span class="me-ava" aria-hidden="true">you</span><p><b>You</b>${esc(t)}</p></li>`).join('')}</ul>
   <form class="com-form" data-com="${id}" autocomplete="off"><label class="vh" for="comIn">Add a comment</label><input id="comIn" maxlength="120" placeholder="Add a comment"><button class="btn btn-ink btn-small" type="submit">Post</button></form></div>`;
  $$('dialog[open]').forEach(x => x.close()); opener = opener || document.activeElement; d.showModal(); d.scrollTop = 0;
}

/* ---------- Hero ---------- */
const REEL = ['rally', 'sorbet', 'butter', 'moss', 'drops', 'clack']; let reelI = 0;
function reelTo(i) {
  reelI = i; const strip = $('.reel-strip'), n = i % REEL.length, p = P[REEL[n]];
  strip.style.transition = ''; strip.style.transform = `translateY(${-i * 100}%)`;
  $('#heroReelTag').innerHTML = `${p.name} <b>${money(p.price)}</b>`; $('#heroReel').dataset.product = p.id;
  if (i >= REEL.length) setTimeout(() => { strip.style.transition = 'none'; strip.style.transform = `translateY(${-(i % REEL.length) * 100}%)`; reelI = i % REEL.length; }, 700);
}
function hero() {
  $('.reel-strip').innerHTML = [...REEL, REEL[0]].map(id => `<span style="background:${COLORS[P[id].bg]}"><img src="${P[id].img}" alt=""></span>`).join('');
  reelTo(0);
  if (!calm.matches) setInterval(() => { if (!document.hidden && scrollY < innerHeight && !$('dialog[open]')) reelTo(reelI + 1); }, 2400);
}

/* ---------- Trending ---------- */
function trending() {
  $('#hotCats').innerHTML = CATS.slice(1).map(c => `<button type="button" data-cat-go="${c.id}">${tile({ kind: 'cut', bg: c.bg, img: `assets/cut/${c.pic}.webp` })}${c.name}</button>`).join('');
  $('#rankList').innerHTML = RANK.map(([id, up]) => { const p = P[id]; return `<li><button type="button" class="rk" data-product="${id}">${tile(p)}<span class="rk-n"><b>${p.name}</b>${p.seller}</span><span class="rk-up">${up}% more saves</span><span class="rk-p">${money(p.price)}</span></button><button class="round" type="button" data-save="${id}" aria-label="Save ${p.name}">${ic('save')}</button></li>`; }).join('');
  $('#tagCloud').innerHTML = TAGS.map(([t, w]) => `<button type="button" data-tag="${t}" style="--w:${w}%">#${t}</button>`).join('');
  $('#newFinds').innerHTML = ['drift', 'speckle'].map(id => `<button type="button" data-product="${id}">${tile(P[id])}<span>${P[id].name}<b>${money(P[id].price)}</b></span></button>`).join('');
  $('#peopleList').innerHTML = ['juno', 'dax', 'mika', 'teo'].map(id => `<li><button type="button" class="by" data-store="${id}">${ava(id, 56)}<span><b>${C[id].name}</b>${short(C[id].fans)} followers</span></button><button class="btn btn-small btn-follow" type="button" data-follow="${id}">Follow</button></li>`).join('');
}

/* ---------- Feed ---------- */
const TABS = [['you', 'For you'], ['following', 'Following'], ...CATS.slice(1).map(c => [c.id, c.name])];
let tab = 'you', tagF = null, shown = 9, cols = 0;
function feedList() {
  if (tagF) return POSTS.filter(o => o.tag === tagF);
  if (tab === 'following') return POSTS.filter(o => has('follow', o.by));
  if (tab !== 'you') return POSTS.filter(o => o.cat === tab || o.items.some(i => P[i[0]].cat === tab));
  const t = S.taste; return POSTS.map((o, i) => [o, i - Math.min(8, (t[o.cat] || 0) * 1.5) - (has('follow', o.by) ? 2 : 0)]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
}
function postCard(o) {
  const fr = o.fr || o.ar, c = C[o.by];
  return `<article class="post" data-post="${o.id}">
    <div class="post-pic" style="aspect-ratio:${fr}"><button type="button" class="post-open" data-thread="${o.id}" aria-label="Open post by ${c.name}">${pic(o.id, o.alt, '(max-width:640px) 94vw, (max-width:1100px) 46vw, 30vw').replace('<img', `<img style="object-position:${o.fx || 50}% 50%"`)}</button>
      ${o.items.map(([i, x, y]) => spot(i, at(x, y, o.ar, fr, o.fx))).join('')}<span class="pop" aria-hidden="true">${ic('heart')}</span></div>
    <div class="post-by"><button type="button" class="by" data-store="${o.by}">${ava(o.by, 38)}<span><b>${c.name}</b>${c.handle}, ${o.t}</span></button><button class="btn btn-small btn-follow" type="button" data-follow="${o.by}">Follow</button></div>
    <p class="post-cap">${o.cap} <button class="hash" type="button" data-tag="${o.tag}">#${o.tag}</button></p>
    <div class="post-act"><button type="button" class="act like" data-like="${o.id}" data-cat="${o.cat}" data-n="${o.likes}" aria-label="Like this post">${ic('heart')}<span></span></button><button type="button" class="act" data-thread="${o.id}" aria-label="${o.coms} comments">${ic('chat')}<span>${o.coms + (S.coms[o.id] || []).length}</span></button><button type="button" class="act" data-share="${o.id}" aria-label="Copy a link to this post">${ic('share')}</button><button type="button" class="shop-it" aria-expanded="false" aria-controls="sh-${o.id}">Shop this post</button></div>
    <div class="post-shop" id="sh-${o.id}" hidden>${o.items.map(([i]) => { const p = P[i]; return `<div><button type="button" class="thumb" data-product="${i}" aria-label="View ${p.name}">${tile(p)}</button><p>${p.name}<b>${money(p.price)}</b></p><button type="button" class="round" data-save="${i}" aria-label="Save ${p.name}">${ic('save')}</button><button type="button" class="round round-add" data-add="${i}" aria-label="Add ${p.name} to bag">${ic('plus')}</button></div>`; }).join('')}</div>
  </article>`;
}
function pollCard() {
  const v = POLL.v.map((n, i) => n + (S.vote === i ? 1 : 0)), sum = v[0] + v[1];
  return `<article class="poll"><p>${ava('wren', 38)} Wren is asking</p><h3>${POLL.q}</h3><div>${POLL.a.map((a, i) => { const pc = Math.round(v[i] / sum * 100); return `<button type="button" data-vote="${i}" aria-pressed="${S.vote === i}" style="--pc:${S.vote === null ? 0 : pc}%"><img src="assets/cut/${i ? 'loaf' : 'butter'}.webp" alt=""><span>${a}</span>${S.vote === null ? '' : `<b>${pc}%</b>`}</button>`; }).join('')}</div>${S.vote === null ? '' : `<p class="muted">${sum.toLocaleString('en-US')} sample votes</p>`}</article>`;
}
function renderFeed(anim) {
  const list = feedList(), vis = list.slice(0, shown), m = $('#masonry');
  $('#feedTabs').innerHTML = (tagF ? `<button type="button" class="pill on" data-tagoff aria-pressed="true">#${tagF} ${ic('x')}<span class="vh">Clear tag</span></button>` : '') + TABS.map(([id, n]) => `<button type="button" class="pill" data-tab="${id}" aria-pressed="${!tagF && tab === id}">${n}</button>`).join('');
  const t = topTaste()[0];
  $('#feedNote').textContent = tagF ? `${list.length} ${list.length === 1 ? 'post' : 'posts'} tagged #${tagF}` : tab === 'you' ? (t ? `Leaning towards ${catName(t[0]).toLowerCase()}, because of what you liked.` : 'A bit of everything until we know you better.') : tab === 'following' ? (S.follow.length ? `${list.length} ${list.length === 1 ? 'post' : 'posts'} from people you follow` : '') : `${list.length} ${list.length === 1 ? 'post' : 'posts'} in ${catName(tab).toLowerCase()}`;
  cols = columns();
  if (!list.length) m.innerHTML = `<div class="empty"><span class="big-eyes" aria-hidden="true"><i class="eye"><b></b></i><i class="eye"><b></b></i></span><p>Follow someone and their posts land here.</p><div class="empty-people">${['juno', 'teo', 'wren'].map(id => `<button type="button" class="btn btn-ink btn-follow" data-follow="${id}" data-feedfollow>Follow</button>`).join('')}</div></div>`;
  else {
    const h = Array(cols).fill(0).map((_, i) => i === 1 ? .08 : 0), out = h.map(() => []);
    const cards = vis.map(o => ({ h: 1 / (o.fr || o.ar) + .46, html: () => postCard(o) }));
    if (tab === 'you' && !tagF) cards.splice(Math.min(4, cards.length), 0, { h: .92, html: pollCard });
    cards.forEach(c => { const k = h.indexOf(Math.min(...h)); h[k] += c.h; out[k].push(c.html()); });
    m.innerHTML = out.map(c => `<div>${c.join('')}</div>`).join('');
  }
  m.classList.toggle('no-spots', !$('#tagToggle').checked);
  $('#feedMore').parentElement.hidden = shown >= list.length;
  if (!list.length) $$('.empty-people .btn', m).forEach(b => b.dataset.full = '1');
  syncButtons(m); if (!list.length) $$('.empty-people .btn', m).forEach(b => b.textContent = 'Follow ' + C[b.dataset.follow].name.split(' ')[0]);
  if (anim && !calm.matches) $$('.post, .poll', m).forEach((e, i) => e.animate([{ opacity: 0, transform: 'translateY(24px) scale(.97)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(i, 8) * 35, easing: 'cubic-bezier(.2,.9,.3,1.1)', fill: 'backwards' }));
}
const columns = () => { const w = innerWidth; return w < 640 ? 1 : w < 1000 ? 2 : w < 1500 ? 3 : 4; };
function goTag(t) { tagF = t; tab = 'you'; shown = 9; $$('dialog[open]').forEach(x => x.close()); renderFeed(true); toFeed(true); }
// The filter bar is sticky, so measure from the note below it. Without this a short tab leaves people past the end of the feed.
function toFeed(always) { const top = $('#feedNote').getBoundingClientRect().top, want = $('.feed-bar').offsetHeight + $('.bar').offsetHeight; if (always || top < want) scrollTo({ top: scrollY + top - want, behavior: always && !calm.matches ? 'smooth' : 'instant' }); }

/* ---------- Loops ---------- */
function loops() {
  $('#loopRail').innerHTML = LOOPS.map((l, i) => { const p = P[l.item]; return `<button type="button" class="loop" data-loop="${i}" aria-label="Play loop: ${l.cap} by ${C[l.by].name}, featuring ${p.name}, ${money(p.price)}">
    ${pic(l.id, '', '300px').replace('<img', `<img style="object-position:${l.pos}"`)}<span class="lp-bar"><i></i></span><span class="lp-top">${ic('play')}${l.views}</span><span class="lp-cap">${l.cap}</span>
    <span class="lp-item">${tile(p)}<span>${p.name}<b>${money(p.price)}</b></span></span><span class="lp-by">${ava(l.by, 28)}${C[l.by].handle}</span></button>`; }).join('');
  $$('.loops [data-scroll]').forEach(b => b.onclick = () => $('#loopRail').scrollBy({ left: b.dataset.scroll * 560, behavior: calm.matches ? 'auto' : 'smooth' }));
}
const pl = { i: 0, s: 0, t: 0, on: false, raf: 0, last: 0 }, SCENE = 3000;
function openPlayer(i, dir) {
  const d = $('#dlg-player'); pl.i = (i + LOOPS.length) % LOOPS.length; const l = LOOPS[pl.i], p = P[l.item], c = C[l.by];
  d.innerHTML = `<div class="pl-stage"><div class="pl-frame">${l.scenes.map((s, k) => `<img src="assets/img/${l.id}-1120.webp" alt="${k ? '' : esc(l.cap)}" style="object-position:${s[1]};transform-origin:${s[1]};--z:${s[2]}">`).join('')}</div>
    <div class="pl-bars" aria-hidden="true">${l.scenes.map(() => '<i><b></b></i>').join('')}</div><p class="pl-text" aria-live="off"></p>
    <button type="button" class="pl-hit" data-pl="toggle" aria-label="Pause"></button><span class="pl-state" aria-hidden="true">${ic('play')}</span>
    <div class="pl-act"><button type="button" class="act like" data-like="loop-${l.id}" data-cat="${p.cat}" data-n="${l.likes}" aria-label="Like this loop">${ic('heart')}<span></span></button><button type="button" class="act" data-save="${p.id}" aria-label="Save ${p.name}">${ic('save')}</button><button type="button" class="act" data-pl="toggle" aria-label="Pause or play">${ic('pause')}</button></div></div>
   <div class="pl-side"><button type="button" class="by" data-store="${l.by}">${ava(l.by, 48)}<span><b>${c.name}</b>${c.handle}</span></button><h2>${l.cap}</h2>
    <div class="pl-item"><button class="thumb" type="button" data-product="${p.id}" aria-label="View ${p.name}">${tile(p)}</button><div><h3>${p.name}</h3><p class="price">${money(p.price)}</p><p class="blurb">${p.blurb}</p></div></div>
    <div class="q-act"><button class="btn btn-lime" type="button" data-add="${p.id}">Shop now</button><button class="btn btn-ghost" type="button" data-product="${p.id}">See details</button></div>
    <p class="fine">Animated preview made from stills. No audio.</p></div>
   <button type="button" class="round pl-prev" data-pl="prev" aria-label="Previous loop">${ic('left')}</button><button type="button" class="round pl-next" data-pl="next" aria-label="Next loop">${ic('right')}</button>${xBtn}`;
  if (!d.open) { opener = document.activeElement; d.showModal(); } else $(`.pl-${dir || 'next'}`, d).focus({ preventScroll: true });
  syncButtons(d); scene(0); cancelAnimationFrame(pl.raf); pl.on = !calm.matches; pl.last = 0; d.classList.toggle('paused', !pl.on); if (pl.on) pl.raf = requestAnimationFrame(tick);
}
function scene(k) { pl.s = k; pl.t = 0; const d = $('#dlg-player'), l = LOOPS[pl.i]; $$('.pl-frame img', d).forEach((m, j) => { m.classList.remove('on'); if (j === k) { void m.offsetWidth; m.classList.add('on'); } }); $('.pl-text', d).textContent = l.scenes[k][0]; $$('.pl-bars b', d).forEach((b, j) => b.style.transform = `scaleX(${j < k ? 1 : 0})`); }
function tick(now) {
  if (!pl.on) return; if (pl.last) pl.t += Math.min(now - pl.last, 100); pl.last = now;
  const b = $$('#dlg-player .pl-bars b')[pl.s]; if (b) b.style.transform = `scaleX(${Math.min(1, pl.t / SCENE)})`;
  if (pl.t >= SCENE) scene((pl.s + 1) % LOOPS[pl.i].scenes.length);
  pl.raf = requestAnimationFrame(tick);
}
function togglePlayer() { pl.on = !pl.on; pl.last = 0; $('#dlg-player').classList.toggle('paused', !pl.on); $('#dlg-player .pl-hit').setAttribute('aria-label', pl.on ? 'Pause' : 'Play'); cancelAnimationFrame(pl.raf); if (pl.on) pl.raf = requestAnimationFrame(tick); }
function stopPlayer() { pl.on = false; cancelAnimationFrame(pl.raf); }

/* ---------- Creators ---------- */
function creators() {
  $('#creatorRow').innerHTML = CREATORS.map((c, i) => `<article class="cr ${i === 2 ? 'on' : ''}" data-cr="${i}">
    <img class="cr-pic" src="assets/img/${c.pic}-1120.webp" srcset="assets/img/${c.pic}-560.webp 560w, assets/img/${c.pic}-1120.webp 1000w" sizes="(max-width:900px) 84vw, 44vw" alt="Portrait of ${c.name}, a fictional creator" loading="lazy" style="object-position:${c.pos}">
    <button type="button" class="cr-tab" aria-expanded="${i === 2}" aria-controls="cr-${c.id}"><span>${c.name}</span></button>
    <div class="cr-body" id="cr-${c.id}"><div class="cr-id"><h3>${c.name}</h3><p>${c.handle}</p></div><p class="cr-bio">${c.bio}</p><p class="cr-fans"><b>${short(c.fans)}</b> followers</p>
      <div class="cr-coll"><p>${Object.keys(c.colls)[0]}</p><div>${Object.values(c.colls)[0].map(id => `<button type="button" class="thumb" data-product="${id}" aria-label="View ${P[id].name}">${tile(P[id])}</button>`).join('')}</div></div>
      <div class="cr-act"><button class="btn btn-lime btn-follow" type="button" data-follow="${c.id}">Follow</button><button class="btn btn-paper" type="button" data-store="${c.id}">Visit storefront</button></div></div></article>`).join('');
}
function pickCreator(i) { $$('.cr').forEach((e, k) => { e.classList.toggle('on', k === i); $('.cr-tab', e).setAttribute('aria-expanded', k === i); }); }

/* ---------- Looks ---------- */
let lookI = 0;
function look() {
  const l = LOOKS[lookI], sum = l.items.reduce((a, i) => a + P[i[0]].price, 0);
  $('#lookTabs').innerHTML = LOOKS.map((k, i) => `<button type="button" data-look="${i}" aria-pressed="${i === lookI}"><img src="assets/img/${k.id}-560.webp" alt="" loading="lazy" style="object-position:50% ${k.fy || 50}%"><span>${k.name}</span></button>`).join('');
  $('#lookPic').style.aspectRatio = l.fr;
  $('#lookPic').innerHTML = pic(l.id, l.alt, '(max-width:900px) 94vw, 56vw').replace('<img', `<img style="object-position:50% ${l.fy || 50}%"`) + l.items.map(([id, x, y]) => spot(id, at(x, y, l.ar, l.fr, 50, l.fy))).join('');
  $('#lookList').innerHTML = `<p class="look-by">Styled by ${C[l.by].name}. ${l.items.length} things tagged.</p><ul>${l.items.map(([id]) => { const p = P[id]; return `<li data-hot="${id}"><button type="button" class="thumb" data-product="${id}" aria-label="View ${p.name}">${tile(p)}</button><div><h3>${p.name}</h3><p>${p.seller}</p></div><b>${money(p.price)}</b><button type="button" class="round round-add" data-add="${id}" aria-label="Add ${p.name} to bag">${ic('plus')}</button></li>`; }).join('')}</ul><button class="btn btn-cobalt" type="button" id="wholeLook">Add the whole look, ${money(sum)}</button>`;
}

/* ---------- Sticker wall ---------- */
let cat = 'all', full = false;
function wall(anim) {
  const [lo, hi] = $('#priceSel').value === 'all' ? [0, 1e9] : $('#priceSel').value.split('-').map(Number), so = $('#sortSel').value, t = S.taste;
  let l = PRODUCTS.filter(p => (cat === 'all' || p.cat === cat) && p.price >= lo && p.price < hi);
  const o = new Map(PRODUCTS.map((p, i) => [p.id, i]));
  l = l.sort({ you: (a, b) => (o.get(a.id) - (t[a.cat] || 0) * 6) - (o.get(b.id) - (t[b.cat] || 0) * 6), hot: (a, b) => b.saves - a.saves, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price }[so]);
  $('#catRow').innerHTML = CATS.map(c => `<button type="button" data-cat-pick="${c.id}" aria-pressed="${c.id === cat}"><span style="--bg:${COLORS[c.bg]}"><img src="assets/cut/${c.pic}.webp" alt="" loading="lazy"></span>${c.name}</button>`).join('');
  $('#shopCount').textContent = `${l.length} ${l.length === 1 ? 'find' : 'finds'}`;
  const cap = full ? 99 : innerWidth > 640 && innerWidth <= 1180 ? 14 : 12, vis = l.slice(0, cap);
  $('#wall').innerHTML = vis.length ? vis.map((p, i) => `<article class="stick k${i % 14}"><button type="button" class="stick-open" data-product="${p.id}" aria-label="${p.name}, ${money(p.price)}">${tile(p)}</button><div class="stick-info"><h3>${p.name}</h3><p>${money(p.price)}</p></div><div class="stick-act"><button type="button" class="round" data-save="${p.id}" aria-label="Save ${p.name}">${ic('save')}</button><button type="button" class="round round-add" data-add="${p.id}" aria-label="Add ${p.name} to bag">${ic('plus')}</button></div></article>`).join('')
    : `<div class="empty"><span class="big-eyes" aria-hidden="true"><i class="eye"><b></b></i><i class="eye"><b></b></i></span><p>Nothing at that price in ${catName(cat).toLowerCase()}.</p><button class="btn btn-lime" type="button" id="wallReset">Clear filters</button></div>`;
  $('#wallMore').parentElement.hidden = l.length <= cap; syncButtons($('#wall'));
  if (anim && !calm.matches) $$('.stick', $('#wall')).forEach((e, i) => e.animate([{ opacity: 0, transform: 'scale(.7) rotate(-8deg)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: i * 22, easing: 'cubic-bezier(.2,1.2,.4,1.1)', fill: 'backwards' }));
}

/* ---------- Live (scripted demo) ---------- */
const PINS = ['rider', 'olive', 'trucker', 'ember']; let pin = 0, chatI = 9, seen = 2841, liveOn = false;
function pinned() { const p = P[PINS[pin % PINS.length]]; $('#pinned').innerHTML = `<button class="thumb" type="button" data-product="${p.id}" aria-label="View ${p.name}">${tile(p)}</button><p>${p.name}<b>${money(p.price)}</b></p><button class="btn btn-small btn-ink" type="button" data-add="${p.id}">Add to bag</button>`; }
function chatLine(who, text, me) { const li = document.createElement('li'); li.innerHTML = me ? `<span class="me-ava" aria-hidden="true">you</span><p><b>You</b>${esc(text)}</p>` : `${ava(who, 32)}<p><b>${MEMBERS[who]}</b>${text}</p>`; const u = $('#chatList'); u.append(li); while (u.children.length > 13) u.firstChild.remove(); }
function floatHeart() { if (calm.matches) return; const h = document.createElement('i'); h.innerHTML = ic('heart'); h.style.cssText = `--x:${Math.round(Math.random() * 60 - 30)}px;color:${['#ccff33', '#ffb9df', '#fff'][Math.random() * 3 | 0]}`; $('#floaters').append(h); setTimeout(() => h.remove(), 1800); }
function nextDate(dow, h) { const d = new Date(); d.setHours(h, 0, 0, 0); let k = (dow - d.getDay() + 7) % 7; if (!k && d < new Date()) k = 7; d.setDate(d.getDate() + k); return d; }
function live() {
  pinned(); CHAT.slice(0, 9).forEach(c => chatLine(...c));
  $('#events').innerHTML = EVENTS.map(e => ({ ...e, d: nextDate(e.dow, e.h) })).sort((a, b) => a.d - b.d).map(e => `<li><img src="assets/img/${e.pic}-560.webp" alt="" loading="lazy"><div><p>${e.d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })}, ${e.h}:00</p><h4>${e.name}</h4><p>${C[e.by].handle}</p></div><button type="button" class="btn btn-small remind" data-remind="${e.id}" aria-label="Remind me about ${e.name}"></button></li>`).join('');
  $('#events').insertAdjacentHTML('afterend', '<p class="fine">Sample schedule. Reminders are stored on this device and will not send a notification.</p>');
  syncRemind();
  new IntersectionObserver(e => liveOn = e[0].isIntersecting).observe($('.live-grid'));
  setInterval(() => { if (!liveOn || document.hidden) return; chatLine(...CHAT[chatI++ % CHAT.length]); seen += Math.round(Math.random() * 14 - 5); $('#viewers').textContent = seen.toLocaleString('en-US'); floatHeart(); if (chatI % 4 === 0 && !$('#pinned').matches(':hover, :focus-within')) { pin++; pinned(); } }, 2600);
}
const syncRemind = () => $$('[data-remind]').forEach(b => { const on = has('remind', b.dataset.remind); b.setAttribute('aria-pressed', on); b.innerHTML = on ? ic('check') + 'Reminder set' : ic('bell') + 'Remind me'; });

/* ---------- Community ---------- */
function talk() {
  $('#talkGrid').innerHTML = TALK.map((t, i) => `<article class="msg-card reveal"><div class="msg-by">${ava(t.by, 40)}<b>${MEMBERS[t.by]}</b></div>
    <div class="bub"><div class="msg-pic" style="aspect-ratio:${Math.max(.8, Math.min(1.35, t.ar))}">${pic(t.pic, t.alt, '', 0)}</div><p>${t.text}</p><button type="button" class="msg-item" data-product="${t.item}">${tile(P[t.item])}<span>${P[t.item].name}</span>${ic('right')}</button></div>
    ${t.reply ? `<div class="bub bub-re">${ava(t.reply[0], 28)}<p><b>${MEMBERS[t.reply[0]]}</b>${t.reply[1]}</p></div>` : ''}<button type="button" class="same" data-same="${i}" data-n="${t.re}"></button></article>`).join('');
  syncSame();
}
const syncSame = () => $$('[data-same]').forEach(b => { const on = has('same', +b.dataset.same); b.setAttribute('aria-pressed', on); b.textContent = `Same here ${+b.dataset.n + on}`; });

/* ---------- Storefront builder ---------- */
const AWN = [['Cobalt', '#2340ff'], ['Coral', '#ff6a47'], ['Pink', '#ff8fcb'], ['Lime', '#b4e61a']], WIN = { style: ['ember', 'crew'], extras: ['bloom', 'sorbet'], beauty: ['dew', 'lipstick'], tech: ['halo', 'clack'], home: ['butter', 'spike'] };
let shop = Object.assign({ n: '', c: 0, w: 'home' }, S.shop);
function builder() {
  $('#swatches').innerHTML = AWN.map(([n, c], i) => `<label style="--c:${c}"><input type="radio" name="awn" value="${i}" ${i === shop.c ? 'checked' : ''}><span class="vh">${n}</span></label>`).join('');
  $('#windowCats').innerHTML = CATS.slice(1).map(c => `<label class="pill"><input type="radio" name="win" value="${c.id}" ${c.id === shop.w ? 'checked' : ''}><span>${c.name}</span></label>`).join('');
  $('#shopName').value = shop.n; front();
}
function front() { $('#signName').textContent = shop.n || 'Your shop'; $('#front').style.setProperty('--awn', AWN[shop.c][1]); $('#frontWindow').innerHTML = WIN[shop.w].map(i => `<img src="assets/cut/${i}.webp" alt="">`).join(''); }

/* ---------- Outro pile + draggable stickers ---------- */
function pile() { $('#pile').innerHTML = ['halo', 'moss', 'rally', 'sorbet', 'spike', 'crew', 'butter', 'lipstick', 'clack', 'mintpot', 'bloom', 'tomato'].map((s, i) => `<img class="sticker p${i}" src="assets/cut/${s}.webp" alt="" loading="lazy" draggable="false">`).join(''); }
let drag = null, topZ = 10;
document.addEventListener('pointerdown', e => { const s = e.target.closest('.sticker'); if (!s || e.pointerType === 'touch') return; e.preventDefault(); const t = getComputedStyle(s).translate.split(' ').map(parseFloat); drag = { s, x: e.clientX - (t[0] || 0), y: e.clientY - (t[1] || 0) }; s.style.zIndex = ++topZ; s.classList.add('held'); });
addEventListener('pointermove', e => { if (drag) drag.s.style.translate = `${e.clientX - drag.x}px ${e.clientY - drag.y}px`; }, { passive: true });
addEventListener('pointerup', () => { if (drag) { drag.s.classList.remove('held'); drag = null; } });

/* ---------- Eyes, scroll effects, reveals ---------- */
let mx = innerWidth / 2, my = innerHeight / 2, eyeQ = false;
function eyes() { eyeQ = false; $$('.eye').forEach(e => { const r = e.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50 || !r.width) return; const dx = mx - r.left - r.width / 2, dy = my - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 140); e.style.setProperty('--ex', (dx / d * k).toFixed(2)); e.style.setProperty('--ey', (dy / d * k).toFixed(2)); }); }
const askEyes = () => { if (!eyeQ && !calm.matches) { eyeQ = true; requestAnimationFrame(eyes); } };
addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; askEyes(); }, { passive: true });
let lastY = scrollY, stretch = $('.stretch'), depth = $$('[data-depth]');
function onScroll() {
  const y = scrollY; if (matchMedia('(hover: none)').matches) { mx = innerWidth / 2; my = y > lastY ? innerHeight * 1.2 : -200; } lastY = y; askEyes();
  if (calm.matches || y > innerHeight * 1.2) return;
  stretch.style.fontStretch = Math.max(62, 136 - y * .2) + '%';
  if (innerWidth > 900) depth.forEach(e => e.style.setProperty('--dy', (-y * e.dataset.depth).toFixed(1) + 'px'));
}
addEventListener('scroll', onScroll, { passive: true });
function observe() {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.reveal').forEach(e => io.observe(e));
  const links = $$('.bar-nav a, .dock a'), nav = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.getAttribute('href') === '#' + e.target.id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section').forEach(s => nav.observe(s));
}

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button, a, .cr'); if (!b) return; const d = b.dataset;
  if (b.matches('.cr')) { return; }
  if ('close' in d) return b.closest('dialog').close();
  if (b.matches('dialog a[href^="#"]')) { b.closest('dialog').close(); opener = null; return; }
  if (d.open) return open(d.open);
  if (d.qadd) { addToBag(d.qadd, $('#dlg-quick input[name=opt]:checked').value); $('#dlg-quick').close(); return; }
  if (d.add) return addToBag(d.add);
  if (d.save) { const on = flip('saved', d.save), p = P[d.save]; learn(p.cat, on ? 2 : -2); counts(); syncButtons(); if ($('#dlg-saved').open) renderSaved(); return toast(on ? `${p.name} saved` : `${p.name} removed from your wishlist`, on && !$('#dlg-saved').open ? ['View wishlist', () => open('saved')] : null); }
  if (d.like) { const on = flip('liked', d.like); learn(d.cat, on ? 1 : -1); syncButtons(); const post = b.closest('.post'); if (on && post) { post.classList.remove('popped'); void post.offsetWidth; post.classList.add('popped'); } return; }
  if (d.follow) { const on = flip('follow', d.follow); syncButtons(); toast(on ? `Following ${C[d.follow].name}` : `Unfollowed ${C[d.follow].name}`); if ('feedfollow' in d || (tab === 'following' && !b.closest('#masonry'))) renderFeed(true); return; }
  if (d.product) { if ($('#dlg-player').open && pl.on) togglePlayer(); return quickView(d.product); }
  if (d.store) return openStore(d.store);
  if (d.thread) return openThread(d.thread);
  if (d.tag) return goTag(d.tag);
  if (d.tab) { tab = d.tab; tagF = null; shown = 9; renderFeed(true); return toFeed(); }
  if ('tagoff' in d) { tagF = null; renderFeed(true); return toFeed(); }
  if (d.loop) return openPlayer(+d.loop);
  if (d.pl) return d.pl === 'toggle' ? togglePlayer() : openPlayer(pl.i + (d.pl === 'next' ? 1 : -1), d.pl);
  if (d.look) { lookI = +d.look; return look(); }
  if (d.catPick) { cat = d.catPick; full = false; wall(true); $(`[data-cat-pick=${cat}]`).focus({ preventScroll: true }); return; }
  if (d.catGo) { cat = d.catGo; full = false; wall(); $('#catRow').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' }); return; }
  if (d.vote) { S.vote = +d.vote; persist(); const c = b.closest('.poll'); c.outerHTML = pollCard(); $(`[data-vote="${S.vote}"]`).focus({ preventScroll: true }); return; }
  if (d.remind) { const on = flip('remind', d.remind); syncRemind(); return toast(on ? 'Reminder set on this device' : 'Reminder removed'); }
  if (d.same) { flip('same', +d.same); return syncSame(); }
  if (d.social) return toast(`Spotto is a concept, so there is no ${d.social} profile to visit`);
  if (d.qWord) { $('#searchInput').value = d.qWord; return renderSearch(d.qWord); }
  if (d.share) { const url = location.origin + location.pathname + '#discover', ok = () => toast('Link copied'); return navigator.clipboard ? navigator.clipboard.writeText(url).then(ok, () => toast('Your browser blocked copying')) : toast('Your browser blocked copying'); }
  if (d.q) { const l = S.bag[+d.i]; l.q += +d.q; if (l.q < 1) S.bag.splice(+d.i, 1); persist(); counts(); renderBag(); const f = $(`#dlg-bag [data-q="${d.q}"][data-i="${d.i}"]`) || $('#dlg-bag [data-close]'); return f.focus(); }
  if (b.matches('.shop-it')) { const s = b.closest('.post').querySelector('.post-shop'); s.hidden = !s.hidden; b.setAttribute('aria-expanded', !s.hidden); return; }
  if (b.matches('.cr-tab')) return pickCreator(+b.closest('.cr').dataset.cr);
  switch (b.id) {
    case 'feedMore': { shown += 9; const m = $('#masonry'); b.disabled = true; b.textContent = 'Looking…'; m.classList.add('loading'); setTimeout(() => { m.classList.remove('loading'); b.disabled = false; b.textContent = 'Load more finds'; renderFeed(); }, calm.matches ? 0 : 500); break; }
    case 'wallMore': full = true; wall(); break;
    case 'wallReset': cat = 'all'; $('#priceSel').value = 'all'; wall(true); break;
    case 'wholeLook': LOOKS[lookI].items.forEach(([id]) => { const p = P[id], o = p.opts[0], l = S.bag.find(x => x.id === id && x.o === o); l ? l.q++ : S.bag.push({ id, o, q: 1 }); }); persist(); counts(); toast(`${LOOKS[lookI].name} is in your bag`, ['View bag', () => open('bag')]); break;
    case 'checkout': $('#coMsg').textContent = 'This is where checkout would start. Spotto is a concept, so nothing can be paid for here.'; break;
    case 'chatHeart': floatHeart(); floatHeart(); break;
    case 'resetDemo': S = blank(); shop = { n: '', c: 0, w: 'home' }; persist(); refresh(); renderProfile(); toast('Demo reset'); break;
  }
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'news') { const i = $('#newsEmail'), m = $('#newsMsg'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.value.trim()); i.setAttribute('aria-invalid', !ok); m.className = 'msg ' + (ok ? 'good' : 'bad'); m.textContent = ok ? 'That address works. This is a concept site, so it was not stored or sent anywhere.' : i.value.trim() ? 'That email looks incomplete. Check for an @ and a domain.' : 'Enter your email address first.'; ok ? i.value = '' : i.focus(); }
  if (f.id === 'builder') { const i = $('#shopName'), m = $('#shopMsg'), ok = shop.n.trim().length > 1; i.setAttribute('aria-invalid', !ok); m.className = 'msg ' + (ok ? 'good' : 'bad'); if (ok) { S.shop = shop; persist(); m.textContent = `${shop.n} is saved on this device. Seller accounts are not open in this concept.`; } else { m.textContent = 'Give your shop a name first. Two letters or more.'; i.focus(); } }
  if (f.id === 'chatForm') { const i = $('#chatInput'), v = i.value.trim(); if (v) { chatLine(0, v, true); i.value = ''; } }
  if (f.id === 'searchForm') renderSearch($('#searchInput').value);
  if (f.dataset.com) { const i = $('input', f), v = i.value.trim(), id = f.dataset.com; if (v) { S.coms[id] = [...(S.coms[id] || []), v]; persist(); const u = $('.coms'); u.insertAdjacentHTML('beforeend', `<li><span class="me-ava" aria-hidden="true">you</span><p><b>You</b>${esc(v)}</p></li>`); i.value = ''; const n = $(`[data-post="${id}"] .act[data-thread] span`); if (n) n.textContent = +n.textContent + 1; } }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'searchInput') renderSearch(t.value);
  if (t.id === 'tagToggle') $('#masonry').classList.toggle('no-spots', !t.checked);
  if (t.id === 'shopName') { shop.n = t.value; $('#shopMsg').textContent = ''; t.removeAttribute('aria-invalid'); front(); }
  if (t.name === 'awn') { shop.c = +t.value; front(); } if (t.name === 'win') { shop.w = t.value; front(); }
  if (t.id === 'newsEmail') { t.removeAttribute('aria-invalid'); $('#newsMsg').textContent = ''; }
});
$('#priceSel').onchange = $('#sortSel').onchange = () => wall(true);
$('#dlg-player').addEventListener('keydown', e => { if (e.key === 'ArrowRight') openPlayer(pl.i + 1, 'next'); else if (e.key === 'ArrowLeft') openPlayer(pl.i - 1, 'prev'); else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); togglePlayer(); } });
let sx = 0, sy = 0;
$('#dlg-player').addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
$('#dlg-player').addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) openPlayer(pl.i + (dx < 0 ? 1 : -1)); }, { passive: true });
const hot = (e, on) => { const id = e.target.closest('[data-hot]')?.dataset.hot || e.target.closest('#lookPic .tag')?.dataset.product; if (id) { $(`#lookPic [data-product="${id}"]`)?.classList.toggle('show', on); $(`#lookList [data-hot="${id}"]`)?.classList.toggle('hot', on); } };
['pointerover', 'focusin'].forEach(n => $('.look-grid').addEventListener(n, e => hot(e, true))); ['pointerout', 'focusout'].forEach(n => $('.look-grid').addEventListener(n, e => hot(e, false)));
document.addEventListener('keydown', e => { if (e.key === '/' && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName) && !$('dialog[open]')) { e.preventDefault(); open('search'); } });
document.addEventListener('error', e => { if (e.target.tagName === 'IMG' && !e.target.dataset.err) { e.target.dataset.err = 1; e.target.src = 'assets/favicon.svg'; e.target.removeAttribute('srcset'); e.target.classList.add('img-fallback'); } }, true);
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (columns() !== cols) renderFeed(); onScroll(); }, 150); });

function refresh() { counts(); renderFeed(); wall(); builder(); syncButtons(); syncRemind(); syncSame(); }
hero(); trending(); loops(); creators(); look(); live(); talk(); pile(); refresh(); observe(); onScroll(); eyes();
})();
