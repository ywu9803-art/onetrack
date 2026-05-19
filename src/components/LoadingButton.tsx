"use client";

import { Loader2 } from "lucide-react";

type LoadingButtonProps = {
  isLoading: boolean;
  children: React.ReactNode;
  loadingText: string;
};

export function LoadingButton({ isLoading, children, loadingText }: LoadingButtonProps) {
  return (
    <button
      type="submit"
      disabled={isLoading}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#34302a] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
      {isLoading ? loadingText : children}
    </button>
  );
}
