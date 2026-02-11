import { getDetailPost } from "@/src/lib/api"

export async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const post = await getDetailPost(Number(id))
  console.log(post);
  return(
    <div className="post-detail">
      <h1>{post.title}</h1>
      <p className="content">{post.body}</p>
    </div>
  )
}

export default page