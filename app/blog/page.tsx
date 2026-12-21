import Posts from "../../components/PostLists/Posts";

export default async function Blog() {
    return (
        <div className="m-12 flex flex-col gap-4">
            <h1 className="text-4xl font-bold text-center">Blog</h1>
            <Posts startPostNumber={0} numPosts={12} textSize="lg"/>
        </div>
    );
}