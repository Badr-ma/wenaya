"use client";

import { LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

const loadAnimation = () => import("framer-motion").then(({ domAnimation }) => domAnimation);
const loadLayout = () => import("framer-motion").then(({ domMax }) => domMax);

export default function ShopMotion({ children, layout = false }: { children: ReactNode; layout?: boolean }) {
  return <LazyMotion features={layout ? loadLayout : loadAnimation}>{children}</LazyMotion>;
}
