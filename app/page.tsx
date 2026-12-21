// import { useState } from "react";
"use client";
import { submitAction } from "@/actions/form";
import { useRef } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

// const methods = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"];

export default function Home() {
  const { data: session } = useSession();
  console.log(session);
  
  if (session) {
    return (
      <div className="w-2/3 mx-auto my-12">
        <h1 className="text-2xl font-bold mb-6">
          Welcome, {session.user?.name}
        </h1>
        <button onClick={() => signOut()} className="border border-white p-1">
          Sign out
        </button>
      </div>
    );
  }

  return (
    <div className="w-2/3 mx-auto my-12">
      <h1 className="text-2xl font-bold mb-6">Welcome to the App</h1>
      <div className="mb-4 *:flex *:gap-2">
        <button
          onClick={() => signIn("github")}
          className="border border-white p-1"
        >
          Sign in using GitHub
        </button>
        <button
          onClick={() => signIn("google")}
          className="border border-white p-1"
        >
          Sign in using Google
        </button>
      </div>
    </div>
  );
}

// let ref = useRef<HTMLFormElement>(null);
// return (
//   <div className="w-2/3 mx-auto my-12">
//     <form
//       ref={ref}
//       action={(e) => {
//         submitAction(e);
//         ref.current?.reset();
//       }}
//     >
//       <div>
//         <label htmlFor="name" className="mr-6">
//           Name
//         </label>
//         <input
//           name="name"
//           id="name"
//           type="text"
//           className="text-white border border-white"
//         />
//       </div>
//       <div>
//         <label htmlFor="add" className="mr-6">
//           Address
//         </label>
//         <input
//           name="add"
//           id="add"
//           type="text"
//           className="text-white border border-white"
//         />
//       </div>
//       <div className="mt-6">
//         <button className="border border-white p-1">Submit</button>
//       </div>
//     </form>
//   </div>
// );

// const [itemId, setItemId] = useState("1");
// const [name, setName] = useState("Priyanshu");
// const [active, setActive] = useState(true);
// const [response, setResponse] = useState("");
// const [loading, setLoading] = useState("");

// async function callApi(method: string) {
//   setLoading(method);
//   setResponse("");

//   try {
//     const id = Number(itemId);
//     const options: RequestInit = { method };

//     if (method === "POST") {
//       options.headers = { "Content-Type": "application/json" };
//       options.body = JSON.stringify({ name, active });
//     } else if (["PUT", "PATCH", "DELETE"].includes(method)) {
//       options.headers = { "Content-Type": "application/json" };
//       options.body = JSON.stringify({ id, name, active });
//     }

//     const url =
//       method === "GET" && id
//         ? `/api/add?id=${id}`
//         : "/api/add";
//     const res = await fetch(url, options);

//     let body: unknown;
//     if (method === "HEAD") {
//       body = {
//         status: res.status,
//         itemCount: res.headers.get("X-Item-Count"),
//       };
//     } else if (method === "OPTIONS") {
//       body = {
//         status: res.status,
//         allow: res.headers.get("Allow"),
//         allowedMethods: res.headers.get("Access-Control-Allow-Methods"),
//       };
//     } else {
//       body = await res.json();
//     }

//     setResponse(
//       JSON.stringify(
//         { status: res.status, statusText: res.statusText, body },
//         null,
//         2
//       )
//     );
//   } catch (error) {
//     setResponse(
//       JSON.stringify(
//         {
//           success: false,
//           message: error instanceof Error ? error.message : "Request failed",
//         },
//         null,
//         2
//       )
//     );
//   } finally {
//     setLoading("");
//   }
// }

// return (
//   <main className="mx-auto max-w-3xl p-6">
//     <h1 className="mb-6 text-2xl font-bold">Next.js API Routes Demo</h1>

//     <div className="mb-5 grid gap-4 rounded-lg border border-gray-300 p-4 sm:grid-cols-3">
//       <label className="flex flex-col gap-1">
//         Item ID
//         <input
//           type="number"
//           min="1"
//           value={itemId}
//           onChange={(event) => setItemId(event.target.value)}
//           className="rounded border border-gray-300 px-3 py-2"
//         />
//       </label>

//       <label className="flex flex-col gap-1">
//         Name
//         <input
//           value={name}
//           onChange={(event) => setName(event.target.value)}
//           className="rounded border border-gray-300 px-3 py-2"
//         />
//       </label>

//       <label className="flex items-center gap-2 pt-6">
//         <input
//           type="checkbox"
//           checked={active}
//           onChange={(event) => setActive(event.target.checked)}
//         />
//         Active
//       </label>
//     </div>

//     <div className="mb-5 flex flex-wrap gap-2">
//       {methods.map((method) => (
//         <button
//           key={method}
//           type="button"
//           onClick={() => callApi(method)}
//           disabled={loading !== ""}
//           className="rounded bg-blue-600 px-4 py-2 font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
//         >
//           {loading === method ? "Loading..." : method}
//         </button>
//       ))}
//     </div>

//     <section className="rounded-lg bg-gray-950 p-4">
//       <h2 className="mb-2 font-semibold text-white">Response</h2>
//       <pre className="min-h-32 overflow-auto whitespace-pre-wrap text-sm text-green-300">
//         {response || "Choose a method to test the API."}
//       </pre>
//     </section>
//   </main>
// );
// }
