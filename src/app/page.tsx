import type { Metadata } from "next";

import { ROUTES } from "@/constants/routes";
import { HomePage } from "@/features/home/HomePage";

export const metadata: Metadata = { alternates: { canonical: ROUTES.home } };

export default function Home() {
  return <HomePage />;
}
