import Link from "next/link";
import { Container } from "./Container";

type PageHeroProps = {
  title: string;
};

/** A page title with a "Home / <title>" breadcrumb, used at the top of inner pages. */
export function PageHero({ title }: PageHeroProps) {
  return (
    <Container className="flex min-h-[200px] flex-col items-center justify-center gap-5 py-10 text-center xl:h-[240px]">
      <h1 className="text-[40px] lg:text-[36px] font-bold xl:text-[50px]">{title}</h1>
      <nav aria-label="Breadcrumb">
        <ol className="flex gap-1 text-xl lg:text-lg xl:text-xl">
          <li className="text-[#9b9b9b]">
            <Link href="/" className="hover:text-brand">
              Home
            </Link>
            <span aria-hidden="true"> /</span>
          </li>
          <li aria-current="page">{title}</li>
        </ol>
      </nav>
    </Container>
  );
}
