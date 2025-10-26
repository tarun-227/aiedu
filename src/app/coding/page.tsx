'use client';

import dynamic from "next/dynamic";
import { Suspense } from "react";

// Use relative path to avoid alias errors
const CodingPageContent = dynamic(
  () => import("../../components/coding-page-content"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-screen w-full items-center justify-center">
        Loading Editor...
      </div>
    ),
  }
);

export default function CodingPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-full items-center justify-center">
          Loading Editor...
        </div>
      }
    >
      <CodingPageContent />
    </Suspense>
  );
}
