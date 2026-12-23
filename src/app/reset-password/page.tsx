import { Suspense } from "react";
import ResetForm from "./ResetForm";

export default function ResetPasswordPage() {
  return (
    <section className="px-4 py-8 sm:py-12">
      <Suspense>
        <ResetForm />
      </Suspense>
    </section>
  );
}