import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/layout/BrandMark";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Temporary landing page. Replaced by the Executive Overview in Task 4/6.
 */
export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-5 px-6">
      <BrandMark />
      <div className="space-y-2">
        <Eyebrow>Phase 0 · Design system review</Eyebrow>
        <h1 className="text-2xl font-semibold tracking-tighter">Combined Sequence Dashboard</h1>
        <p className="text-ink-2">
          The design system is ready for approval. The application shell and the nine screens are built after Gate 3.
        </p>
      </div>
      <div>
        <Button asChild variant="primary">
          <Link href="/design-system">
            Open design system <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </main>
  );
}
