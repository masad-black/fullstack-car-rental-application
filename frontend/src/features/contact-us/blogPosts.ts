import type { StaticImageData } from "next/image";
import blog1Image from "@/assets/contact/blog-1.png";
import blog2Image from "@/assets/contact/blog-2.png";
import blog3Image from "@/assets/contact/blog-3.png";

export type BlogPost = {
  id: string;
  title: string;
  category: string;
  /** Publication date as YYYY-MM-DD. */
  publishedOn: string;
  image: { src: StaticImageData; alt: string };
};

/** The three posts in the design. There are no post pages yet, so the cards don't link anywhere. */
export const blogPosts: readonly BlogPost[] = [
  {
    id: "choose-the-right-car",
    title: "How To Choose The Right Car",
    category: "News",
    publishedOn: "2024-04-12",
    image: { src: blog1Image, alt: "Couple standing next to a car" },
  },
  {
    id: "which-plan-is-right",
    title: "Which plan is right for me?",
    category: "News",
    publishedOn: "2024-04-12",
    image: { src: blog2Image, alt: "Close-up of a blue car" },
  },
  {
    id: "speed-choice-control",
    title: "Enjoy Speed, Choice & Total Control",
    category: "News",
    publishedOn: "2024-04-12",
    image: { src: blog3Image, alt: "Blue car parked on an open road" },
  },
];

const dateFormatter = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "2024-04-12" → "12 April 2024". Read as UTC so the day never shifts with the visitor's timezone. */
export function formatPostDate(isoDate: string): string {
  return dateFormatter.format(new Date(`${isoDate}T00:00:00Z`));
}
