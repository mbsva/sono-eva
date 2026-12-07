import { clientPortal } from "@/lib/client-portal";

export function ContactSection() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || 'info@evamusicgroup.com';

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24 bg-[#f6f8fc] px-5 pb-12 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600">Contact</p>
          <h2 id="contact-heading" className="mt-3 text-2xl font-bold tracking-tight text-slate-950">Have a question?</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
            {email ? "Get in touch about distribution, label inquiries or your releases." : "Already have an EVA account? Access your client portal for release management and available support options."}
          </p>
        </div>
        {email ? (
          <a className="button button-primary shrink-0" href={`mailto:${email}`}>Email EVA</a>
        ) : (
          <a className="button button-primary shrink-0" href={clientPortal.login}>Open client portal</a>
        )}
      </div>
    </section>
  );
}
