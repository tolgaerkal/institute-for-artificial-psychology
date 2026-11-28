import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

/** Typography-only wordmark. No icon, emblem or monogram by design. */
export function Wordmark({ stacked = false }: { stacked?: boolean }) {
  return (
    <Link href="/" className={stacked ? "wordmark wordmark--stacked" : "wordmark"} aria-label={`${SITE_NAME} — home`}>
      {SITE_NAME}
    </Link>
  );
}
