import { cn } from "@/lib/utils";
import { LOADING_COPY } from "@/lib/data/ui";
import type { HTMLAttributes, ReactNode } from "react";

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" {...props} className={cn("rounded-xl bg-surface-elevated motion-safe:animate-pulse", className)} />;
}

function LoadingRegion({ children, className }: { children: ReactNode; className?: string }) {
  return <div role="status" aria-busy="true" className={className}><span className="sr-only">{LOADING_COPY.loading}</span><div aria-hidden="true">{children}</div></div>;
}

export function MockupSkeleton() {
  return <LoadingRegion className="w-full max-w-72"><Skeleton className="h-62.5 rounded-3xl" /></LoadingRegion>;
}

export function ProcessSkeleton() {
  return <LoadingRegion className="w-full"><div className="grid grid-cols-1 gap-8 lg:grid-cols-2"><div className="flex flex-col gap-4"><Skeleton className="h-12 w-3/4" /><Skeleton className="h-24 w-full" /><Skeleton className="h-48 w-full" /></div><Skeleton className="h-96 w-full rounded-3xl" /></div></LoadingRegion>;
}

export function TechStackSkeleton() {
  return <LoadingRegion className="w-full"><div className="flex flex-col gap-8"><Skeleton className="h-12 w-full max-w-2xl self-center rounded-full" /><div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="h-36" />)}</div></div></LoadingRegion>;
}
