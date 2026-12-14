import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-xl flex-col justify-center gap-6 px-6">
      <BrandMark />
      <div className="space-y-2">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="text-2xl font-semibold tracking-tighter">This page isn&apos;t on the dashboard</h1>
        <p className="text-ink-2">The link may be out of date. Head back to the executive overview to continue.</p>
      </div>
      <div>
        <Button asChild variant="primary">
          <Link href="/">Go to executive overview</Link>
        </Button>
      </div>
    </main>
  );
}
