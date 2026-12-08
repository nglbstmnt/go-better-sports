/**
 * Hidden admin page at /admin/<ADMIN_LINK_SECRET>.
 *
 * Any other address under /admin shows "not found", so the page can only be
 * reached with the secret link. On the right link it asks for the admin
 * password, then shows one tab per editable section plus the enquiries inbox.
 * It is never linked from the site and asks search engines not to index it.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { SectionId } from "@/types";
import { sections } from "@/lib/admin-schema";
import { isAuthenticated, isValidLink } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { listEnquiries } from "@/lib/enquiries";
import { storageStatus } from "@/lib/store";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { EnquiriesInbox } from "@/components/admin/EnquiriesInbox";
import { LoginForm } from "@/components/admin/LoginForm";
import { SectionEditor } from "@/components/admin/SectionEditor";
import { deleteEnquiryAction, login, logout, saveSectionAction } from "../actions";

export const metadata: Metadata = {
  title: "Admin · Go Better Sports",
  robots: { index: false, follow: false },
  // Don't send the secret address to other sites when following links.
  referrer: "no-referrer",
};

interface AdminPageProps {
  params: Promise<{ secret: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const ENQUIRIES_TAB = "enquiries";

/**
 * Checks the secret link, then shows either the sign-in form or the editor.
 * The open tab comes from the `?tab=` part of the address.
 */
export default async function AdminPage({ params, searchParams }: AdminPageProps) {
  const { secret } = await params;
  if (!isValidLink(secret)) notFound();

  if (!(await isAuthenticated())) {
    return <SignIn secret={secret} />;
  }

  const { tab } = await searchParams;
  const tabIds = [...sections.map((section) => section.id as string), ENQUIRIES_TAB];
  const active = typeof tab === "string" && tabIds.includes(tab) ? tab : "events";

  const [content, enquiries] = await Promise.all([
    getContent(),
    listEnquiries().catch((error: unknown) => {
      console.error("Could not load enquiries.", error);
      return [];
    }),
  ]);
  const storage = storageStatus();
  const section = sections.find((s) => s.id === active);

  return (
    <div className="min-h-screen bg-paper">
      <header className="bg-ink text-paper">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <p className="font-display text-lg font-black uppercase tracking-[0.02em]">Go Better Sports admin</p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="/" target="_blank" rel="noreferrer" className="text-sm font-semibold text-on-dark underline underline-offset-4">
              View site
            </a>
            <form action={logout.bind(null, secret)}>
              <button type="submit" className="min-h-10 cursor-pointer rounded-full border-2 border-field-line px-4 text-sm font-semibold text-paper hover:bg-white/5">
                Sign out
              </button>
            </form>
          </div>
        </Container>
      </header>

      <main>
      <Container className="py-8">
        {storage.kind === "file" && (
          <p role="note" className={cn("mb-6 rounded-xl border p-4 text-sm font-semibold", storage.canSave ? "border-line bg-white text-muted" : "border-ember bg-charity text-charity-ink")}>
            {storage.canSave
              ? "Development mode: changes are saved to .data/store.json on this computer, not to the live site."
              : "No database is connected, so changes can't be saved. In Vercel, open this project's Storage tab, add a Redis database (Redis or Upstash for Redis), then redeploy."}
          </p>
        )}

        <nav aria-label="Admin sections" className="mb-8 overflow-x-auto">
          <ul className="flex gap-2 pb-1">
            {[...sections.map((s) => ({ id: s.id as string, title: s.title })), { id: ENQUIRIES_TAB, title: `Enquiries (${enquiries.length})` }].map((item) => (
              <li key={item.id} className="shrink-0">
                <Link
                  href={`/admin/${secret}?tab=${item.id}`}
                  aria-current={item.id === active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 items-center rounded-full border-2 border-ink px-4 text-sm font-semibold no-underline",
                    item.id === active ? "bg-ink text-paper" : "text-ink hover:bg-ink/5",
                  )}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {section ? (
          <section aria-labelledby="section-title">
            <h1 id="section-title" className="font-display text-3xl font-black uppercase">{section.title}</h1>
            <p className="mb-6 mt-2 max-w-2xl text-muted">{section.description}</p>
            <SectionEditor
              key={section.id}
              sectionId={section.id}
              initialValue={content[section.id]}
              action={saveSectionAction.bind(null, section.id as SectionId)}
            />
          </section>
        ) : (
          <section aria-labelledby="section-title">
            <h1 id="section-title" className="font-display text-3xl font-black uppercase">Enquiries</h1>
            <p className="mb-6 mt-2 max-w-2xl text-muted">Messages sent through the contact form, newest first.</p>
            <EnquiriesInbox
              enquiries={enquiries.map((enquiry) => ({ ...enquiry, receivedLabel: formatTime(enquiry.receivedAt) }))}
              deleteAction={deleteEnquiryAction.bind(null, secret)}
            />
          </section>
        )}
      </Container>
      </main>
    </div>
  );
}

/**
 * Formats a stored ISO time for display in Philippine time. Done on the
 * server so the text matches exactly when the inbox loads in the browser.
 * @param iso - Time the enquiry arrived.
 */
function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("en-PH", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Manila",
  }).format(new Date(iso));
}

/**
 * Sign-in screen shown on the secret link before the password is entered.
 * @param secret - The link secret, bound into the login action.
 */
function SignIn({ secret }: { secret: string }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-5 py-16">
      <div className="w-full max-w-sm rounded-2xl bg-paper p-6 sm:p-8">
        <h1 className="mb-1 font-display text-2xl font-black uppercase">Admin sign in</h1>
        <p className="mb-6 text-sm text-muted">Go Better Sports</p>
        <LoginForm action={login.bind(null, secret)} />
      </div>
    </main>
  );
}
