import PostList from "../components/PostList";

export default async function Home() {
  return (
    <>
    <div className="main-heading">
      <h1>Selamat Datang di Next JS News</h1>
      <p className="subtitle">Lorem ipsum, dolor sit amet consectetur adipisicing elit. 
        Quaerat ad molestiae distinctio suscipit quis corrupti reiciendis 
        incidunt quo inventore voluptates.</p>
    </div>
    <PostList/>
    </>
  );
}
