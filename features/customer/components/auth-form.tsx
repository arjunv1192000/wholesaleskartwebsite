"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ErrorState } from "@/components/ui/error-state";
import { createCustomerAccessToken } from "@/lib/shopify";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const mutation = useMutation({
    mutationFn: async () => createCustomerAccessToken(email, password)
  });

  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        mutation.mutate();
      }}
    >
      {mode === "register" ? (
        <div className="grid gap-2">
          <Label htmlFor="company">Company name</Label>
          <Input id="company" name="company" autoComplete="organization" required />
        </div>
      ) : null}
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>
        <Input id="password" name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} />
      </div>
      {mutation.isError ? <ErrorState message={mutation.error.message} /> : null}
      {mutation.isSuccess ? <p className="rounded-lg border border-accent/30 bg-accent/10 p-4 text-sm font-semibold text-foreground">Authenticated with Shopify customer access token.</p> : null}
      <Button type="submit" size="lg" disabled={mutation.isPending}>
        {mutation.isPending ? "Please wait" : mode === "login" ? "Sign in" : "Create account"} <ArrowRight className="h-5 w-5" />
      </Button>
    </form>
  );
}
