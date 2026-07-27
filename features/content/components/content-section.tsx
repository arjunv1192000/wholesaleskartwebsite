import type { ReactNode } from "react";

export function ContentSection({ children }: { children: ReactNode }) {
  return (
    <section className="px-4 pb-16">
      <div className="mx-auto max-w-[1504px] rounded-[36px] border border-white/60 bg-white/24 p-4 shadow-premium backdrop-blur md:p-6">
        {children}
      </div>
    </section>
  );
}
