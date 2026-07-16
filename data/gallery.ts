import type { GalleryCategory, GalleryItem } from "@/types";

/**
 * Gallery source of truth — real event photography supplied by the client.
 * To add a new event, append a block below (photos live in /public/gallery).
 */

interface EventSeed {
  slug: string;
  count: number;
  title: string;
  category: GalleryCategory;
  eventName: string;
  location: string;
  date: string; // ISO
  description: string;
  tags: string[];
  aspects: number[];
}

const EVENTS: EventSeed[] = [
  {
    slug: "dining-etiquette-avenue222-jun26",
    count: 6,
    title: "Charming at the Table",
    category: "Workshops",
    eventName: "Charming at the Table — Dining Etiquette Workshop",
    location: "Avenue 222, Pandurangapuram, Visakhapatnam",
    date: "2026-06-21",
    description:
      "A dining etiquette workshop for tweens and teens covering cutlery use, table setting, posture, and dining conversation — held over a live plated dinner at Avenue 222.",
    tags: ["dining etiquette", "image management", "tweens", "teens", "workshop"],
    aspects: [0.75, 0.75, 1.333, 0.75, 0.75, 1.333],
  },
  {
    slug: "fluentgrid-corporate-jul24",
    count: 9,
    title: "FluentGrid Corporate Training",
    category: "Corporate",
    eventName: "FluentGrid Corporate Training",
    location: "Visakhapatnam",
    date: "2024-07-01",
    description:
      "A corporate soft skills and communication training session for FluentGrid, covering workplace presence, appearance, and professional communication.",
    tags: ["corporate training", "communication", "professionals"],
    aspects: [1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5, 1.5],
  },
  {
    slug: "fluentgrid-corporate-jan25",
    count: 7,
    title: "FluentGrid Corporate Training",
    category: "Corporate",
    eventName: "FluentGrid Corporate Training",
    location: "Visakhapatnam",
    date: "2025-01-01",
    description:
      "A follow-on corporate training program for FluentGrid, building on core soft skills and communication fundamentals for the team.",
    tags: ["corporate training", "communication", "professionals"],
    aspects: [1.501, 1.501, 1.501, 1.501, 1.501, 1.501, 1.501],
  },
  {
    slug: "goal-setting-bml-dec23",
    count: 3,
    title: "Goal Setting Workshop",
    category: "Workshops",
    eventName: "Goal Setting Workshop",
    location: "Book Magic Library, Lawsons Bay, Visakhapatnam",
    date: "2023-12-17",
    description:
      "A goal-setting workshop for students, introducing SMART goals and practical frameworks for tracking personal progress.",
    tags: ["goal setting", "students", "workshop"],
    aspects: [0.75, 1.333, 1.333],
  },
  {
    slug: "goal-setting-vision-board-bml-jan26",
    count: 4,
    title: "Get Set Goal — Vision Board Workshop",
    category: "Workshops",
    eventName: "Get Set Goal — A Goal Setting & Vision Board Workshop",
    location: "Book Magic Library, Lawsons Bay, Visakhapatnam",
    date: "2026-01-25",
    description:
      "A two-day goal-setting and vision board workshop for kids aged 10–16, combining interactive learning, group activities, SMART goal creation, and personal vision boards.",
    tags: ["goal setting", "vision board", "kids", "workshop"],
    aspects: [1.333, 1.778, 1.333, 1.778],
  },
  {
    slug: "silver-oaks-teacher-training-jun24",
    count: 4,
    title: "Silver Oaks Teacher Training",
    category: "Schools",
    eventName: "Silver Oaks Teacher Training",
    location: "Silver Oaks School, Visakhapatnam",
    date: "2024-06-01",
    description:
      "A soft skills and professional development training session for 100+ teachers at Silver Oaks School.",
    tags: ["teacher training", "schools", "professional development"],
    aspects: [1.501, 1.501, 1.501, 1.501],
  },
];

const rawGalleryItems: GalleryItem[] = EVENTS.flatMap((event) =>
  Array.from({ length: event.count }, (_, i) => {
    const index = i + 1;
    return {
      id: `${event.slug}-${index}`,
      title: `${event.title} #${index}`,
      image: `/gallery/${event.slug}-${index}.jpg`,
      category: event.category,
      eventName: event.eventName,
      location: event.location,
      date: new Date(event.date).toISOString(),
      featured: index === 1,
      tags: event.tags,
      description: event.description,
      aspect: event.aspects[i] ?? 1.333,
    } satisfies GalleryItem;
  })
);

// The menu close-up isn't a strong lead image — push it to the very end and
// open with a more impressive, high-energy shot instead.
const LEAD_ID = "silver-oaks-teacher-training-jun24-1";
const LAST_ID = "dining-etiquette-avenue222-jun26-1";

export const galleryItems: GalleryItem[] = (() => {
  const lastItem = rawGalleryItems.find((item) => item.id === LAST_ID);
  const remaining = rawGalleryItems.filter((item) => item.id !== LAST_ID);
  const leadIndex = remaining.findIndex((item) => item.id === LEAD_ID);
  if (leadIndex === -1) return lastItem ? [...remaining, lastItem] : remaining;

  const [lead] = remaining.splice(leadIndex, 1);
  return lastItem ? [lead, ...remaining, lastItem] : [lead, ...remaining];
})();

export const galleryCategories: GalleryCategory[] = [
  "Corporate",
  "Schools",
  "Colleges",
  "Leadership",
  "Communication",
  "Workshops",
  "Awards",
  "Certificates",
  "Events",
  "Team Building",
];

export function getGalleryByCategory(category: GalleryCategory | "All") {
  if (category === "All") return galleryItems;
  return galleryItems.filter((item) => item.category === category);
}

export function searchGallery(items: GalleryItem[], query: string) {
  if (!query.trim()) return items;
  const q = query.toLowerCase();
  return items.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.eventName.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.tags.some((tag) => tag.toLowerCase().includes(q))
  );
}
