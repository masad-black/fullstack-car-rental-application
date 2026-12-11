import Image from "next/image";
import { Container } from "@/shared/ui/Container";
import factsTracks1Image from "@/assets/decor/facts-tracks-1.png";
import factsTracks2Image from "@/assets/decor/facts-tracks-2.png";
import factsCarImage from "@/assets/decor/facts-car.png";
import carIcon from "@/assets/icons/stats/car.svg";
import loveIcon from "@/assets/icons/stats/love.svg";
import calendarIcon from "@/assets/icons/stats/calendar.svg";
import speedometerIcon from "@/assets/icons/stats/speedometer.svg";

const facts = [
  { value: "540+", label: "cars", icon: carIcon, width: 40, height: 40 },
  { value: "20k+", label: "customers", icon: loveIcon, width: 32.7378, height: 31.9983 },
  { value: "25+", label: "Years", icon: calendarIcon, width: 34.5833, height: 32.5 },
  { value: "20m+", label: "Miles", icon: speedometerIcon, width: 40, height: 40 },
] as const;

export function FactsBanner() {
  return (
    <section id="about" aria-labelledby="facts-title">
      <Container className="py-[60px]">
        <div className="relative isolate overflow-hidden rounded-[20px] bg-brand px-6 py-[60px] sm:px-10 xl:h-[486px]">
          <Image
            src={factsTracks1Image}
            alt=""
            width={747}
            height={486}
            className="pointer-events-none absolute top-0 left-0 -z-10 max-w-none rounded-l-[20px]"
          />
          <Image
            src={factsTracks2Image}
            alt=""
            width={733}
            height={486}
            className="pointer-events-none absolute top-0 left-0 -z-10 max-w-none rounded-l-[20px]"
          />
          <Image
            src={factsCarImage}
            alt=""
            width={799}
            height={483}
            sizes="799px"
            className="pointer-events-none absolute top-[97px] left-[calc(50%-405px)] -z-10 h-[483px] w-[799px] max-w-none object-cover mix-blend-multiply"
          />

          <div className="mx-auto flex max-w-[756px] flex-col items-center gap-5 text-center text-white">
            <h2
              id="facts-title"
              className="text-[32px] leading-[1.17] font-bold capitalize md:text-[40px] lg:text-[36px] xl:text-[50px]"
            >
              Facts in numbers
            </h2>
            <p className="max-w-[712px] text-base">
              Amet cras hac orci lacus. Faucibus ipsum arcu lectus nibh sapien bibendum ullamcorper
              in. Diam tincidunt tincidunt erat at semper fermentum
            </p>
          </div>

          <ul className="mt-12 grid gap-4 sm:grid-cols-2 xl:mt-20 xl:flex xl:justify-center xl:gap-16">
            {facts.map((fact) => (
              <li
                key={fact.label}
                className="flex items-center gap-4 rounded-[20px] bg-white p-4 xl:w-[240px]"
              >
                <span className="flex h-[68px] w-[72px] shrink-0 items-center justify-center rounded-xl bg-accent">
                  <Image src={fact.icon} alt="" width={fact.width} height={fact.height} />
                </span>
                <p className="flex flex-col gap-2 capitalize">
                  <span className="text-2xl lg:text-xl xl:text-2xl font-bold">{fact.value}</span>
                  <span className="text-base font-semibold text-black/60">{fact.label}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
