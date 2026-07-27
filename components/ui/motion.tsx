"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export function FadeIn(props: HTMLMotionProps<"div">) {
  return <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: "easeOut" }} {...props} />;
}

export function HoverLift(props: HTMLMotionProps<"div">) {
  return <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }} {...props} />;
}
