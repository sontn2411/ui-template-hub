"use client";

import { useState, type FormEvent } from "react";

export default function SplitLoginDemo() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-zinc-950 p-10 text-zinc-50 lg:flex">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 size-96 rounded-full bg-violet-600/20 blur-3xl"
        />

        <div className="relative flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-lg bg-violet-600 text-xs font-bold text-white">
            U
          </span>
          <span>UI Hub Studio</span>
        </div>

        <div className="relative max-w-md space-y-4">
          <p className="text-2xl font-medium leading-snug tracking-tight text-zinc-100">
            &ldquo;Clean, copy-ready interfaces that fit directly into our
            production workflow without fighting overrides.&rdquo;
          </p>
          <p className="text-sm text-zinc-400">Minh Tran, Product Engineer</p>
        </div>
      </div>

      <div className="flex items-center justify-center bg-white px-6 py-12 dark:bg-zinc-900">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-violet-600 text-xs font-bold text-white">
              U
            </span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-950 dark:text-zinc-50">
            Welcome back
          </h1>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-zinc-400">
            Sign in to access your workspace
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label
                htmlFor="split-email"
                className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
              >
                Work email
              </label>
              <input
                id="split-email"
                type="email"
                required
                placeholder="name@company.com"
                className="mt-1.5 w-full rounded-lg border border-slate-900/12 bg-white px-3 py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-white/12 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500"
              />
            </div>

            <div>
              <label
                htmlFor="split-password"
                className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
              >
                Password
              </label>
              <input
                id="split-password"
                type="password"
                required
                placeholder="••••••••"
                className="mt-1.5 w-full rounded-lg border border-slate-900/12 bg-white px-3 py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-white/12 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500"
              />
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-600 dark:text-zinc-400">
                <input
                  type="checkbox"
                  className="size-3.5 rounded border-slate-300 accent-violet-600"
                />
                Remember me
              </label>
              <a
                href="#forgot"
                className="font-medium text-violet-600 hover:underline dark:text-violet-400"
              >
                Reset password
              </a>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-violet-500"
            >
              {submitted ? "Signed in (Demo)" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-xs text-slate-500 dark:text-zinc-400">
            New here?{" "}
            <a
              href="#signup"
              className="font-medium text-slate-950 hover:underline dark:text-zinc-50"
            >
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
