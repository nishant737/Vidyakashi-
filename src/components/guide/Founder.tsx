import { alvasFoundation } from "@/data/alvas";
import { SectionHeader, Sources } from "./ui";

export default function Founder() {
  return (
    <section id="founder" className="scroll-mt-24 bg-cream py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
        <div>
          <SectionHeader
            eyebrow="The founder"
            title={alvasFoundation.founder}
            intro={
              <>
                A physician and philanthropist, {alvasFoundation.founder} founded {alvasFoundation.name} in
                Moodbidri, which began in {alvasFoundation.founded}. The foundation describes itself as built on
                discipline, punctuality, humility and fulfilment. He is also Chief Commissioner of the Bharat
                Scouts and Guides for Dakshina Kannada district. His 75th birthday, Amrutha Mohanotsava (main
                event 13 February 2027), aims to raise ₹16 crore for free dialysis and a palliative care hospital.
              </>
            }
          />
          <blockquote className="mt-8 border-l-4 border-sun pl-5 text-left text-lg leading-relaxed text-navy/80">
            The foundation&rsquo;s stated vision: young people rooted in their culture can drive social
            growth and reach the wider world.
          </blockquote>
          <div className="mt-8 rounded-2xl bg-white p-5 ring-1 ring-navy/5">
            <p className="text-center font-display text-sm font-semibold uppercase tracking-[0.15em] text-orange-deep lg:text-left">
              Honours in 2026
            </p>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-navy/80">
              <li>
                <strong className="text-navy">FRAV Fellowship</strong> from the Rashtriya Ayurveda Vidyapeeth (Ministry of
                AYUSH), March 2026
              </li>
              <li>
                <strong className="text-navy">Yakshadhruva Mahaposaka Award</strong>, May 2026
              </li>
            </ul>
          </div>
          <div className="mt-8">
            <Sources
              links={[
                { label: "about Alva's Schools", url: alvasFoundation.aboutSource },
                { label: "foundation vision", url: alvasFoundation.visionSource },
                { label: "The Hans India", url: "https://www.thehansindia.com/karnataka/ayurveda-educationist-conferred-frav-fellowship-1058113" },
                { label: "The Hans India, December 2026", url: "https://thehansindia.com/news/cities/bengaluru/dr-mohan-alvas-75th-birthday-to-champion-rs-16-crore-healthcare-mission-1157128" },
                { label: "Udayavani, December 2026", url: "https://udayavani.com/karnataka/scouts-and-guides-sports-meet-provides-a-platform-to-showcase-students-talents-dr-m-mohan-alva-413964?lang=en" },
                { label: "Udayavani", url: "https://udayavani.com/karnataka/dr-mohan-alva-conferred-yakshadhruva-mahaposaka-award-polya-honoured-with-yakshadhruva-patla-award-572892?lang=en" },
              ]}
            />
          </div>
        </div>

        <div className="rounded-[2rem] bg-navy p-6 text-white sm:p-8">
          <h3 className="text-center font-display text-xl font-semibold lg:text-left">
            Free education through the adoption scheme
          </h3>
          <p className="mt-2 text-center text-sm text-white/70 lg:text-left">
            The foundation says these students receive free education with boarding and lodging:
          </p>
          <ul className="mt-5 flex flex-col gap-3">
            {alvasFoundation.adoptionScheme.map((g) => (
              <li key={g} className="flex items-start gap-3 rounded-2xl bg-white/5 px-4 py-3 text-sm ring-1 ring-white/10">
                <span className="text-sun" aria-hidden="true">✓</span>
                {g}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
