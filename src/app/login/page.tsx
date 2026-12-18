import { Suspense } from "react";
import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <section className="px-4 py-16">
      <Suspense>
        <LoginForm />
      </Suspense>
    </section>
  );
}