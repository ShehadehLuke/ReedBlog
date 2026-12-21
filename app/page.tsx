import Link from "next/link";
import Posts from "../components/PostLists/Posts";
import NewsletterForm from "../components/NewsletterForm";
import { Card, CardContent } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRightIcon } from "lucide-react";
import PostsWButton from "@/components/PostLists/PostsWButton";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center font-sans gap-4 m-12">
      <h1 className="text-4xl font-bold">Reed Blog</h1>
      <Card className="w-1/2">
        <CardContent>
          <p className="text-lg">Welcome to the Reed Blog! Here I write about all the things that capture my interest. Whether that be writings about technology or my life, fiction, history, or current events. If you want to stay up to date with my latest posts, you can subscribe to my newsletter below.</p>
        </CardContent>
      </Card>
      <NewsletterForm />
      <div className="flex flex-row items-start justify-between w-1/3">
        <div className="flex flex-col gap-4 w-full">
            <h3 className="text-2xl font-bold">Latest Posts</h3>
            <PostsWButton startPostNumber={0} numPosts={3} buttonText="Read" textSize="lg" />
        </div>
        <Link href="/blog" className={`${buttonVariants({ variant: "default", size: "lg"})} w-1/6 text-white`}>Blog<ArrowRightIcon className="w-4 h-4" /></Link>
      </div>
    </div>
  );
}
