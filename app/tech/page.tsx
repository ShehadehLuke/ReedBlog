import Posts from "../../components/PostLists/Posts";

export default function Tech() {
    return (
        <div className="m-12 flex flex-col gap-4">
            <h1 className="text-4xl font-bold text-center">Tech</h1>
            <Posts startPostNumber={0} numPosts={12} category="tech" textSize="lg"/>
        </div>
    )
}