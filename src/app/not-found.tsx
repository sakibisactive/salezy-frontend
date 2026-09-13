import type { Metadata } from "next";
import SecondNotFound from "@/templates/second/pages/NotFoundPage";
import { withLayout } from "@/templates/registry";

export const metadata: Metadata = {
  title: "404 Not Found",
};

export default function NotFound() {
  return withLayout(<SecondNotFound />, "notFound");
}
