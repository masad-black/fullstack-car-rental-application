import Image from "next/image";
import checkIcon from "@/assets/about/check.svg";
import roadMemoriesImage from "@/assets/about/road-memories.png";
import { Container } from "@/shared/ui/Container";
import { highlights } from "./aboutContent";

export function RoadMemories() {
  return (
    <section aria-labelledby="road-memories-title">
      <Container className="grid items-center gap-10 py-[60px] xl:grid-cols-[643px_550px] xl:justify-between xl:pl-[89px]">
        <div className="flex flex-col gap-10">
          <h2 id="road-memories-title" className="text-[32px] font-bold md:text-[40px] lg:text-[36px] xl:text-[50px]">
            Unlock unforgettable memories on the road
          </h2>
          <p className="text-base text-black/60">
            Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc
            interdum gravida ullamcorper
          </p>
          <ul className="grid gap-10 sm:grid-cols-2">
            {highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5 text-base text-black/60">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand">
                  <Image src={checkIcon} alt="" width={20} height={20} />
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[550/549] w-full overflow-hidden rounded-[20px] xl:w-[550px]">
          {/* Mirrored horizontally, as in the design file. */}
          <Image
            src={roadMemoriesImage}
            alt="Driver looking out over the road"
            fill
            sizes="(min-width: 1280px) 550px, 90vw"
            className="-scale-x-100 object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
