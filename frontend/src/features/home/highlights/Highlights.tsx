import { CompositeIcon, type IconPiece } from "@/shared/ui/CompositeIcon";
import { Container } from "@/shared/ui/Container";
import { carIcon, locationIcon, walletIcon } from "./highlightIcons";

type Highlight = {
  title: string;
  description: string;
  icon: readonly IconPiece[];
};

const highlights: readonly Highlight[] = [
  {
    title: "Availability",
    description: "Diam tincidunt tincidunt erat at semper fermentum. Id ultricies quis",
    icon: locationIcon,
  },
  {
    title: "Comfort",
    description: "Gravida auctor fermentum morbi vulputate ac egestas orcietium convallis",
    icon: carIcon,
  },
  {
    title: "Savings",
    description: "Pretium convallis id diam sed commodo vestibulum lobortis volutpat",
    icon: walletIcon,
  },
];

export function Highlights() {
  return (
    <section aria-label="Why rent with us">
      <Container className="flex flex-col items-center gap-12 py-[60px] md:flex-row md:items-start md:justify-between md:gap-6">
        {highlights.map((highlight) => (
          <div
            key={highlight.title}
            className="flex max-w-[357px] flex-1 flex-col items-center gap-[29px] text-center"
          >
            <div className="flex flex-col items-center gap-5">
              <CompositeIcon pieces={highlight.icon} size={64} />
              <h2 className="text-2xl lg:text-xl xl:text-2xl font-semibold">{highlight.title}</h2>
            </div>
            <p className="font-inter text-base leading-6">{highlight.description}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
