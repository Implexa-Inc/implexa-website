import Link from "next/link";
import type { Metadata } from "next";
import { Download } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const MAC_DOWNLOAD_URL = "https://app.implexa.ai/download/macos";
const linkStyle = "text-zinc-100 underline underline-offset-4 hover:text-amber-300";

export const metadata: Metadata = {
  title: "Install Tukido for Mac",
  description:
    "Download Tukido Desktop from Implexa Inc. for macOS. Check the publisher, sign in, and review optional Claude Code and Codex plugin setup.",
  alternates: { canonical: "/install" },
};

export default function InstallPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 mx-auto w-full max-w-2xl px-5 py-14 text-zinc-300">
        <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Install Tukido for Mac
        </h1>
        <p className="mt-4 text-lg leading-relaxed">
          Tukido Desktop runs agents on your Mac using Claude or Codex. Implexa Inc.
          publishes and signs the app. The download is free. Your AI plan and any
          paid services you choose are separate.
        </p>
        <section aria-label="Mac download" className="my-8 space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
          <p className="font-medium text-white">Tukido-universal.dmg · macOS 11 or later</p>
          <p className="text-sm leading-relaxed">
            For Apple silicon and Intel Macs. The download goes through app.implexa.ai
            to the official{" "}
            <a className={linkStyle} href="https://github.com/Implexa-Inc/implexa-releases/releases/latest">
              Implexa Inc. release on GitHub
            </a>. You can check the version and file hashes there first.
          </p>
          {/* Use a plain link. The installer must never be prefetched. */}
          <a href={MAC_DOWNLOAD_URL} referrerPolicy="no-referrer"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-medium text-black hover:bg-zinc-200">
            <Download className="size-5" aria-hidden="true" />
            Download Tukido for macOS
          </a>
          <p className="text-sm text-zinc-400">Signed by Implexa Inc. · Notarized by Apple</p>
        </section>
        <h2 className="text-xl font-medium text-white">After downloading</h2>
        <ol className="my-5 list-decimal space-y-4 pl-5 leading-relaxed marker:text-zinc-500">
          <li>Open Tukido-universal.dmg. The disk image may appear as Implexa in Finder.
            Drag Tukido into Applications, then open it there.</li>
          <li>Sign in to Tukido at <strong className="text-white">app.implexa.ai</strong>.
            Only approve a device connection you started on your own Mac.</li>
          <li>Choose Claude or Codex. Before starting an agent, check its Setup page
            for any files, accounts or local commands it needs.</li>
        </ol>
        <p className="text-sm leading-relaxed">
          If your browser or Mac shows a security warning, stop and{" "}
          <Link href="/contact" className={linkStyle}>contact Implexa</Link>.
          Keep your security protections on.
        </p>
        <details className="mt-8 rounded-xl border border-zinc-800 p-5 text-sm leading-relaxed">
          <summary className="cursor-pointer text-base font-medium text-white">
            Optional plugin setup for Claude Code and Codex
          </summary>
          <div className="mt-4 space-y-4">
            <p>
              Start in Tukido Desktop settings. If you prefer manual setup, review
              the installer for your AI app on GitHub. Each link opens source code.
            </p>
            <p>
              <a className={linkStyle} href="https://github.com/Implexa-Inc/implexa-claude-plugin/blob/main/scripts/install-user-hooks.sh">
                Review the Claude Code installer
              </a>{" "}
              for changes to your user plugins, hooks and connection settings.
            </p>
            <p>
              <a className={linkStyle} href="https://github.com/Implexa-Inc/implexa-codex-plugin/blob/main/install-for-codex.sh">
                Review the Codex installer
              </a>{" "}
              for changes to your local plugin cache and MCP configuration.
              Codex uses the signed-in Tukido Desktop app on macOS.
            </p>
            <p>
              For manual installation, save the reviewed script from GitHub.
              Inspect the saved file before deciding whether to run it with Bash.
              Restart your AI app after installation.
            </p>
          </div>
        </details>
        <p className="mt-8 text-sm">
          <Link href="/privacy" className={linkStyle}>Privacy policy</Link> ·{" "}
          <Link href="/contact" className={linkStyle}>Contact support</Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
