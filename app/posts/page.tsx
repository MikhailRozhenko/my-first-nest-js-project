import Link from 'next/link';

export default async function Posts() {
  const res = await fetch('https://dummyjson.com/posts');
  const data = await res.json();

  return (
    <div>
      <h1>Posts page</h1>
      <ul>
        {data.posts.map((post: any) => {
          return (
            <li key={post.id}>
              <Link href={`/posts/${post.id}`}>{post.title}</Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
