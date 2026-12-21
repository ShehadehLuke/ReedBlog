import Posts from "../../components/PostLists/Posts";

export default function Fiction() {
    return (
        <div className="m-12 flex flex-col gap-4">
            <h1 className="text-4xl font-bold text-center">Fiction</h1>
            <Posts startPostNumber={0} numPosts={12} category="fiction" textSize="lg"/>
        </div>
    )
}