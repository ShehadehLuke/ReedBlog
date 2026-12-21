import Posts from "../../components/PostLists/Posts";

export default function LiteraryNonfiction() {
    return (
        <div className="m-12 flex flex-col gap-4">
            <h1 className="text-4xl font-bold text-center">Literary Nonfiction</h1>
            <Posts startPostNumber={0} numPosts={12} category="literary-nonfiction" textSize="lg"/>
        </div>  
    )
}