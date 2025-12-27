import Link from "next/link";
import Todo from "../components/todo";

const PostsPage = async () => {
    const result = await fetch("https://jsonplaceholder.typicode.com/posts", {
        next: {
            revalidate: 120,
        }
    });
    const posts = await result.json();

    const postsJSX = posts.map(post => {
        return (

            <Link href={`/posts/${post.id}`} key={post.id}
                style={{
                    width: "70%",
                    background: "white",
                    padding: "10px",
                    borderRadius: "8px",
                    color: "black",
                    marginTop: "20px",
                }}>
                <h1>{post.title}</h1>
                <p>{post.body}</p>
            </Link>

        )
    })


    return (
        <div>
            <h1>Posts Page</h1>

            {/* Posts */}
            <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column"
            }}>{postsJSX}</div>
            {/* === Posts === */}
        </div>
    )
}

export default PostsPage