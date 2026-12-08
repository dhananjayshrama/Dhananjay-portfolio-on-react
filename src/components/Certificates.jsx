const certificates = [
  {
    title: "Full Stack Web Development",
    issuer: "Udemy",
    date: "March 2025",
    image: "",
    link: "#",
  },
  {
    title: "React Native Fundamentals",
    issuer: "Coursera",
    date: "July 2025",
    image: "",
    link: "#",
  },
  {
    title: "Java and Spring Boot",
    issuer: "NPTEL",
    date: "October 2024",
    image: "",
    link: "#",
  },
];

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="scroll-mt-16 bg-paper px-6 pt-1 pb-24 text-ink md:px-10"
    >
      <h2 className="mb-8 font-['Figtree'] text-4xl font-black uppercase leading-none tracking-tighter md:text-5xl">
        Certificates
      </h2>

      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c) => (
          <article key={c.title} className="flex flex-col border border-line">
            <div className="aspect-[4/3] overflow-hidden border-b border-line bg-card">
              {c.image && (
                <img
                  src={c.image}
                  alt={`${c.title} certificate`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <div className="flex flex-1 flex-col gap-2.5 p-5">
              <h3 className="font-['Figtree'] text-lg font-black uppercase leading-tight tracking-tight">
                {c.title}
              </h3>
              <p className="font-['Playfair_Display'] text-xl italic">{c.issuer}</p>
              <p className="text-sm text-muted">Issued {c.date}</p>

              <a
                href={c.link}
                target="_blank"
                rel="noreferrer"
                className="mt-4 self-start border border-ink px-5 py-3.5 font-['Montserrat','Segoe_UI',sans-serif] text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-ink transition hover:bg-ink hover:text-paper"
              >
                View certificate
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}