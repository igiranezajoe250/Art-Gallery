export interface Artwork {
  id: string;
  title: string;
  category: string;
  description: string;
  price: number;
  image: string;
  dimensions?: string;
  medium: string;
  year: number;
}

export const artworks: Artwork[] = [
  {
    id: "1",
    title: "African Heritage Figures",
    category: "Sculpture",
    description:
      "Hand-carved ebony wood figures depicting traditional African heritage. A stunning trio of sculptures showcasing ancestral craftsmanship and cultural storytelling.",
    price: 1200,
    image: "/artwork/2A5A6529.jpg.jpeg",
    dimensions: '24" x 8" x 6"',
    medium: "Ebony Wood",
    year: 2024,
  },
  {
    id: "2",
    title: "Village Gathering",
    category: "Sculpture",
    description:
      "Intricately carved wooden sculpture depicting a traditional village gathering scene with multiple figures in ceremonial dress.",
    price: 950,
    image: "/artwork/2A5A6531.jpg.jpeg",
    dimensions: '18" x 12" x 8"',
    medium: "Hardwood",
    year: 2024,
  },
  {
    id: "3",
    title: "Ceremonial Dancers",
    category: "Sculpture",
    description:
      "Dynamic carved figures capturing the energy and movement of traditional ceremonial dancers in rich dark wood.",
    price: 1100,
    image: "/artwork/2A5A6533.jpg.jpeg",
    dimensions: '20" x 10" x 6"',
    medium: "Ebony Wood",
    year: 2024,
  },
  {
    id: "4",
    title: "Mother & Child",
    category: "Sculpture",
    description:
      "A tender depiction of maternal love carved in rich mahogany, celebrating the universal bond between mother and child.",
    price: 850,
    image: "/artwork/2A5A6534.jpg.jpeg",
    dimensions: '16" x 6" x 5"',
    medium: "Mahogany",
    year: 2024,
  },
  {
    id: "5",
    title: "Twin Giraffes",
    category: "Sculpture",
    description:
      "Elegant pair of intertwined giraffes hand-carved from a single piece of wood, surrounded by traditional African masks.",
    price: 680,
    image: "/artwork/2A5A6535.jpg.jpeg",
    dimensions: '14" x 5" x 4"',
    medium: "Rosewood",
    year: 2024,
  },
  {
    id: "6",
    title: "Tribal Masks Collection",
    category: "Sculpture",
    description:
      "A curated collection of hand-carved tribal masks representing various African cultural traditions and spiritual practices.",
    price: 1500,
    image: "/artwork/2A5A6538.jpg.jpeg",
    dimensions: "Various sizes",
    medium: "Mixed Hardwoods",
    year: 2024,
  },
  {
    id: "7",
    title: "Spirit Guardian",
    category: "Sculpture",
    description:
      "Powerful carved figure serving as a spiritual guardian, featuring intricate detailing and traditional symbolic elements.",
    price: 920,
    image: "/artwork/2A5A6539.jpg.jpeg",
    dimensions: '22" x 7" x 6"',
    medium: "Ebony Wood",
    year: 2024,
  },
  {
    id: "8",
    title: "Elder Warrior",
    category: "Sculpture",
    description:
      "Masterfully carved portrait bust of an elder warrior with detailed facial features and traditional scarification marks.",
    price: 1350,
    image: "/artwork/2A5A6546.jpg.jpeg",
    dimensions: '12" x 8" x 8"',
    medium: "Hardwood",
    year: 2024,
  },
  {
    id: "9",
    title: "Musical Heritage",
    category: "Sculpture",
    description:
      "Carved figure of a traditional musician playing ancestral instruments, celebrating Africa's rich musical heritage.",
    price: 780,
    image: "/artwork/2A5A6549.jpg.jpeg",
    dimensions: '18" x 6" x 5"',
    medium: "Mahogany",
    year: 2023,
  },
  {
    id: "10",
    title: "Unity Circle",
    category: "Sculpture",
    description:
      "Abstract sculpture depicting interconnected figures in a circle of unity, symbolizing community and togetherness.",
    price: 1050,
    image: "/artwork/2A5A6554.jpg.jpeg",
    dimensions: '15" x 15" x 8"',
    medium: "Mixed Wood",
    year: 2024,
  },
  {
    id: "11",
    title: "Ancestral Totem",
    category: "Sculpture",
    description:
      "Tall totem-style carving featuring stacked ancestral figures, each representing different aspects of traditional life.",
    price: 1600,
    image: "/artwork/2A5A6556.jpg.jpeg",
    dimensions: '36" x 6" x 6"',
    medium: "Ebony Wood",
    year: 2024,
  },
  {
    id: "12",
    title: "Dance of Life",
    category: "Sculpture",
    description:
      "Flowing sculptural piece capturing the fluid movements of traditional dance in polished dark wood.",
    price: 890,
    image: "/artwork/2A5A6557.jpg.jpeg",
    dimensions: '20" x 8" x 6"',
    medium: "Hardwood",
    year: 2023,
  },
  {
    id: "13",
    title: "Royal Court",
    category: "Sculpture",
    description:
      "Elaborate scene depicting a traditional royal court with detailed figures of royalty, advisors, and attendants.",
    price: 2200,
    image: "/artwork/2A5A6558.jpg.jpeg",
    dimensions: '24" x 16" x 10"',
    medium: "Ebony & Mahogany",
    year: 2024,
  },
  {
    id: "14",
    title: "Mountain Gorilla Family",
    category: "Sculpture",
    description:
      "Hand-carved collection of mountain gorillas in various sizes, paying homage to Rwanda's iconic wildlife heritage.",
    price: 750,
    image: "/artwork/2A5A6560.jpg.jpeg",
    dimensions: "Various sizes",
    medium: "Dark Hardwood",
    year: 2024,
  },
  {
    id: "15",
    title: "Savanna Spirits",
    category: "Sculpture",
    description:
      "Collection of carved animal spirits representing the great African savanna — lion, leopard, and buffalo.",
    price: 1100,
    image: "/artwork/2A5A6563.jpg.jpeg",
    dimensions: '12" x 8" x 6"',
    medium: "Mixed Hardwoods",
    year: 2024,
  },
  {
    id: "16",
    title: "Harvest Celebration",
    category: "Sculpture",
    description:
      "Joyful scene of harvest celebration with multiple figures carrying baskets and dancing in traditional attire.",
    price: 980,
    image: "/artwork/2A5A6567.jpg.jpeg",
    dimensions: '18" x 14" x 8"',
    medium: "Rosewood",
    year: 2023,
  },
  {
    id: "17",
    title: "Wisdom Keeper",
    category: "Sculpture",
    description:
      "Serene carved figure of a wisdom keeper in meditation pose, embodying traditional knowledge and spiritual depth.",
    price: 870,
    image: "/artwork/2A5A6569.jpg.jpeg",
    dimensions: '16" x 6" x 5"',
    medium: "Mahogany",
    year: 2024,
  },
  {
    id: "18",
    title: "Warrior's Shield",
    category: "Sculpture",
    description:
      "Intricately carved ceremonial shield with traditional geometric patterns and symbolic warrior motifs.",
    price: 720,
    image: "/artwork/2A5A6571.jpg.jpeg",
    dimensions: '24" x 16" x 3"',
    medium: "Hardwood",
    year: 2024,
  },
  {
    id: "19",
    title: "Majestic Elephant",
    category: "Painting",
    description:
      "Vibrant oil painting of an African elephant in bold, expressive colors — deep blues, fiery oranges, and rich earth tones.",
    price: 1800,
    image: "/artwork/2A5A6575.jpg.jpeg",
    dimensions: '36" x 36"',
    medium: "Oil on Canvas",
    year: 2024,
  },
  {
    id: "20",
    title: "River of Life",
    category: "Sculpture",
    description:
      "Flowing abstract sculpture representing the river of life, carved from a single piece of ancient hardwood.",
    price: 1450,
    image: "/artwork/2A5A6577.jpg.jpeg",
    dimensions: '28" x 10" x 8"',
    medium: "Ancient Hardwood",
    year: 2024,
  },
  {
    id: "21",
    title: "Sacred Heart Relief",
    category: "Relief Carving",
    description:
      "Masterful wood relief carving depicting the Sacred Heart, showcasing extraordinary detail and spiritual devotion in natural wood.",
    price: 2500,
    image: "/artwork/WhatsApp Image 2026-06-01 at 12.50.45 PM.jpeg",
    dimensions: '20" x 16" x 2"',
    medium: "Natural Wood Relief",
    year: 2025,
  },
  {
    id: "22",
    title: "Big Five Safari",
    category: "Relief Carving",
    description:
      "Stunning framed relief carving of Africa's Big Five — lion, elephant, buffalo, leopard, and rhinoceros — in exquisite detail.",
    price: 2800,
    image: "/artwork/WhatsApp Image 2026-06-01 at 12.50.46 PM.jpeg",
    dimensions: '18" x 18" x 3"',
    medium: "Framed Wood Relief",
    year: 2025,
  },
  {
    id: "23",
    title: "Freedom Dance",
    category: "Sculpture",
    description:
      "Dynamic figure captured mid-dance, celebrating freedom and joy through expressive carved movement.",
    price: 960,
    image: "/artwork/2A5A6580.jpg.jpeg",
    dimensions: '22" x 8" x 6"',
    medium: "Ebony Wood",
    year: 2024,
  },
];

export const categories = [
  "All",
  ...Array.from(new Set(artworks.map((a) => a.category))),
];
