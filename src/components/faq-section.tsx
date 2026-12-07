const questions = [
  ["Who is EVA Music Group for?", "Independent artists and record labels looking to distribute their music digitally."],
  ["Where can my music be distributed?", "Leading platforms include Spotify, Apple Music, TikTok, YouTube Music, Amazon Music, Deezer and TIDAL."],
  ["What do I need for a release?", "Prepare your audio files, cover artwork, release metadata and the rights needed to distribute the music."],
  ["How do I access my releases and royalties?", "Log in to your EVA account to manage releases and access available sales and royalty reports."],
  ["How much does distribution cost?", "Our pricing is being finalized. Check the pricing section for updates."],
];

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-[#f6f8fc] px-5 pb-12 text-slate-900 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[90rem] gap-6 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-600">FAQ</p>
          <h2 id="faq-heading" className="mt-3 text-3xl font-bold tracking-tight">Good to know.</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">The essentials before your next release.</p>
        </div>
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 sm:px-7">
          {questions.map(([question, answer]) => (
            <details key={question} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded text-sm font-semibold focus-visible:outline-2 focus-visible:outline-blue-600 [&::-webkit-details-marker]:hidden">
                {question}<span aria-hidden="true" className="text-xl text-blue-600 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
