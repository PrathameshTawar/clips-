"use client";

import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

import { COMPANY_NAME, GITHUB_URL, SITE_NAME } from "@/lib/site";

const linkClassName = "hover:text-foreground transition-colors";

/** Shared footer for the landing and core pages. */
export function SiteFooter() {
  const t = useTranslations("marketing");

  return (
    <footer className="border-t px-6 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/icon.svg" alt={SITE_NAME} width={24} height={24} className="rounded-md" />
            <span className="text-sm font-semibold tracking-tight" style={{ fontFamily: "var(--font-display), system-ui" }}>
              {SITE_NAME}
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-xs leading-6 text-muted-foreground">
            {t("footer.tagline")}
          </p>
          <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={linkClassName}>{t("footer.github")}</a>
            <span>&copy; {new Date().getFullYear()} {COMPANY_NAME}</span>
            <span>Built on <a href="https://github.com/FujiwaraChoki/supoclip" target="_blank" rel="noopener noreferrer" className={linkClassName}>SupoClip</a> (AGPL-3.0)</span>
          </div>
        </div>
        <nav aria-label="Product">
          <p className="text-sm font-medium">{t("footer.columns.product")}</p>
          <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
            <li><Link href="/demo" className={linkClassName}>Demo</Link></li>
            <li><Link href="/faq" className={linkClassName}>FAQ</Link></li>
            <li><Link href="/changelog" className={linkClassName}>Changelog</Link></li>
            <li><Link href="/status" className={linkClassName}>Status</Link></li>
          </ul>
        </nav>
        <nav aria-label="Account & Legal">
          <p className="text-sm font-medium">Account &amp; Legal</p>
          <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
            <li><Link href="/sign-up" className={linkClassName}>Sign up</Link></li>
            <li><Link href="/sign-in" className={linkClassName}>Sign in</Link></li>
            <li><Link href="/privacy" className={linkClassName}>Privacy</Link></li>
            <li><Link href="/terms" className={linkClassName}>Terms</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
