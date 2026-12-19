export async function uploadImage(file: File): Promise<string> {
  const key = process.env.NEXT_PUBLIC_IMGBB_KEY;
  if (!key) throw new Error("ছবি আপলোডের key সেট করা নেই");
  if (!file.type.startsWith("image/")) throw new Error("শুধু ছবি দেওয়া যাবে");
  if (file.size > 5 * 1024 * 1024) throw new Error("ছবি ৫ MB-এর বেশি হতে পারবে না");

  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body: formData });
  const json = await res.json().catch(() => null);
  if (!res.ok || !json?.data?.url) throw new Error("ছবি আপলোড করা যায়নি");
  return json.data.url as string;
}