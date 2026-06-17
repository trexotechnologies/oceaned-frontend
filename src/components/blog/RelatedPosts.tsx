"use client";

import { useGetRelatedPostsQuery } from "@/store/api/postsApi";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import PostCard from "./PostCard";

export default function RelatedPosts({ postId }: { postId: string }) {
  const { data: related } = useGetRelatedPostsQuery(postId);
  if (!related || related.length === 0) return null;

  return (
    <section className="mt-16">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">Keep reading</h2>
      </div>
      <Carousel opts={{ align: "start" }} className="w-full">
        <CarouselContent className="-ml-4">
          {related.map((post) => (
            <CarouselItem
              key={post.id}
              className="pl-4 sm:basis-1/2 lg:basis-1/3"
            >
              <PostCard post={post} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex" />
        <CarouselNext className="hidden sm:flex" />
      </Carousel>
    </section>
  );
}
