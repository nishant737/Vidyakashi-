import { alvasHostel, alvasSchool } from "@/data/alvas";
import { Bullet, card, SectionHeader, Sources } from "./ui";

const stats = [
  { value: alvasHostel.residents, label: "students in residential hostels (2021)" },
  { value: `${alvasHostel.campusAcres} acres`, label: `across ${alvasHostel.campuses} campuses` },
  { value: "24×7", label: "medical facility on campus" },
  { value: alvasHostel.athletesAdoptedPerYear, label: "sportspersons adopted each year, with free hostel and food" },
];

const whoStaysFree = [
  "Sports-quota students in classes 8 to 10: free hostel, food and coaching",
  "Meritorious students and students with cultural talent, under the adoption scheme",
  "Physically challenged students, and students from the Koraga and other selected tribes",
];

const visitChecklist = [
  "Room size, beds per room and bathrooms",
  "Who the wardens are, and night-time supervision",
  "The mess menu, and whether you can eat a meal there",
  "Study hours and help with homework",
  "Phone calls home, visiting days and holidays",
  "Laundry, and what happens when a child falls ill",
  "The total cost: hostel, food, uniform and books",
];

export default function Hostel() {
  return (
    <section id="hostel" className="scroll-mt-24 bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionHeader
          eyebrow="Hostel & residential life"
          title="The best hostel facilities in Karnataka? Why we choose Alva's"
          intro={`Alva's is one of Karnataka's largest residential education campuses: in 2021 the foundation said ${alvasHostel.residents} of its ${alvasHostel.totalStudents} students lived in its hostels. Alva's Schools list a hostel among their facilities, the high school has separate boys' and girls' hostels for sports-quota students, and a new hostel is being built alongside a new CBSE school building. For scale and published facilities, it is our first choice in the state.`}
        />

        <dl className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse rounded-[2rem] bg-white p-6 text-center ring-1 ring-navy/5 lg:text-left">
              <dt className="mt-2 text-sm leading-snug text-navy/70">{s.label}</dt>
              <dd className="font-display text-3xl font-bold text-orange-deep">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 rounded-[2rem] bg-sun/25 p-6 ring-1 ring-sun sm:p-8">
          <h3 className="text-center font-display text-xl font-semibold text-navy lg:text-left">
            Inside the Alva&rsquo;s PU College hostels
          </h3>
          <p className="mt-2 text-center text-sm leading-relaxed text-navy/80 lg:text-left">
            {alvasHostel.pu.totalSeats} hostel seats: {alvasHostel.pu.boysSeats} for boys and {alvasHostel.pu.girlsSeats} for
            girls. The college, for classes 11 and 12, lists these facilities. For classes up to 10, ask the
            school office which apply.
          </p>
          <ul className="mt-5 grid gap-3 text-sm leading-relaxed text-navy/80 sm:grid-cols-2 lg:grid-cols-3">
            {alvasHostel.pu.facts.map((f) => (
              <Bullet key={f}>{f}</Bullet>
            ))}
          </ul>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          <div className={card}>
            <h3 className="text-center font-display text-xl font-semibold text-navy lg:text-left">What the high school provides</h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm leading-relaxed text-navy/80">
              {alvasHostel.schoolFacts.map((f) => (
                <Bullet key={f}>{f}</Bullet>
              ))}
              <Bullet>{alvasHostel.newHostel}</Bullet>
            </ul>
          </div>

          <div className={card}>
            <h3 className="text-center font-display text-xl font-semibold text-navy lg:text-left">Who stays free</h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm leading-relaxed text-navy/80">
              {whoStaysFree.map((w) => (
                <Bullet key={w}>{w}</Bullet>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] bg-navy p-6 text-white sm:p-8">
            <h3 className="text-center font-display text-xl font-semibold lg:text-left">Check on your hostel visit</h3>
            <p className="mt-2 text-center text-sm text-white/70 lg:text-left">
              The high school does not publish these details, so ask the office on{" "}
              <a href={`tel:${alvasSchool.phone.replace(/\s/g, "")}`} className="text-sun underline">
                {alvasSchool.phone}
              </a>
              .
            </p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm text-white/85">
              {visitChecklist.map((c) => (
                <Bullet key={c} dark>
                  {c}
                </Bullet>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8">
          <Sources
            links={[
              { label: "Alva's Schools", url: "https://alvasschools.com/" },
              { label: "high school website", url: alvasHostel.schoolSource },
              { label: "Alva's PU College facilities", url: alvasHostel.pu.source },
              { label: "The Tribune, July 2021", url: alvasHostel.tribuneSource },
              { label: "Udayavani, December 2026", url: alvasHostel.newHostelSource },
              { label: "foundation vision", url: "https://alvascollege.org/about/foundation/vision/" },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
