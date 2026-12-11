import { Container } from "@/shared/ui/Container";
import { stats } from "./aboutContent";

export function AboutStats() {
  return (
    <section aria-label="Car Rental in numbers">
      <Container className="py-[60px]">
        <dl className="flex flex-wrap justify-around gap-10 font-bold sm:justify-between xl:px-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <dt className="order-last text-xl lg:text-lg xl:text-xl">{stat.label}</dt>
              <dd className="text-[56px] text-brand md:text-[80px] lg:text-[60px] xl:text-[80px]">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
