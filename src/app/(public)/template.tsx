"use client";

import * as React from "react";
import { PageTransition } from "@/components/motion/primitives";

export default function PublicTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
