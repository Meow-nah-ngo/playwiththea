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
      className="font-mono text-xs uppercase tracking-widest text-neutral-500 hover:text-neutral-950 transition-colors"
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
          className="font-mono text-xs uppercase tracking-widest text-neutral-500"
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
      className="group text-right"
    >
      <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-400">
        Next Project →
      </span>
      <span className="font-serif italic text-2xl sm:text-3xl text-neutral-950 group-hover:text-primary transition-colors">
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
          className="group text-right"
        >
          <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-400">
            Next Project →
          </span>
          <span className="font-serif italic text-2xl sm:text-3xl text-neutral-950">
            {props.nextProjectTitle}
          </span>
        </Link>
      }
    >
      <NextProjectLinkContent {...props} />
    </Suspense>
  );
}