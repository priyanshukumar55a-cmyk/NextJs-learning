import { Suspense } from "react";

async function Post({ params }) {
  const { slug } = await params;
  return <div>My Post: {slug}</div>;
}

export default function Page({ params }) {
  //   throw new Error("Error hai");

  return (
    <Suspense fallback={<div>Loading post...</div>}>
      <Post params={params} />
    </Suspense>
  );
}
