import Link from "next/link";
import { getLastPost } from "../lib/api";


export async function PostList() {
    const posts = await getLastPost();
  return (
         <div className="post-list">
        {posts.map((post) => (
          <div className="post-item" key={post.id}>
            <h2><Link href={`/post/${post.id}`}>{post.title}</Link></h2>
          </div>
        ))}
      </div>
  )
}

export default PostList