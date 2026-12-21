import { client } from '@/sanity/client'
import { type SanityDocument } from 'next-sanity'
import Link from 'next/link'

export default async function Posts({startPostNumber, numPosts, category, textSize}: {startPostNumber: number, numPosts: number, category?: string, textSize: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | '6xl' | '7xl' | '8xl'}) {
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
                    <div className="flex flex-row items-center justify-start gap-4">
                        <p className="text-sm text-gray-500">{new Date(post.publishedAt).toLocaleDateString()}</p>
                        <Link href={`/blog/${post.slug.current}`} className="text-primary hover:text-primary/80 transition-colors hover:underline">Read</Link>
                    </div>
                    <hr/>
                </li>
            ))}
            </ul>
        </div>
    );
}