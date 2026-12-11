import { Container } from "@/shared/ui/Container";

const block = "animate-pulse rounded-xl bg-surface";
const thumbnails = ["first", "second", "third"];
const specCards = ["gearbox", "fuel", "doors", "air-conditioner", "seats", "distance"];

/** Placeholder with the page's layout, shown while the car loads. */
export function CarDetailsSkeleton() {
  return (
    <main aria-busy="true">
      <p className="sr-only" role="status">
        Loading car details…
      </p>
      <Container className="grid gap-12 py-[60px] xl:grid-cols-2 xl:gap-6">
        <div className="flex flex-col gap-5">
          <div className={`${block} h-12 w-48`} />
          <div className={`${block} h-12 w-32`} />
          <div className={`${block} h-[200px] sm:h-[303px]`} />
          <div className="grid grid-cols-3 gap-3 sm:flex sm:gap-6">
            {thumbnails.map((key) => (
              <div key={key} className={`${block} aspect-[7/5] sm:h-[100px] sm:w-[140px]`} />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-10">
          <div className={`${block} h-8 w-72`} />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
            {specCards.map((key) => (
              <div key={key} className={`${block} h-[148px]`} />
            ))}
          </div>
        </div>
      </Container>
    </main>
  );
}
