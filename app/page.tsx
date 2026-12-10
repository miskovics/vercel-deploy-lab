import { Suspense } from "react";
import { Today } from "./today";

const greeting = process.env.NEXT_PUBLIC_GREETING || "Hello from Vercel";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
        {greeting}
      </h1>
      <p className="text-xl text-zinc-700 dark:text-zinc-300">
        Built during the Building with AI agents course.
      </p>
      <p className="text-lg text-zinc-600 dark:text-zinc-400">
        <Suspense fallback={<span>&nbsp;</span>}>
          <Today />
        </Suspense>
      </p>
    </main>
  );
}
