import PostDeatils from "@/app/components/postDetails";
import { Suspense } from "react";


const PostDeatilsPage = async ({ params }) => {
    const postId = params.postId;

    const loadingJsx = (<div><p>Loading...</p></div>)
    return (
        <div style={{ padding: "20px" }}>
            <h1>Post Details</h1>

            <Suspense fallback={loadingJsx}>
                <PostDeatils postId={postId} />
            </Suspense>
        </div>
    )
}

export default PostDeatilsPage