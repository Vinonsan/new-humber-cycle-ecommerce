"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Button from "@/app/Components/Button";

export default function NotFoundActions() {
  const router = useRouter();

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Button
        type="button"
        tone="neutral"
        variant="soft"
        rounded="full"
        onClick={() => router.back()}
      >
        Go Back
      </Button>

      <Button asChild tone="secondary" variant="solid" rounded="full">
        <Link href="/">Go Home</Link>
      </Button>
    </div>
  );
}
