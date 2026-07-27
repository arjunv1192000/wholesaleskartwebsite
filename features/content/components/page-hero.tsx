import { FadeIn } from "@/components/ui/motion";

export function PageHero({ eyebrow, title, description }: { eyebrow?: string; title: string; description: string }) {
  return (
    <section className="px-4 py-6">
      <FadeIn className="neo-panel relative mx-auto max-w-[1504px] overflow-hidden rounded-[36px] border border-white/70 p-8 md:p-12">
        <div className="absolute inset-0 luxury-grid opacity-25" />
        <div className="relative">
          {eyebrow ? <p className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-bold uppercase text-muted-foreground soft-icon">{eyebrow}</p> : null}
          <h1 className="mt-5 max-w-4xl text-balance text-4xl font-black tracking-tight md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">{description}</p>
        </div>
      </FadeIn>
    </section>
  );
}
