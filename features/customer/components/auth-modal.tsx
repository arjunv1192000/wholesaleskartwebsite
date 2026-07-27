"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { CheckCircle2, LockKeyhole, LogOut, UserRound, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useDemoAuth } from "@/features/customer/lib/demo-auth";

type AuthMode = "login" | "register";

type AuthModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  trigger?: ReactNode;
};

export function AuthModal({ open, onOpenChange, trigger }: AuthModalProps) {
  const { customer, login, logout } = useDemoAuth();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const displayName = customer?.name || customer?.email.split("@")[0] || "Buyer";

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger ? <Dialog.Trigger asChild>{trigger}</Dialog.Trigger> : null}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/20 backdrop-blur-sm" />
        <Dialog.Content className="neo-panel fixed left-1/2 top-1/2 z-50 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-[32px] border border-white/70 p-5 shadow-premium md:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Dialog.Title className="text-2xl font-black tracking-tight">
                {customer ? "Buyer account" : mode === "login" ? "Welcome back" : "Create buyer profile"}
              </Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-6 text-muted-foreground">
                {customer ? "This is a frontend demo session. Shopify customer auth can be connected later." : "Use any email/password for this demo stage."}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" className="shrink-0 rounded-full bg-white soft-icon" aria-label="Close account modal">
                <X className="h-5 w-5" />
              </Button>
            </Dialog.Close>
          </div>

          {customer ? (
            <div className="mt-6 grid gap-4">
              <div className="rounded-[28px] bg-white/80 p-5 soft-icon">
                <div className="flex items-center gap-4">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-foreground text-lg font-black text-background">
                    {displayName.slice(0, 1).toUpperCase()}
                  </span>
                  <div>
                    <p className="text-lg font-black">{displayName}</p>
                    <p className="text-sm font-semibold text-muted-foreground">{customer.email}</p>
                    {customer.company ? <p className="text-sm text-muted-foreground">{customer.company}</p> : null}
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Button asChild className="h-12 rounded-full bg-[#dfff45] text-foreground hover:bg-[#d2ff22]" onClick={() => onOpenChange(false)}>
                  <Link href="/customer"><UserRound className="h-5 w-5" /> Dashboard</Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="h-12 rounded-full"
                  onClick={() => {
                    logout();
                    setSubmitted(false);
                  }}
                >
                  <LogOut className="h-5 w-5" /> Logout
                </Button>
              </div>
            </div>
          ) : (
            <form
              className="mt-6 grid gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                const fallbackName = email.split("@")[0] || "Wholesale Buyer";
                login({ name: mode === "register" ? name || fallbackName : fallbackName, email, company: mode === "register" ? company : undefined });
                setSubmitted(true);
              }}
            >
              <div className="grid grid-cols-2 gap-2 rounded-full bg-white/72 p-1 soft-icon">
                <button type="button" onClick={() => setMode("login")} className={`focus-ring rounded-full px-4 py-3 text-sm font-black ${mode === "login" ? "bg-foreground text-background" : "text-muted-foreground"}`}>
                  Login
                </button>
                <button type="button" onClick={() => setMode("register")} className={`focus-ring rounded-full px-4 py-3 text-sm font-black ${mode === "register" ? "bg-foreground text-background" : "text-muted-foreground"}`}>
                  Register
                </button>
              </div>

              {mode === "register" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="grid gap-2">
                    <Label htmlFor="modal-name">Name</Label>
                    <Input id="modal-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" placeholder="Avery Morgan" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="modal-company">Company</Label>
                    <Input id="modal-company" value={company} onChange={(event) => setCompany(event.target.value)} autoComplete="organization" placeholder="Acme Retail" />
                  </div>
                </div>
              ) : null}

              <div className="grid gap-2">
                <Label htmlFor="modal-email">Email</Label>
                <Input id="modal-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" placeholder="buyer@example.com" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="modal-password">Password</Label>
                <Input id="modal-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="Minimum 8 characters" minLength={8} required />
              </div>

              {submitted ? (
                <p className="flex items-center gap-3 rounded-[24px] bg-white/82 p-4 text-sm font-black soft-icon">
                  <CheckCircle2 className="h-5 w-5" /> Demo session created.
                </p>
              ) : null}

              <Button type="submit" size="lg" className="h-14 rounded-full bg-[#dfff45] text-foreground hover:bg-[#d2ff22]">
                <LockKeyhole className="h-5 w-5" /> {mode === "login" ? "Login" : "Create account"}
              </Button>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
