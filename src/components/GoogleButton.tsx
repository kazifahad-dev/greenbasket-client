"use client";

import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function GoogleButton({ redirect }: { redirect: string }) {
  async function handleClick() {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}${redirect}`,
    });
    if (error) toast.error(error.message || "Google দিয়ে লগইন করা যায়নি");
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="flex w-full items-center justify-center gap-2 rounded-full border border-primary/30 bg-white px-6 py-3 font-semibold hover:bg-primary/5"
    >
      <span className="text-lg font-bold text-accent">G</span> Continue with Google
    </button>
  );
}