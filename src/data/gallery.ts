export type GalleryCategory =
  | "All"
  | "The Missing Layer"
  | "Git On-Board"
  | "Recruitment"
  | "Team";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: Exclude<GalleryCategory, "All">;
  aspect: "portrait" | "landscape";
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "The Missing Layer",
  "Git On-Board",
  "Recruitment",
  "Team",
];

export const GALLERY_DATA = {
  number: "04",
  eyebrow: "MOMENTS",
  title: "GALLERY",
  subtitle:
    "Photographs from DSC events, sessions and recruitment drives. Tap any photo to view it larger.",
  items: [
    {
      id: "missing-layer-poster",
      src: "/images/gallery/missing-layer.jpg",
      alt: "The Missing Layer startup event poster",
      category: "The Missing Layer",
      aspect: "portrait",
    },
    {
      id: "recruitment-poster",
      src: "/images/gallery/recruitment.jpg",
      alt: "DSC CMRIT We're Hiring recruitment poster",
      category: "Recruitment",
      aspect: "portrait",
    },
    {
      id: "git-onboard-poster",
      src: "/images/gallery/git-onboard.jpg",
      alt: "Git On-Board version control workshop poster",
      category: "Git On-Board",
      aspect: "portrait",
    },
    {
      id: "team-discussion",
      src: "/images/gallery/team-discussion.jpg",
      alt: "Students collaborating with laptops during a DSC session",
      category: "Team",
      aspect: "portrait",
    },
    {
      id: "git-onboard-classroom",
      src: "/images/gallery/session-classroom.jpg",
      alt: "Classroom session during Git On-Board workshop",
      category: "Git On-Board",
      aspect: "landscape",
    },
    {
      id: "team-group",
      src: "/images/gallery/team-group.jpg",
      alt: "DSC CMRIT members group photograph",
      category: "Team",
      aspect: "landscape",
    },
  ] as GalleryItem[],
};
