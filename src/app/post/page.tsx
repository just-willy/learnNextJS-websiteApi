import { getAllPost } from "@/src/lib/api";
import Link from "next/link";
import { Post } from "@/src/types/post";

export async function PageList() {
    const posts: Post[] = (await getAllPost()) || [];
  return (
         <div className="post-list">
        {posts.map((post) => (
          <div className="post-item" key={post.id}>
            <h1>{`id: ${post.id}`}</h1>
            <h2>{`title: ${post.title}`}</h2>
            <p>{`body: ${post.body}`}</p>
          </div>
        ))}
      </div>
  )
}

export default PageList