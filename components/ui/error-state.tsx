import { AlertTriangle } from "lucide-react";

export function ErrorState({ title = "Something went wrong", message }: { title?: string; message: string }) {
  return (
    <div role="alert" className="rounded-[24px] border border-destructive/20 bg-white/78 p-5 text-sm soft-icon">
      <div className="flex gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 text-destructive" aria-hidden="true" />
        <div>
          <p className="font-semibold text-destructive">{title}</p>
          <p className="mt-1 text-muted-foreground">{message}</p>
        </div>
      </div>
    </div>
  );
}
