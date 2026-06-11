"use client";

// SearchModal renders null until opened — safe to include in SSR, no hydration mismatch.
import SearchModal from "@/components/SearchModal";

export default function SearchModalRoot() {
  return <SearchModal />;
}
