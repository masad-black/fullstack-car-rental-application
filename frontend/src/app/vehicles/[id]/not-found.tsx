import Link from "next/link";
import { Container } from "@/shared/ui/Container";

export default function CarNotFound() {
  return (
    <main>
      <Container className="flex flex-col items-center gap-6 py-[120px] text-center">
        <h1 className="text-[32px] font-bold md:text-[40px] lg:text-[36px] xl:text-[40px]">We couldn&apos;t find that car</h1>
        <p className="text-base text-black/60">It may have been removed, or the link is wrong.</p>
        <Link
          href="/vehicles"
          className="flex h-[50px] items-center justify-center rounded-xl bg-brand px-7 font-inter text-base font-semibold text-white hover:brightness-110"
        >
          See all vehicles
        </Link>
      </Container>
    </main>
  );
}
