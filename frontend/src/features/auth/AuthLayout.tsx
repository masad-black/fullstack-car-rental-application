import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import heroTracksImage from "@/assets/decor/hero-tracks.png";
import carFrontImage from "@/assets/decor/newsletter-car.svg";
import { Container } from "@/shared/ui/Container";

type AuthLayoutProps = {
  title: string;
  description: string;
  formTitle: string;
  /** The link under the form to the other auth page. */
  switchPrompt: { question: string; label: string; href: string };
  children: ReactNode;
};

/** The purple panel and white form card shared by the login and registration pages. */
export function AuthLayout({
  title,
  description,
  formTitle,
  switchPrompt,
  children,
}: AuthLayoutProps) {
  return (
    <main>
      <Container className="pb-[60px]">
        <div className="relative isolate grid gap-8 overflow-hidden rounded-[40px] bg-brand px-5 py-10 sm:px-10 lg:min-h-[640px] lg:grid-cols-[1fr_416px] lg:gap-11 xl:px-[72px] xl:py-[60px]">
          {/* Reaches past the panel so the image's own rounded corners are cut off. */}
          <div className="pointer-events-none absolute -inset-10 -z-10">
            <Image
              src={heroTracksImage}
              alt=""
              fill
              sizes="(min-width: 1440px) 1376px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <Image
            src={carFrontImage}
            alt=""
            width={520}
            height={520}
            className="pointer-events-none absolute -bottom-[150px] left-[-40px] -z-10 hidden max-w-none lg:block xl:left-[60px]"
          />

          <div className="text-white lg:pt-10">
            <h1 className="max-w-[560px] text-[32px] text-balance leading-[1.17] font-bold sm:text-[40px] xl:text-[50px]">
              {title}
            </h1>
            <p className="mt-4 max-w-[420px] text-base lg:mt-6">{description}</p>
          </div>

          <section
            aria-labelledby="auth-form-title"
            className="mx-auto flex w-full max-w-[480px] flex-col gap-8 self-center rounded-[20px] bg-white p-6 sm:p-10"
          >
            <h2
              id="auth-form-title"
              className="text-center text-2xl font-semibold xl:text-[28px]"
            >
              {formTitle}
            </h2>
            {children}
            <p className="text-center text-base">
              {switchPrompt.question}{" "}
              <Link
                href={switchPrompt.href}
                className="font-semibold whitespace-nowrap text-brand underline-offset-4 hover:underline"
              >
                {switchPrompt.label}
              </Link>
            </p>
          </section>
        </div>
      </Container>
    </main>
  );
}
