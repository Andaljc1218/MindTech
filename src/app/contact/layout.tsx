import type { Metadata } from "next";
import { createMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: `Contact Us | ${siteConfig.name}`,
  description:
    "Contact MindTech for program inquiries, applications, and training information. Visit our office in Quezon City.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
