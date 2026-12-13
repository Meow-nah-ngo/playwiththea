"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function BackLinkContent({ defaultFolderId }: { defaultFolderId: string }) {
  const searchParams = useSearchParams();
  const backFolder = searchParams.get("from") || defaultFolderId;

  return (
    <Link
      href={`/projects?folder=${backFolder}`}
      className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-neutral-500 hover:text-neutral-950 transition-colors"
    >
      ← Back to Tracks
    </Link>
  );
}

export function CaseStudyBackLink({
  defaultFolderId,
}: {
  defaultFolderId: string;
}) {
  return (
    <Suspense
      fallback={
        <Link
          href={`/projects?folder=${defaultFolderId}`}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-neutral-500"
        >
          ← Back to Tracks
        </Link>
      }
    >
      <BackLinkContent defaultFolderId={defaultFolderId} />
    </Suspense>
  );
}

function NextProjectLinkContent({
  nextProjectId,
  nextProjectTitle,
  defaultFolderId,
}: {
  nextProjectId: string;
  nextProjectTitle: string;
  defaultFolderId: string;
}) {
  const searchParams = useSearchParams();
  const backFolder = searchParams.get("from") || defaultFolderId;

  return (
    <Link
      href={`/projects/${nextProjectId}?from=${backFolder}`}
      className="group text-right max-w-[260px] sm:max-w-md"
    >
      <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-400">
        Next Project →
      </span>
      <span className="block font-serif italic text-xl sm:text-3xl text-neutral-950 group-hover:text-primary transition-colors leading-snug mt-0.5">
        {nextProjectTitle}
      </span>
    </Link>
  );
}

export function CaseStudyNextLink(props: {
  nextProjectId: string;
  nextProjectTitle: string;
  defaultFolderId: string;
}) {
  return (
    <Suspense
      fallback={
        <Link
          href={`/projects/${props.nextProjectId}?from=${props.defaultFolderId}`}
          className="group text-right max-w-[260px] sm:max-w-md"
        >
          <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Next Project →
          </span>
          <span className="block font-serif italic text-xl sm:text-3xl text-neutral-950 leading-snug mt-0.5">
            {props.nextProjectTitle}
          </span>
        </Link>
      }
    >
      <NextProjectLinkContent {...props} />
    </Suspense>
  );
}