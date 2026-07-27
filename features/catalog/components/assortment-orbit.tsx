"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Boxes, CreditCard, PackageCheck, ScanLine } from "lucide-react";

const nodes = [
  { label: "Catalog", value: "2.4k SKUs", icon: Boxes, x: "8%", y: "16%" },
  { label: "Carts", value: "118 active", icon: ScanLine, x: "67%", y: "12%" },
  { label: "Checkout", value: "99.8% uptime", icon: CreditCard, x: "58%", y: "70%" },
  { label: "Orders", value: "4-7 day ship", icon: PackageCheck, x: "12%", y: "68%" }
];

export function AssortmentOrbit() {
  return (
    <div className="dark-premium relative min-h-[520px] overflow-hidden rounded-lg border border-white/10 p-4 text-white shadow-premium">
      <div className="absolute inset-0 luxury-grid opacity-20" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
        animate={{ rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      />

      <div className="absolute left-1/2 top-1/2 z-10 w-56 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/16 bg-white/12 p-5 shadow-glass backdrop-blur-xl">
        <p className="text-xs font-bold uppercase text-teal-100">Wholesale engine</p>
        <p className="mt-3 text-4xl font-black tracking-tight">$842k</p>
        <p className="mt-2 text-sm text-white/70">Projected monthly replenishment volume</p>
        <div className="mt-5 h-2 rounded-full bg-white/12">
          <motion.div className="h-2 rounded-full bg-teal-300" initial={{ width: "24%" }} animate={{ width: "76%" }} transition={{ duration: 1.2, ease: "easeOut" }} />
        </div>
      </div>

      {nodes.map((node, index) => (
        <motion.div
          key={node.label}
          className="absolute z-20 w-40 rounded-lg border border-white/14 bg-white/12 p-4 backdrop-blur-xl"
          style={{ left: node.x, top: node.y }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.12, duration: 0.5 }}
          whileHover={{ scale: 1.04, y: -4 }}
        >
          <node.icon className="h-5 w-5 text-teal-200" />
          <p className="mt-3 text-xs font-bold uppercase text-white/58">{node.label}</p>
          <p className="mt-1 text-sm font-black">{node.value}</p>
        </motion.div>
      ))}

      <div className="absolute inset-x-4 bottom-4 z-20 rounded-lg border border-white/14 bg-white/12 p-4 backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase text-white/58">Buyer signal</p>
            <p className="mt-1 text-sm font-semibold">Luxury studio capsule is trending up 18%</p>
          </div>
          <ArrowUpRight className="h-5 w-5 text-teal-200" />
        </div>
      </div>
    </div>
  );
}
