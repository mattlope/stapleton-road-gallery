import Airtable from "airtable";

// Configure Airtable — only initialize if API key is present
function getBase() {
  if (!process.env.AIRTABLE_API_KEY || !process.env.AIRTABLE_BASE_ID) {
    return null;
  }
  return new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(
    process.env.AIRTABLE_BASE_ID
  );
}

export interface ArtistRecord {
  id: string;
  name: string;
  slug: string;
  medium: string;
  bio: string;
  location: string;
  portfolioImages: { url: string; title: string; year: string }[];
  website?: string;
  instagram?: string;
  featured: boolean;
}

export interface ExhibitionRecord {
  id: string;
  title: string;
  slug: string;
  startDate: string;
  endDate: string;
  description: string;
  featuredImage: string;
  artistIds: string[];
}

export interface EventRecord {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  location: string;
  link?: string;
}

export async function fetchArtists(): Promise<ArtistRecord[]> {
  const base = getBase();
  if (!base) return [];

  try {
    const records = await base("Artists").select({ view: "Grid view" }).all();
    return records.map((record) => ({
      id: record.id,
      name: (record.get("Name") as string) || "",
      slug: (record.get("Slug") as string) || "",
      medium: (record.get("Medium") as string) || "",
      bio: (record.get("Bio") as string) || "",
      location: (record.get("Location") as string) || "",
      portfolioImages: [],
      website: (record.get("Website") as string) || undefined,
      instagram: (record.get("Instagram") as string) || undefined,
      featured: (record.get("Featured") as boolean) || false,
    }));
  } catch {
    console.error("Failed to fetch artists from Airtable");
    return [];
  }
}

export async function fetchArtistBySlug(
  slug: string
): Promise<ArtistRecord | null> {
  const base = getBase();
  if (!base) return null;

  try {
    const records = await base("Artists")
      .select({ filterByFormula: `{Slug} = '${slug}'`, maxRecords: 1 })
      .all();
    if (records.length === 0) return null;

    const record = records[0];
    return {
      id: record.id,
      name: (record.get("Name") as string) || "",
      slug: (record.get("Slug") as string) || "",
      medium: (record.get("Medium") as string) || "",
      bio: (record.get("Bio") as string) || "",
      location: (record.get("Location") as string) || "",
      portfolioImages: [],
      website: (record.get("Website") as string) || undefined,
      instagram: (record.get("Instagram") as string) || undefined,
      featured: (record.get("Featured") as boolean) || false,
    };
  } catch {
    console.error("Failed to fetch artist from Airtable");
    return null;
  }
}

export async function fetchExhibitions(): Promise<ExhibitionRecord[]> {
  const base = getBase();
  if (!base) return [];

  try {
    const records = await base("Exhibitions")
      .select({ view: "Grid view" })
      .all();
    return records.map((record) => ({
      id: record.id,
      title: (record.get("Title") as string) || "",
      slug: (record.get("Slug") as string) || "",
      startDate: (record.get("Start Date") as string) || "",
      endDate: (record.get("End Date") as string) || "",
      description: (record.get("Description") as string) || "",
      featuredImage: "",
      artistIds: (record.get("Artists") as string[]) || [],
    }));
  } catch {
    console.error("Failed to fetch exhibitions from Airtable");
    return [];
  }
}

export async function fetchEvents(): Promise<EventRecord[]> {
  const base = getBase();
  if (!base) return [];

  try {
    const records = await base("Events").select({ view: "Grid view" }).all();
    return records.map((record) => ({
      id: record.id,
      title: (record.get("Title") as string) || "",
      date: (record.get("Date") as string) || "",
      time: (record.get("Time") as string) || "",
      description: (record.get("Description") as string) || "",
      location: (record.get("Location") as string) || "",
      link: (record.get("Link") as string) || undefined,
    }));
  } catch {
    console.error("Failed to fetch events from Airtable");
    return [];
  }
}
