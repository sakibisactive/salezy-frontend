import type { Metadata } from "next";
import { getLayout, resolvePage, templateFor } from "@/templates/registry";
import { getSiteConfig } from "@/lib/api/siteConfig";

export async function generateMetadata(): Promise<Metadata> {
  const config = await getSiteConfig();
  return {
    title: {
      absolute: config.name,
    },
  };
}

const template = templateFor("home");
const Layout = getLayout(template);
const HomePage = resolvePage("home");

export default function RootPage() {
  return <Layout>{HomePage ? <HomePage /> : null}</Layout>;
}
