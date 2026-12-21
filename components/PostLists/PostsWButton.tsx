import { client } from '@/sanity/client'
import { type SanityDocument } from 'next-sanity'
import Link from 'next/link'
import { buttonVariants } from '../ui/button';
import { ArrowRightIcon } from 'lucide-react';

export default async function PostsWButton({startPostNumber, numPosts, category, buttonText, textSize}: {startPostNumber: number, numPosts: number, category?: string, buttonText: string, textSize: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl'}) 
{
    let query: string;
    if (category) {
        query = `*[
            _type == "post"
            && defined(slug.current)
            && category == "${category}"
          ]|order(publishedAt desc)[${startPostNumber}...${startPostNumber + numPosts}]{_id, title, slug, publishedAt}`;
    } else {
        query = `*[
            _type == "post"
            && defined(slug.current)
          ]|order(publishedAt desc)[${startPostNumber}...${startPostNumber + numPosts}]{_id, title, slug, publishedAt}`;
    }
    const options = { next: { revalidate: 60 }};
    const posts = await client.fetch<SanityDocument[]>(query, {}, options)
    return (
        <div>
            <ul className="list-none p-0 m-0">
            {posts.map((post) => (
                <li key={post._id}>
                    <p className={`text-${textSize} font-bold`}>{post.title}</p>
                    <div className="flex flex-row items-center justify-between">
                    <p className="text-sm text-gray-500">{new Date(post.publishedAt).toLocaleDateString()}</p>
                        <Link href={`/blog/${post.slug.current}`} className={`${buttonVariants({ variant: "default", size: "lg"})} text-white mt-2 mb-4`}>{buttonText}<ArrowRightIcon className="w-4 h-4" /></Link>
                    </div>
                    <hr/>
                </li>
            ))}
            </ul>
        </div>
    );
}