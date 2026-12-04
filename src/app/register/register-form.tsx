"use client";

import Link from "next/link";
import { useActionState } from "react";
import { registerAction, type AuthFormState } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function RegisterForm() {
  const [state, action, pending] = useActionState<AuthFormState, FormData>(
    registerAction,
    null,
  );

  return (
    <Card className="auth-card w-full max-w-md justify-self-center">
      <CardHeader>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Join your workspace</p>
        <CardTitle className="text-2xl font-semibold tracking-tight">Create an account</CardTitle>
        <CardDescription>New users join as members.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={action} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              required
              minLength={2}
              aria-invalid={Boolean(state?.errors?.name)}
            />
            {state?.errors?.name ? (
              <p className="rounded-lg border border-destructive/15 bg-destructive/5 px-3 py-2 text-sm text-destructive">{state.errors.name[0]}</p>
            ) : null}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(state?.errors?.email)}
            />
            {state?.errors?.email ? (
              <p className="rounded-lg border border-destructive/15 bg-destructive/5 px-3 py-2 text-sm text-destructive">{state.errors.email[0]}</p>
            ) : null}
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              aria-invalid={Boolean(state?.errors?.password)}
            />
            {state?.errors?.password ? (
              <p className="rounded-lg border border-destructive/15 bg-destructive/5 px-3 py-2 text-sm text-destructive">{state.errors.password[0]}</p>
            ) : null}
          </div>
          {state?.message ? (
            <p role="alert" className="rounded-lg border border-destructive/15 bg-destructive/5 px-3 py-2 text-sm text-destructive">{state.message}</p>
          ) : null}
          <Button type="submit" disabled={pending}>
            {pending ? "Creating account…" : "Register"}
          </Button>
        </form>
      </CardContent>
      <CardFooter>
        <p className="text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary underline-offset-4 hover:underline">
            Log in
          </Link>
        </p>
      </CardFooter>
    </Card>
  );
}
