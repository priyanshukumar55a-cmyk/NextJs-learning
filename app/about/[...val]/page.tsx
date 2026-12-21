import { Suspense } from "react";

type PageProps = {
  params: Promise<{ val: string[] }>;
};

async function AboutContent({ params }: PageProps) {
  const { val } = await params;
  console.log(val);
  

  return (
    <div>
      I am about page. Path: /{val.join("/")}
    </div>
  );
}

export default function Page({ params }: PageProps) {
  return (
    <Suspense fallback={<div>Loading about page...</div>}>
      <AboutContent params={params} />
    </Suspense>
  );
}
