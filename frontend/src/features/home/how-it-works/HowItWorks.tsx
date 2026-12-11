import Image from "next/image";
import { Container } from "@/shared/ui/Container";
import aboutImage from "@/assets/photos/about.png";

const steps = [
  {
    title: "Erat at semper",
    description:
      "Non amet fermentum est in enim at sit ullamcorper. Sit elementum rhoncus nullam feugiat. Risus sem fermentum dui ornare praesent. Aliquam adipiscing velit semper morbi.",
  },
  {
    title: "Urna nec vivamus risus duis arcu",
    description:
      "Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper",
  },
  {
    title: "Lobortis euismod imperdiet tempus",
    description:
      "Viverra scelerisque mauris et nullam molestie et. Augue adipiscing praesent nisl cras nunc luctus viverra nisi",
  },
  {
    title: "Cras nulla aliquet nam eleifend amet et",
    description:
      "Aliquam adipiscing velit semper morbi. Purus non eu cursus porttitor tristique et gravida. Quis nunc interdum gravida ullamcorper sed integer. Quisque eleifend tincidunt vulputate libero",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="details" aria-label="How renting works">
      <Container className="py-[60px]">
        <div className="flex flex-col items-center gap-12 xl:flex-row xl:gap-[110px] xl:pl-[86px]">
          <div className="relative aspect-[550/549] w-full max-w-[550px] shrink-0 overflow-hidden rounded-[20px]">
            <Image
              src={aboutImage}
              alt=""
              fill
              sizes="(min-width: 640px) 550px, 90vw"
              className="object-cover"
            />
          </div>

          <ol className="flex w-full max-w-[550px] flex-col gap-7">
            {steps.map((step, index) => (
              <li key={step.title} className="flex flex-col gap-5">
                <div className="flex items-end gap-4">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand text-base font-semibold text-white"
                  >
                    {index + 1}
                  </span>
                  <h3 className="truncate text-xl lg:text-lg xl:text-xl font-semibold">{step.title}</h3>
                </div>
                <p className="line-clamp-3 text-base text-black/60">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
