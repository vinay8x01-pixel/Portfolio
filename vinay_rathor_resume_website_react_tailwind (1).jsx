import { Mail, Phone, MapPin, Briefcase, GraduationCap, Wrench, Rocket, Download, ExternalLink } from "lucide-react";
import { useEffect } from "react";

export default function ResumeVinayRathor() {
  useEffect(() => {
    document.title = "Vinay Rathor – Resume";
  }, []);

  const email = "Vertoxx01@gmail.com";
  const phone = "+91 9589646342";

  const skills = [
    "Content Creation",
    "Social Media Strategy",
    "Personal Branding",
    "Business Development",
    "Client Management",
    "Event Planning",
    "Team Leadership",
    "Outsourcing Ops",
    "Copywriting",
    "Content Writing",
    "Productivity Systems",
    "AI Tools (Fast Learner)",
  ];

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      {/* Top bar */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/90 border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-2xl bg-neutral-900 text-white grid place-items-center font-semibold">VR</div>
            <div>
              <h1 className="text-lg font-semibold leading-tight">Vinay Rathor</h1>
              <p className="text-sm text-neutral-600">Business Development • Digital Marketing • Events</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-2">
            <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 hover:bg-neutral-100 transition">
              <Mail className="size-4" /> <span className="text-sm">Email</span>
            </a>
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 hover:bg-neutral-100 transition">
              <Phone className="size-4" /> <span className="text-sm">Call</span>
            </a>
            <button onClick={() => window.print()} className="inline-flex items-center gap-2 rounded-xl border px-3 py-2 hover:bg-neutral-100 transition">
              <Download className="size-4" /> <span className="text-sm">Save PDF</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-10 md:py-14">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Ambitious & Proactive Young Professional</h2>
            <p className="mt-4 text-neutral-700 leading-relaxed">
              Strong foundation in business development, digital marketing, and event management. Founder of two
              outsourcing agencies with hands-on experience leading teams, executing campaigns, and coordinating
              high-impact events. Skilled in social media strategy, content creation, and influencer collaborations; quick to
              adopt new tools and technologies. Pursuing a B.Com and driven to contribute in dynamic business and
              marketing roles.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${email}`} className="inline-flex items-center gap-2 rounded-2xl bg-neutral-900 text-white px-4 py-2.5">
                <Mail className="size-4" /> <span>{email}</span>
              </a>
              <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 rounded-2xl bg-white border px-4 py-2.5">
                <Phone className="size-4" /> <span>{phone}</span>
              </a>
            </div>
          </div>
          <aside className="md:col-span-1">
            <div className="rounded-2xl border bg-white p-5 shadow-sm">
              <h3 className="font-semibold flex items-center gap-2"><MapPin className="size-4"/> Based in India</h3>
              <p className="text-sm text-neutral-600 mt-2">Open to on-site, remote, and hybrid roles.</p>
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <a className="rounded-xl border px-3 py-2 hover:bg-neutral-50 inline-flex items-center gap-2" href={`mailto:${email}`}>
                  <Mail className="size-4"/> Contact
                </a>
                <button className="rounded-xl border px-3 py-2 hover:bg-neutral-50 inline-flex items-center gap-2" onClick={() => window.print()}>
                  <Download className="size-4"/> PDF
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Experience */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Briefcase className="size-5"/> Experience</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-semibold">Founder — Business & Outsourcing Agencies</h4>
                <p className="text-sm text-neutral-600">Self-Started • 2024</p>
              </div>
            </div>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-neutral-700">
              <li>Built and scaled two agencies, managing outsourcing projects across industries.</li>
              <li>Oversaw team operations, delivery, and client relationships with on-time outcomes.</li>
              <li>Handled negotiations, partnerships, and operations to grow revenue.</li>
            </ul>
          </article>

          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-semibold">Digital Marketing Executive (Intern)</h4>
                <p className="text-sm text-neutral-600">Digital Ban Jao Agency • 2024</p>
              </div>
            </div>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-neutral-700">
              <li>Supported social media campaigns and digital marketing strategies for multiple clients.</li>
              <li>Assisted in content creation, copywriting, and reporting to improve engagement.</li>
              <li>Collaborated with senior marketers to implement innovative digital solutions.</li>
            </ul>
          </article>

          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-semibold">Freelance Event Coordinator</h4>
                <p className="text-sm text-neutral-600">Phonix Event Media Group, Antra Entertainment, Surprise Events & others • <span className="italic">dates not specified</span></p>
              </div>
            </div>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-neutral-700">
              <li>Coordinated corporate, social, and promotional events with diverse teams.</li>
              <li>Managed vendor coordination, logistics, and on-site execution for seamless delivery.</li>
              <li>Strengthened communication and organizational skills with multiple stakeholders.</li>
            </ul>
          </article>

          <article className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="font-semibold">Social Media Manager (Freelance Projects)</h4>
                <p className="text-sm text-neutral-600">Independent • 2024</p>
              </div>
            </div>
            <ul className="mt-3 list-disc pl-5 space-y-1 text-neutral-700">
              <li>Built and managed Instagram pages; collaborated with influencers to grow reach.</li>
              <li>Designed content strategies and campaigns to boost engagement.</li>
              <li>Developed personal branding, audience targeting, and content marketing skills.</li>
            </ul>
          </article>
        </div>
      </section>

      {/* Education */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><GraduationCap className="size-5"/> Education</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h4 className="font-semibold">Bachelor of Commerce (B.Com) — Ongoing (1st Year)</h4>
            <p className="text-sm text-neutral-600">Rajiv Gandhi Government P.G. College, India</p>
          </div>
          <div className="rounded-2xl border bg-white p-5 shadow-sm">
            <h4 className="font-semibold">Higher Secondary Education (12th Pass)</h4>
            <p className="text-sm text-neutral-600">Success Higher Secondary School, Shamgarh, India</p>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Wrench className="size-5"/> Core Skills</h3>
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <ul className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <li key={s} className="px-3 py-1.5 rounded-full bg-neutral-100 text-neutral-800 text-sm border">{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2"><Rocket className="size-5"/> Additional Highlights</h3>
        <div className="rounded-2xl border bg-white p-5 shadow-sm">
          <ul className="list-disc pl-5 space-y-1 text-neutral-700">
            <li>Entrepreneurial mindset with ability to start and scale businesses.</li>
            <li>Thrives in dynamic, fast-paced environments.</li>
            <li>Strong communication, leadership, and organizational abilities.</li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 border-t">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm text-neutral-600 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Vinay Rathor • Resume</p>
          <div className="flex items-center gap-3">
            <a className="inline-flex items-center gap-1 hover:underline" href={`mailto:${email}`}><Mail className="size-4"/> {email}</a>
            <span>•</span>
            <a className="inline-flex items-center gap-1 hover:underline" href={`tel:${phone.replace(/\s/g, "")}`}><Phone className="size-4"/> {phone}</a>
          </div>
        </div>
      </footer>

      {/* Print styles */}
      <style>{`
        @media print {
          header, footer, button, nav { display: none !important; }
          section { page-break-inside: avoid; }
          body { background: white; }
        }
      `}</style>

      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Vinay Rathor",
            jobTitle: "Business Development / Digital Marketing",
            email,
            telephone: phone,
            address: { "@type": "PostalAddress", addressCountry: "IN" },
            sameAs: [],
          }),
        }}
      />
    </div>
  );
}
