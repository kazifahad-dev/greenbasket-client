import Link from "next/link";
import { notFound } from "next/navigation";
import ClearCart from "@/components/ClearCart";

const messages: Record<string, { icon: string; title: string; text: string }> = {
  success: { icon: "✅", title: "Payment successful", text: "আপনার পেমেন্ট সম্পন্ন হয়েছে এবং অর্ডার store-এ পাঠানো হয়েছে।" },
  cod: { icon: "🛒", title: "Order placed", text: "আপনার অর্ডার সফল হয়েছে। পণ্য হাতে পেয়ে টাকা দিন।" },
  fail: { icon: "❌", title: "Payment failed", text: "পেমেন্ট সম্পন্ন হয়নি। My Orders-এ অর্ডারটি দেখুন: Pay Now থাকলে আবার পেমেন্ট করুন, বাতিল হয়ে থাকলে cart থেকে নতুন করে অর্ডার দিন।" },
  cancel: { icon: "⚠️", title: "Payment cancelled", text: "আপনি পেমেন্ট বাতিল করেছেন। অর্ডারটিও বাতিল হয়েছে।" },
};

export default async function PaymentStatusPage({ params }: { params: Promise<{ status: string }> }) {
  const { status } = await params;
  const message = messages[status];
  if (!message) notFound();

  return (
    <section className="mx-auto max-w-lg px-4 py-24 text-center">
      {status === "success" && <ClearCart />}
      <div className="text-6xl" aria-hidden>{message.icon}</div>
      <h1 className="mt-6 text-3xl font-bold text-primary">{message.title}</h1>
      <p className="mt-3 text-ink/70">{message.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/dashboard/customer/orders" className="rounded-full bg-accent px-6 py-3 font-semibold text-white">
          My Orders
        </Link>
        <Link href="/shop" className="rounded-full border border-primary px-6 py-3 font-semibold text-primary">
          Continue Shopping
        </Link>
      </div>
    </section>
  );
}