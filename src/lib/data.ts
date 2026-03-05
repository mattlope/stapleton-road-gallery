// Shared dummy artist data — used until Airtable is connected
export interface Artist {
  id: string;
  name: string;
  slug: string;
  medium: string;
  image: string;
  bio: string;
  location: string;
  portfolio: { src: string; title: string; year: string }[];
  website?: string;
  instagram?: string;
  featured: boolean;
}

export const ARTISTS: Artist[] = [
  {
    id: "1",
    name: "Maya Johnson",
    slug: "maya-johnson",
    medium: "Painting",
    image: "/images/placeholder.jpg",
    bio: "Maya Johnson is a multidisciplinary painter exploring the intersections of identity, memory, and place through vibrant abstract compositions. Her work draws from the rich visual traditions of the African diaspora while incorporating contemporary techniques that push the boundaries of color and form. Based in Brooklyn, she has exhibited at galleries across the Northeast and was a 2024 recipient of the Emerging Artists Fellowship.",
    location: "Brooklyn, NY",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Ancestral Memory I", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Color Field No. 7", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Untitled (Blue Series)", year: "2023" },
      { src: "/images/placeholder.jpg", title: "Heritage Lines", year: "2023" },
    ],
    website: "https://example.com",
    instagram: "mayajohnsonart",
    featured: true,
  },
  {
    id: "2",
    name: "Carlos Rivera",
    slug: "carlos-rivera",
    medium: "Sculpture",
    image: "/images/placeholder.jpg",
    bio: "Carlos Rivera creates large-scale sculptural installations that investigate the relationship between industrial materials and organic forms. His practice is rooted in the landscapes of his native Puerto Rico, transformed through the lens of urban experience. Rivera's work has been shown at the Museo de Arte Contemporáneo and various artist-run spaces throughout the Americas.",
    location: "Philadelphia, PA",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Structural Growth", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Rust & Root", year: "2023" },
      { src: "/images/placeholder.jpg", title: "Island Form", year: "2023" },
    ],
    instagram: "carlosriveraart",
    featured: true,
  },
  {
    id: "3",
    name: "Amara Osei",
    slug: "amara-osei",
    medium: "Photography",
    image: "/images/placeholder.jpg",
    bio: "Amara Osei is a documentary and fine art photographer whose work centers on Black joy, community resilience, and the everyday beauty of urban life. Her photographs have been featured in national publications and group exhibitions exploring themes of representation and visibility. She holds an MFA from the Rhode Island School of Design.",
    location: "Baltimore, MD",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Sunday Morning", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Community Garden", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Portrait Series: Elders", year: "2023" },
      { src: "/images/placeholder.jpg", title: "Block Party", year: "2023" },
    ],
    website: "https://example.com",
    instagram: "amaraoseiphoto",
    featured: true,
  },
  {
    id: "4",
    name: "Kenji Tanaka",
    slug: "kenji-tanaka",
    medium: "Mixed Media",
    image: "/images/placeholder.jpg",
    bio: "Kenji Tanaka works across painting, collage, and digital media to explore themes of cultural hybridity and the immigrant experience. Born in Osaka and raised in Los Angeles, his art bridges Eastern and Western visual traditions. His layered compositions incorporate found materials, traditional Japanese paper, and digital prints.",
    location: "Los Angeles, CA",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Between Two Worlds", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Paper Landscape No. 3", year: "2023" },
      { src: "/images/placeholder.jpg", title: "Digital Ukiyo-e", year: "2023" },
    ],
    featured: true,
  },
  {
    id: "5",
    name: "Fatima Al-Rashid",
    slug: "fatima-al-rashid",
    medium: "Installation",
    image: "/images/placeholder.jpg",
    bio: "Fatima Al-Rashid creates immersive installation works that explore displacement, belonging, and the architecture of memory. Using light, fabric, and sound, her installations invite viewers to experience the emotional landscapes of migration. Her work has been exhibited at contemporary art spaces in the US and Middle East.",
    location: "Detroit, MI",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Rooms of Return", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Light Passage", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Fabric of Home", year: "2023" },
    ],
    website: "https://example.com",
    featured: true,
  },
  {
    id: "6",
    name: "Darius Washington",
    slug: "darius-washington",
    medium: "Digital Art",
    image: "/images/placeholder.jpg",
    bio: "Darius Washington is a digital artist and creative technologist whose work examines the relationship between technology, race, and representation. His practice spans generative art, augmented reality, and interactive installations. He is a graduate of Carnegie Mellon's School of Art and has shown work at technology and art festivals internationally.",
    location: "Pittsburgh, PA",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Algorithmic Portraits", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Data Bodies", year: "2023" },
      { src: "/images/placeholder.jpg", title: "Pixel Ancestry", year: "2023" },
    ],
    instagram: "dariuswashington.art",
    featured: true,
  },
  {
    id: "7",
    name: "Sofia Mendez",
    slug: "sofia-mendez",
    medium: "Printmaking",
    image: "/images/placeholder.jpg",
    bio: "Sofia Mendez is a printmaker and muralist whose bold, graphic work draws from Mexican folk art traditions and contemporary social justice movements. Working primarily in linocut and screen printing, her pieces celebrate community stories and collective memory. She has created public murals in five cities across the Southwest.",
    location: "Austin, TX",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Comunidad", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Seeds of Change", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Linocut Series: Ancestors", year: "2023" },
      { src: "/images/placeholder.jpg", title: "Market Day", year: "2023" },
    ],
    website: "https://example.com",
    instagram: "sofiamendezprints",
    featured: true,
  },
  {
    id: "8",
    name: "Olu Adeyemi",
    slug: "olu-adeyemi",
    medium: "Painting",
    image: "/images/placeholder.jpg",
    bio: "Olu Adeyemi is a figurative painter whose large-scale canvases explore themes of masculinity, vulnerability, and intimacy within Black communities. His expressive brushwork and rich color palettes create emotionally charged portraits that challenge conventional representations. He holds an MFA from Yale School of Art.",
    location: "New Haven, CT",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Tender Strength", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Brothers", year: "2023" },
      { src: "/images/placeholder.jpg", title: "Quiet Moment", year: "2023" },
    ],
    featured: true,
  },
  {
    id: "9",
    name: "Linh Tran",
    slug: "linh-tran",
    medium: "Ceramics",
    image: "/images/placeholder.jpg",
    bio: "Linh Tran is a ceramic artist whose functional and sculptural works explore the poetry of everyday objects. Drawing from Vietnamese craft traditions and contemporary minimalism, her pieces balance utility with contemplation. She operates a shared ceramics studio in Portland and teaches community workshops on the therapeutic power of clay.",
    location: "Portland, OR",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Tea Ceremony Set", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Vessel Series", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Earth Forms", year: "2023" },
    ],
    website: "https://example.com",
    instagram: "linhtranstudio",
    featured: true,
  },
  {
    id: "10",
    name: "Isaiah Brooks",
    slug: "isaiah-brooks",
    medium: "Photography",
    image: "/images/placeholder.jpg",
    bio: "Isaiah Brooks is a street photographer and visual storyteller whose work documents the changing landscapes of American cities through the lens of race, class, and community. His long-term projects have been featured in documentary exhibitions and publications focused on urban transformation and cultural preservation.",
    location: "Chicago, IL",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "South Side Stories", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Corner Store", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Golden Hour", year: "2023" },
      { src: "/images/placeholder.jpg", title: "Neighborhood Watch", year: "2023" },
    ],
    instagram: "isaiahbrooksphoto",
    featured: true,
  },
  {
    id: "11",
    name: "Priya Sharma",
    slug: "priya-sharma",
    medium: "Textile Art",
    image: "/images/placeholder.jpg",
    bio: "Priya Sharma is a textile artist who weaves together traditional South Asian embroidery techniques with contemporary fiber art practices. Her large-scale textile installations address themes of labor, migration, and women's histories. She has participated in artist residencies in India, Japan, and the United States.",
    location: "San Francisco, CA",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Thread Stories", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Migration Pattern", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Woven Histories", year: "2023" },
    ],
    website: "https://example.com",
    featured: true,
  },
  {
    id: "12",
    name: "Andre Mitchell",
    slug: "andre-mitchell",
    medium: "Sculpture",
    image: "/images/placeholder.jpg",
    bio: "Andre Mitchell is a sculptor working in reclaimed wood and metal whose pieces explore themes of transformation, renewal, and ecological consciousness. His practice is deeply connected to the materials he sources from demolished buildings and abandoned lots in his native Philadelphia, giving new life to discarded urban fragments.",
    location: "Philadelphia, PA",
    portfolio: [
      { src: "/images/placeholder.jpg", title: "Urban Renewal", year: "2024" },
      { src: "/images/placeholder.jpg", title: "Reclaimed No. 5", year: "2023" },
      { src: "/images/placeholder.jpg", title: "Foundation", year: "2023" },
    ],
    instagram: "andremitchellsculpture",
    featured: true,
  },
];

export const MEDIUMS = [
  "All",
  "Painting",
  "Sculpture",
  "Photography",
  "Mixed Media",
  "Installation",
  "Digital Art",
  "Printmaking",
  "Ceramics",
  "Textile Art",
] as const;

export type Medium = (typeof MEDIUMS)[number];

export function getArtistBySlug(slug: string): Artist | undefined {
  return ARTISTS.find((a) => a.slug === slug);
}

export function filterArtists(medium: Medium): Artist[] {
  if (medium === "All") return ARTISTS;
  return ARTISTS.filter((a) => a.medium === medium);
}
