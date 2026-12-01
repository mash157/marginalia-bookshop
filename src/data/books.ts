export type Format = { id: number; title: string; price: string; available: boolean };
export type Book = {
  id: number;
  handle: string;
  title: string;
  author: string;
  price: string;
  compare?: string | null;
  cover: string;
  back?: string | null;
  ratio: number;
  line: string;
  available: boolean;
  year: string;
  meta: string;
  blurb: string;
  lists: string[];
  variants: Format[];
};

const image = (name: string) => `/images/${name}`;

export const BOOKS: Book[] = [
  {
    id: 4001, handle: "the-salt-orchard", title: "The Salt Orchard", author: "Mira Haldane", price: "$18.00",
    cover: image("salt.webp"), back: image("salt-back.webp"), ratio: 0.6667,
    line: "The orange trees had been planted by a woman who could not swim, which my grandmother always said explained everything about them.",
    available: true, year: "2025", meta: "312 pages / Wisteria Press / 2025",
    blurb: "Three generations of women, one orchard on a salt marsh, and the summer the sea finally came to collect what it was owed.",
    lists: ["new-in", "fiction", "staff-picks"],
    variants: [{ id: 4001, title: "Paperback", price: "$18.00", available: true }, { id: 4002, title: "Hardback", price: "$26.00", available: true }, { id: 4003, title: "Signed hardback", price: "$32.00", available: true }]
  },
  {
    id: 4004, handle: "paper-lanterns", title: "Paper Lanterns", author: "Kenji Arai", price: "$16.00",
    cover: image("lanterns.webp"), back: image("lanterns-back.webp"), ratio: 0.6667,
    line: "On the last night of the festival the whole town let go of something, and that year I let go of my brother's name.",
    available: true, year: "2024", meta: "248 pages / Lantern & Lark / 2024",
    blurb: "A quiet, luminous novel about a family of lantern makers and the year their youngest son stops coming home.",
    lists: ["new-in", "fiction", "staff-picks"],
    variants: [{ id: 4004, title: "Paperback", price: "$16.00", available: true }, { id: 4005, title: "Hardback", price: "$24.00", available: true }]
  },
  {
    id: 4006, handle: "the-quiet-year", title: "The Quiet Year", author: "Elena Moss", price: "$17.00",
    cover: image("quiet.webp"), ratio: 0.6667,
    line: "I decided, the winter I turned forty, to stop answering the door, and the door, out of politeness, stopped knocking.",
    available: true, year: "2025", meta: "224 pages / Harbour Books / 2025",
    blurb: "A woman takes a year off from everyone she knows, and finds out who keeps knocking anyway.",
    lists: ["new-in", "fiction", "quiet-evenings"],
    variants: [{ id: 4006, title: "Paperback", price: "$17.00", available: true }]
  },
  {
    id: 4007, handle: "north-of-nowhere", title: "North of Nowhere", author: "Tom Brask", price: "$19.00", compare: "$24.00",
    cover: image("north.webp"), ratio: 0.6667,
    line: "The map ended where the road did, and the road ended where my father said it would, which was the only promise he ever kept.",
    available: true, year: "2024", meta: "336 pages / Wisteria Press / 2024",
    blurb: "A son drives his father's old route to the edge of the map and keeps going.",
    lists: ["new-in", "fiction"],
    variants: [{ id: 4007, title: "Paperback", price: "$19.00", available: true }]
  },
  {
    id: 4008, handle: "honey-and-smoke", title: "Honey & Smoke", author: "Lila Okafor", price: "$18.00",
    cover: image("honey.webp"), ratio: 0.6667,
    line: "My mother kept bees the way other women kept secrets: carefully, in the dark, and never where anyone thought to look.",
    available: true, year: "2025", meta: "288 pages / Lantern & Lark / 2025",
    blurb: "A beekeeper's daughter comes home to sell the hives and learns what her mother hid inside them.",
    lists: ["new-in", "fiction", "quiet-evenings"],
    variants: [{ id: 4008, title: "Paperback", price: "$18.00", available: true }]
  },
  {
    id: 4009, handle: "the-glass-library", title: "The Glass Library", author: "Arthur Venn", price: "$22.00",
    cover: image("glass.webp"), back: image("glass-back.webp"), ratio: 0.6667,
    line: "Every book in the glass library was shelved by the colour of its spine, which is how I found the one that had been hidden in plain sight.",
    available: true, year: "2023", meta: "412 pages / Harbour Books / 2023",
    blurb: "A librarian, a locked room of glass shelves and a book that should not exist. A puzzle box of a novel.",
    lists: ["new-in", "fiction", "staff-picks"],
    variants: [{ id: 4009, title: "Hardback", price: "$22.00", available: true }]
  },
  {
    id: 4010, handle: "small-hours", title: "Small Hours", author: "Nora Lind", price: "$15.00",
    cover: image("smallhours.webp"), ratio: 0.6667,
    line: "The city never slept, but at a quarter past three it closed its eyes, and that was when I liked it best.",
    available: true, year: "2025", meta: "196 pages / Wisteria Press / 2025",
    blurb: "Stories from the night shift: bakers, nurses, cab drivers and one insomniac poet.",
    lists: ["new-in", "fiction", "quiet-evenings"],
    variants: [{ id: 4010, title: "Paperback", price: "$15.00", available: true }]
  },
  {
    id: 4011, handle: "the-cartographers-daughter", title: "The Cartographer's Daughter", author: "James Ellery", price: "$21.00",
    cover: image("cartographer.webp"), ratio: 0.6667,
    line: "My father drew the world for a living and never once drew our house, as if he knew we would not be staying.",
    available: true, year: "2024", meta: "384 pages / Lantern & Lark / 2024",
    blurb: "A mapmaker's daughter follows the one place he left off every map he ever made.",
    lists: ["new-in", "fiction"],
    variants: [{ id: 4011, title: "Hardback", price: "$21.00", available: true }]
  },
  {
    id: 4012, handle: "blue-hour", title: "Blue Hour", author: "Ana Costa", price: "$17.00",
    cover: image("bluehour.webp"), back: image("bluehour-back.webp"), ratio: 0.6667,
    line: "She floated on her back until the sky and the lake became the same colour and she could no longer say which one was holding her up.",
    available: true, year: "2025", meta: "232 pages / Harbour Books / 2025",
    blurb: "One summer on a mountain lake, two old friends and the conversation they have been putting off for twenty years.",
    lists: ["new-in", "fiction", "quiet-evenings", "staff-picks"],
    variants: [{ id: 4012, title: "Paperback", price: "$17.00", available: true }]
  },
  {
    id: 4013, handle: "the-last-light-house", title: "The Last Light House", author: "Owen Pryce", price: "$18.00",
    cover: image("lighthouse.webp"), ratio: 0.6667,
    line: "The keeper's log for the night of the storm has one line in it, and the line is not about the storm.",
    available: true, year: "2023", meta: "296 pages / Wisteria Press / 2023",
    blurb: "The last keeper of a lighthouse on a northern island, and the night the light went out.",
    lists: ["new-in", "fiction"],
    variants: [{ id: 4013, title: "Paperback", price: "$18.00", available: true }]
  },
  {
    id: 4014, handle: "kitchen-notes", title: "Kitchen Notes", author: "Priya Menon", price: "$24.00",
    cover: image("kitchen.webp"), ratio: 0.6667,
    line: "Every recipe in this book was written down by someone who had been told not to bother, and so I begin with them.",
    available: true, year: "2025", meta: "256 pages / Lantern & Lark / 2025",
    blurb: "Recipes and stories collected from grandmothers' handwritten notebooks, with a page left blank for yours.",
    lists: ["new-in", "non-fiction"],
    variants: [{ id: 4014, title: "Hardback", price: "$24.00", available: true }]
  },
  {
    id: 4015, handle: "velvet-and-iron", title: "Velvet & Iron", author: "Clara Dumont", price: "$20.00",
    cover: image("velvet.webp"), ratio: 0.6667,
    line: "The key had been in the family for three hundred years and no one had ever found the door, until the night the house found us.",
    available: true, year: "2024", meta: "448 pages / Harbour Books / 2024",
    blurb: "A gothic family saga in a house with one more room than it should have.",
    lists: ["new-in", "fiction"],
    variants: [{ id: 4015, title: "Hardback", price: "$20.00", available: true }]
  },
  {
    id: 4016, handle: "field-guide-to-clouds", title: "Field Guide to Clouds", author: "Ben Hollis", price: "$26.00",
    cover: image("clouds.webp"), ratio: 0.6667,
    line: "Look up. Whatever you are carrying today, the sky above you is carrying something far heavier, and making it look easy.",
    available: true, year: "2025", meta: "192 pages / Wisteria Press / 2025",
    blurb: "Every cloud you are likely to see, drawn by hand, with notes on what each one means for the afternoon.",
    lists: ["new-in", "non-fiction", "quiet-evenings", "staff-picks"],
    variants: [{ id: 4016, title: "Hardback", price: "$26.00", available: true }]
  },
  {
    id: 4017, handle: "wildflower-summer", title: "Wildflower Summer", author: "Sofia Reyes", price: "$16.00",
    cover: image("wildflower.webp"), ratio: 0.6667,
    line: "That was the summer the meadow came back, and so did Lucía, and only one of them had been invited.",
    available: true, year: "2025", meta: "264 pages / Lantern & Lark / 2025",
    blurb: "A meadow, a wedding and an uninvited guest. A warm, funny summer novel.",
    lists: ["new-in", "fiction"],
    variants: [{ id: 4017, title: "Paperback", price: "$16.00", available: true }]
  }
];
