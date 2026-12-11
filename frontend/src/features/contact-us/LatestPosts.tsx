import Image from "next/image";
import { Container } from "@/shared/ui/Container";
import { blogPosts, formatPostDate } from "./blogPosts";

export function LatestPosts() {
  return (
    <section aria-labelledby="latest-posts-title">
      <Container className="flex flex-col items-center gap-10 py-[60px]">
        <h2 id="latest-posts-title" className="text-center text-[32px] font-bold md:text-[40px] lg:text-[36px] xl:text-[50px]">
          Latest blog posts &amp; news
        </h2>
        <ul className="grid w-full gap-10 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">
          {blogPosts.map((post) => (
            <li key={post.id}>
              <article className="flex flex-col gap-5">
                <div className="relative h-[240px] overflow-hidden rounded-[20px]">
                  <Image
                    src={post.image.src}
                    alt={post.image.alt}
                    fill
                    sizes="(min-width: 1280px) 416px, (min-width: 640px) 45vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-5">
                  <h3 className="text-xl lg:text-lg xl:text-xl font-semibold">{post.title}</h3>
                  <p className="text-base text-black/60">
                    {post.category} / <time dateTime={post.publishedOn}>{formatPostDate(post.publishedOn)}</time>
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
