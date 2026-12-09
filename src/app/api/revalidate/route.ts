import { revalidateTag } from "next/cache";
import { CATALOG_TAG } from "@/lib/catalog";

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const auth = request.headers.get("authorization");
  if (!secret || auth !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }
  revalidateTag(CATALOG_TAG, { expire: 0 });
  return Response.json({ ok: true });
}
