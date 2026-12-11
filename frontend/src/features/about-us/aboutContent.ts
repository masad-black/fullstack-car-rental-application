import type { StaticImageData } from "next/image";
import reviewer1Image from "@/assets/about/reviewer-1.png";
import reviewer2Image from "@/assets/about/reviewer-2.png";
import reviewer3Image from "@/assets/about/reviewer-3.png";

// Placeholder copy from the design. Replace with real content before launch.

export const features = [
  {
    title: "Variety Brands",
    text: "Platea non auctor fermentum sollicitudin. Eget adipiscing augue sit quam natoque ornare cursus viverra odio",
  },
  {
    title: "Awesome Support",
    text: "Eget adipiscing augue sit quam natoque ornare cursus viverra odio. Diam quam gravida ultricies velit",
  },
  {
    title: "Maximum Freedom",
    text: "Diam quam gravida ultricies velit duis consequat integer. Est aliquam posuere vel rhoncus massa volutpat in",
  },
  {
    title: "Flexibility On The Go",
    text: "Vitae pretium nulla sed quam id nisl semper. Vel non in proin egestas dis faucibus rhoncus. Iaculis dignissim aenean pellentesque nisl",
  },
] as const;

export const stats = [
  { value: "20k+", label: "Happy customers" },
  { value: "540+", label: "Count of cars" },
  { value: "25+", label: "Years of experience" },
] as const;

export const highlights = [
  "Velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper",
  "Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum",
  "Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor",
  "Quis nunc interdum gravida ullamcorper",
] as const;

export type Testimonial = {
  quote: string;
  name: string;
  company: string;
  photo: StaticImageData;
  /** CSS object-position, to center the face in the round crop. */
  photoPosition?: string;
};

export const testimonials: readonly Testimonial[] = [
  {
    quote:
      "Et aliquet netus at sapien pellentesque mollis nec dignissim maecenas. Amet erat volutpat quisque odio purus feugiat. In gravida neque",
    name: "Emanuel Boyle",
    company: "Kuphal LLC",
    photo: reviewer1Image,
  },
  {
    quote:
      "Purus consectetur varius quis urna phasellus enim mattis. Sem tincidunt tortor nunc egestas amet adipiscing ligula",
    name: "River Graves",
    company: "Glover - Orn",
    photo: reviewer2Image,
  },
  {
    quote:
      "Quam neque odio urna euismod felis. Sit egestas magna in quisque fames dapibus quis sapien magna. Nisl non eget sit pellentesque tristique et",
    name: "Ryder Malone",
    company: "Haag LLC",
    photo: reviewer3Image,
    photoPosition: "61% 0%",
  },
];

const placeholderAnswer =
  "Imperdiet ut tristique viverra nunc. Ultrices orci vel auctor cursus turpis nibh placerat massa. Fermentum urna ut at et in. Turpis aliquet cras hendrerit enim condimentum. Condimentum interdum risus bibendum urna. Augue aliquet varius faucibus ut integer tristique ut. Pellentesque id nibh sed nulla non nulla";

/** Only the first answer is in the design; the others reuse its placeholder text until real answers exist. */
export const faqs = [
  { question: "How does it work?", answer: placeholderAnswer },
  { question: "Can I rent a car without a credit card?", answer: placeholderAnswer },
  { question: "What are the requirements for renting a car?", answer: placeholderAnswer },
  {
    question: "Does Car Rental allow me to tow with or attach a hitch to the rental vehicle?",
    answer: placeholderAnswer,
  },
  { question: "Does Car Rental offer coverage products for purchase with my rental?", answer: placeholderAnswer },
] as const;
