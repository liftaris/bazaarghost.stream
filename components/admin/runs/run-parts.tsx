"use client";

import { useAuth } from "@/components/auth/auth-provider";
import { cn } from "@/lib/utils";
import { MONO } from "../constants";
import type { RunRequester, Viewer } from "../lib/runs";

/** The signed-in operator, so their own runs read by name. */
export function useViewer(): Viewer | null {
  const { state } = useAuth();
  return state.status === "authenticated" ? { userId: state.identity.userId, name: state.identity.name } : null;
}

/** Who asked for a run; another operator shows as their user id in mono. */
export function RunOrigin({ requester }: { requester: RunRequester }) {
  return (
    <span className="min-w-0">
      {requester.label}
      {requester.userId && (
        <>
          {" · "}
          <span className={cn("text-xs break-all", MONO)}>{requester.userId}</span>
        </>
      )}
    </span>
  );
}
