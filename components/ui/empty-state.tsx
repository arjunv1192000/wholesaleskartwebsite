import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: { label: string; href: string };
};

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <section className="neo-panel flex min-h-80 flex-col items-center justify-center rounded-[32px] border border-white/70 p-8 text-center">
      <span className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-white soft-icon">
        <Icon className="h-7 w-7 text-foreground" aria-hidden="true" />
      </span>
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{description}</p>
      {action ? (
        <Button asChild className="mt-6 rounded-full bg-[#dfff45] text-foreground hover:bg-[#d2ff22]">
          <a href={action.href}>{action.label}</a>
        </Button>
      ) : null}
    </section>
  );
}
