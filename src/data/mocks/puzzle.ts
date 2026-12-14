/**
 * Puzzle wall — six interlocking pieces. Two photographs, three client
 * lines, and an empty socket. Copy is Mendify's own; the pictures are the
 * calm rooms from the stories spiral.
 */

export type EdgeSign = 0 | 1 | -1;

type Edges = [EdgeSign, EdgeSign, EdgeSign, EdgeSign];

export type PuzzlePhoto = {
  key: string;
  col: number;
  row: number;
  edges: Edges;
  photo: string;
  img: { x: number; y: number; size: number };
  /** Solid behind the crop, a site colour token. */
  under: "tomato" | "blue";
  chip: string;
  alt: string;
};

export type PuzzleQuote = {
  key: string;
  col: number;
  row: number;
  edges: Edges;
  fill: "tomato" | "blue" | "pink";
  quote: string;
  name: string;
  role: string;
};

export type PuzzlePiece = PuzzlePhoto | PuzzleQuote;

export const isPhoto = (piece: PuzzlePiece): piece is PuzzlePhoto => "photo" in piece;

const WHATSAPP = "https://wa.me/918129282604";

export const puzzleData = {
  title: "It clicked for 2,500 sessions.",
  lead: "Mendify matches you with a licensed therapist, online or in the Pattoor clinic. Here is what changed once the right person fit.",
  rating: "4.8 from 2,500+ sessions",
  cta: { label: "Read all stories", href: "#latest" },
  wallLabel: "Stories from Mendify clients",
  progress: "{n} of 6 pieces placed",
  note: "From people who finished a Mendify session",
  hint: "Your story fits here",
  share: { label: "Share yours", sub: "Message the care team", href: WHATSAPP },
  pieces: [
    {
      key: "room",
      col: 0,
      row: 0,
      edges: [0, 1, 1, 0],
      photo: "/assets/latest/stories/anxiety-room.jpg",
      img: { x: -20, y: -80, size: 520 },
      under: "tomato",
      chip: "Anjana · Anxiety",
      alt: "A quiet armchair in daylight, the kind of calm room Anjana found for anxiety support",
    },
    {
      key: "anjana",
      col: 1,
      row: 0,
      edges: [0, -1, -1, -1],
      fill: "tomato",
      quote: "I was overwhelmed and unable to switch off. Mendify helped me find someone patient, practical, and genuinely warm.",
      name: "Anjana P.",
      role: "Anxiety support",
    },
    {
      key: "chairs",
      col: 2,
      row: 0,
      edges: [0, 0, 1, 1],
      photo: "/assets/latest/stories/couples-chairs.jpg",
      img: { x: -30, y: -70, size: 520 },
      under: "blue",
      chip: "A couple · Therapy",
      alt: "Two armchairs facing each other in a warm counselling room",
    },
    {
      key: "couple",
      col: 0,
      row: 1,
      edges: [-1, -1, 0, 0],
      fill: "blue",
      quote: "We were stuck in the same arguments. Our therapist helped us understand each other without blame.",
      name: "Client couple",
      role: "Couples therapy",
    },
    {
      key: "meera",
      col: 1,
      row: 1,
      edges: [1, 1, 0, 1],
      fill: "pink",
      quote: "Speaking in Malayalam made a real difference. I felt understood culturally, not just clinically.",
      name: "Meera N.",
      role: "Holistic wellness",
    },
  ] as PuzzlePiece[],
  slot: { col: 2, row: 1, edges: [-1, 0, 0, -1] as Edges },
  columns: {
    one: { keys: ["room", "anjana", "chairs", "couple", "meera", "slot"], knobs: [0.68, 0.32, 0.68, 0.32, 0.68] },
    two: [
      { keys: ["room", "anjana", "meera"], knobs: [0.66, 0.34] },
      { keys: ["chairs", "couple", "slot"], knobs: [0.34, 0.66] },
    ],
  },
};
