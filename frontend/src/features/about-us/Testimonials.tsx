import Image from "next/image";
import quoteIcon from "@/assets/about/quote.svg";
import { Container } from "@/shared/ui/Container";
import { testimonials } from "./aboutContent";

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-title">
      <Container className="flex flex-col items-center gap-10 py-[60px]">
        <h2 id="testimonials-title" className="text-center text-[32px] font-bold md:text-[40px] lg:text-[36px] xl:text-[50px]">
          Reviews from our customers
        </h2>
        <ul className="grid w-full gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((testimonial) => (
            <li key={testimonial.name}>
              <figure className="relative flex h-[480px] flex-col overflow-hidden rounded-[20px] bg-[#f9f9f9]">
                <Image
                  src={quoteIcon}
                  alt=""
                  width={39}
                  height={32}
                  className="absolute top-[52px] left-[55px]"
                />
                <blockquote className="flex-1 px-9 pt-[128px] text-center text-xl lg:text-lg xl:text-xl font-medium">
                  <p>{testimonial.quote}</p>
                </blockquote>
                <figcaption className="flex h-[124px] flex-col items-center justify-end gap-1 bg-brand px-6 pb-6 text-center">
                  <span className="text-base text-white/60">{testimonial.company}</span>
                  <span className="text-xl lg:text-lg xl:text-xl font-semibold text-white">{testimonial.name}</span>
                </figcaption>
                <span className="absolute bottom-[82px] left-1/2 size-[84px] -translate-x-1/2 overflow-hidden rounded-full">
                  <Image
                    src={testimonial.photo}
                    alt={testimonial.name}
                    fill
                    sizes="84px"
                    className="object-cover"
                    style={testimonial.photoPosition ? { objectPosition: testimonial.photoPosition } : undefined}
                  />
                </span>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
