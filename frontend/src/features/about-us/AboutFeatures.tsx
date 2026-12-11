import { Container } from "@/shared/ui/Container";
import { features } from "./aboutContent";

export function AboutFeatures() {
  return (
    <section aria-labelledby="about-features-title">
      <Container className="flex flex-col gap-10 py-[60px] xl:flex-row xl:gap-20">
        <h2 id="about-features-title" className="text-[32px] font-bold md:text-[40px] lg:text-[36px] xl:max-w-[360px] xl:flex-1 xl:text-[50px]">
          Where every drive feels extraordinary
        </h2>
        <ul className="grid gap-x-6 gap-y-6 sm:grid-cols-2 xl:w-[856px] xl:shrink-0">
          {features.map((feature) => (
            <li key={feature.title} className="flex flex-col gap-5">
              <h3 className="text-[28px] lg:text-2xl xl:text-[28px] font-semibold">{feature.title}</h3>
              <p className="max-w-[382px] font-inter text-base leading-6">{feature.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
