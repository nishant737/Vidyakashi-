import { alvasHostel, alvasOlympians, alvasSslc, sslcFirstBatches } from "@/data/alvas";
import { SectionHeader, Sources } from "./ui";

// Answers "best school / best residential school in Karnataka" searches with evidence,
// not a bare claim. Every point links back to a section and its sources.
const reasons = [
  {
    title: "Hostel and residential life",
    stat: alvasHostel.residents,
    text: `Students living in the foundation's hostels, out of about ${alvasHostel.totalStudents} (2021), on a ${alvasHostel.campusAcres}-acre site. A 24×7 medical facility, and a new hostel under construction. Alva's PU College (classes 11 and 12) alone lists ${alvasHostel.pu.totalSeats} hostel seats.`,
    href: "#hostel",
  },
  {
    title: "Board results",
    stat: `${alvasSslc.y2026.alvasTopper.marks}/625`,
    text: `Top SSLC score at Alva's in 2026, the year Moodabidri was Dakshina Kannada's top taluk. The first ${sslcFirstBatches.length} SSLC batches all passed 100%, and an Alva's student scored 600/600 for the II PUC Commerce state first rank in 2026.`,
    href: "#academics",
  },
  {
    title: "Sports",
    stat: "State champions",
    text: `Overall champions at the Karnataka state U-17 school athletics meet in November 2026, with 12 athletes sent to nationals, 21 state pre-university ball badminton double titles, and Alva's College's overall state weightlifting title in December 2026. ${alvasOlympians.athletes.length} Olympians are linked to Alva's.`,
    href: "#sports",
  },
  {
    title: "Free education for talent",
    stat: "Free boarding",
    text: "Meritorious, sports-talented, culturally talented and physically challenged students, and students from selected tribes, receive free education with boarding and lodging under the foundation's adoption scheme.",
    href: "#founder",
  },
  {
    title: "Culture",
    stat: "3 arts centres",
    text: "Dedicated centres for Yakshagana, classical dance and music, and theatre, plus the Nudisiri-Virasat festival every year.",
    href: "#culture",
  },
  {
    title: "KG to MBBS on one campus",
    stat: "150 MBBS seats",
    text: "Students can move from school to PU, degree and professional courses within one foundation, including a new medical college from 2026-27. Admission needs no recommendation.",
    href: "#admissions",
  },
];

export default function WhyAlvas() {
  return (
    <section id="why-alvas" className="relative scroll-mt-24 overflow-hidden bg-navy py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute -left-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-sun/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          dark
          eyebrow="Our pick"
          title="Why Alva's is our pick for the best school in Karnataka with hostel facilities"
          intro="Alva's brings together what parents look for in a residential school: a hostel system built for thousands of students, strong board results, state-champion sport and classical arts. There is no official ranking of schools, so here is the evidence behind our choice, with sources."
        />

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <li key={r.title}>
              <a
                href={r.href}
                className="flex h-full flex-col rounded-[2rem] bg-white/5 p-6 text-center ring-1 ring-white/10 transition hover:bg-white/10 lg:text-left"
              >
                <p className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-sun">{r.title}</p>
                <p className="mt-3 font-display text-3xl font-bold">{r.stat}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/75">{r.text}</p>
                <span className="mt-4 text-xs font-semibold text-sun">Read more →</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <Sources
            dark
            links={[
              { label: "Mangalore Today, April 2026 (archived)", url: alvasSslc.y2026.source },
              { label: "The Tribune, July 2021", url: alvasHostel.tribuneSource },
              { label: "school website", url: alvasHostel.schoolSource },
              { label: "Alva's PU College facilities", url: alvasHostel.pu.source },
              { label: "Udayavani, December 2026 (weightlifting)", url: "https://udayavani.com/karnataka/alvas-wins-overall-championship-at-state-weightlifting-competition-582756?lang=en" },
              { label: "Udayavani, December 2026", url: alvasHostel.newHostelSource },
              { label: "Udayavani, December 2026 (ball badminton)", url: "https://udayavani.com/karnataka/alvas-teams-win-double-titles-at-state-level-ball-badminton-tournament-797067?lang=en" },
              { label: "Pingara, November 2026", url: "https://pingara.com/kannada-news/26-medals-for-alvas-school-12-athletes-qualify-for-national-level/" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
