"use client";

import { useEffect } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ERRORS } from "@/lib/content/errors";
import { reportLovableError } from "@/lib/lovable-error-reporting";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    reportLovableError(error, { boundary: "next_app_error" });
  }, [error]);

  const t = ERRORS.en.error;
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">{t.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <Button onClick={reset}>{t.retry}</Button>
          <Button asChild variant="outline">
            <Link href="/">{t.home}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
