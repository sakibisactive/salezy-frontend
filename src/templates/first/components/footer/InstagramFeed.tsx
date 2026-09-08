import Image from "next/image";
import type { InstagramFeed as InstagramFeedData } from '@/templates/first/types';

export interface InstagramFeedProps {
  feed: InstagramFeedData;
}

export function InstagramFeed({ feed }: InstagramFeedProps) {
  const titleId = "footer-instagram";

  return (
    <section aria-labelledby={titleId} className="flex flex-col items-start gap-6">
      <h2 id={titleId} className="text-base font-bold text-brand">
        {feed.title}
      </h2>

      <ul className="grid w-[177px] grid-cols-2 overflow-hidden rounded-md">
        {feed.posts.map((post) => (
          <li key={post.id} className="flex">

            <Image
              src={post.src}
              alt={post.alt}
              width={post.width}
              height={post.height}
              unoptimized
              className="size-[88.5px] object-cover"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
