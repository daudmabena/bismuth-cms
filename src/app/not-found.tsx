import type { Metadata } from "next";
import { ContextualNotFound } from "@/components/not-found/contextual-not-found";

export const metadata: Metadata = {
  title: "Page not found — Bismuth CMS",
};

export default function NotFound() {
  return <ContextualNotFound />;
}
