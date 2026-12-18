import { Suspense } from "react";
import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
  return (
    <section className="px-4 py-16">
      <Suspense>
        <RegisterForm />
      </Suspense>
    </section>
  );
}