import Image from "next/image";
import chevronUpIcon from "@/assets/about/chevron-up.svg";
import { Container } from "@/shared/ui/Container";
import { faqs } from "./aboutContent";

/** Questions open and close with native <details>, so they work without JavaScript and with a keyboard. */
export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title">
      <Container className="flex flex-col items-center gap-10 py-[60px]">
        <h2 id="faq-title" className="text-center text-[32px] font-bold md:text-[40px] lg:text-[36px] xl:text-[50px]">
          Top Car Rental Questions
        </h2>
        <div className="flex w-full flex-col gap-6">
          {faqs.map((faq, index) => (
            <details
              key={faq.question}
              open={index === 0}
              className="group rounded-[20px] border-2 border-[#adb5bd] p-6 sm:p-10"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-xl font-semibold sm:text-2xl lg:text-xl xl:text-2xl [&::-webkit-details-marker]:hidden">
                {faq.question}
                <Image
                  src={chevronUpIcon}
                  alt=""
                  width={24}
                  height={24}
                  className="mt-1 shrink-0 rotate-180 transition-transform group-open:rotate-0"
                />
              </summary>
              <p className="mt-6 text-base leading-6 text-black/60 sm:text-xl lg:text-lg xl:text-xl">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
