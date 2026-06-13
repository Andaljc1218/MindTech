import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: `Accomplishments | ${siteConfig.name}`,
  description:
    "Explore MindTech achievements including graduations, trainings, seminars, competitions, and community outreach.",
  path: "/accomplishments",
});

export default function AccomplishmentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
