"use client";

import { useState, type FormEvent } from "react";

export default function CenteredLoginDemo() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 dark:bg-zinc-950">
      <div className="w-full max-w-sm rounded-2xl border border-slate-900/10 bg-white p-6 shadow-xs sm:p-8 dark:border-white/10 dark:bg-zinc-900">
        <div className="flex flex-col items-center text-center">
          <div className="flex size-10 items-center justify-center rounded-xl bg-violet-600 text-sm font-bold text-white">
            U
          </div>
          <h1 className="mt-4 text-xl font-semibold tracking-tight text-slate-950 dark:text-zinc-50">
            Sign in to your account
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
            Enter your email and password to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="centered-email"
              className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
            >
              Email
            </label>
            <input
              id="centered-email"
              type="email"
              required
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-lg border border-slate-900/12 bg-white px-3 py-2 text-sm text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-white/12 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="centered-password"
                className="block text-xs font-medium text-slate-700 dark:text-zinc-300"
              >
                Password
              </label>
              <a
                href="#forgot"
                className="text-xs font-medium text-violet-600 hover:underline dark:text-violet-400"
              >
                Forgot password?
              </a>
            </div>
            <div className="relative mt-1.5">
              <input
                id="centered-password"
                type={showPassword ? "text" : "password"}
                required
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-900/12 bg-white px-3 py-2 pr-14 text-sm text-slate-950 placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-white/12 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute inset-y-0 right-2.5 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-slate-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            {submitted ? "Signed in (Demo)" : "Sign in"}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <span className="h-px flex-1 bg-slate-900/8 dark:bg-white/10" />
          <span className="text-xs text-slate-400 dark:text-zinc-500">or</span>
          <span className="h-px flex-1 bg-slate-900/8 dark:bg-white/10" />
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-900/12 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-white/12 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          Continue with GitHub
        </button>

        <p className="mt-6 text-center text-xs text-slate-500 dark:text-zinc-400">
          Don&apos;t have an account?{" "}
          <a
            href="#signup"
            className="font-medium text-slate-950 hover:underline dark:text-zinc-50"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
