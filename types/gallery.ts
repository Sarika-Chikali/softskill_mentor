export type GalleryCategory =
  | "Corporate"
  | "Schools"
  | "Colleges"
  | "Leadership"
  | "Communication"
  | "Workshops"
  | "Awards"
  | "Certificates"
  | "Events"
  | "Team Building";

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
  category: GalleryCategory;
  eventName: string;
  location: string;
  date: string;
  featured: boolean;
  tags: string[];
  description: string;
  /** Intrinsic aspect ratio hint (width / height) used to drive masonry heights. */
  aspect: number;
}
