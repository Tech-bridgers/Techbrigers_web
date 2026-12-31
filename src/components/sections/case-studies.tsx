import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "../container";
import { Badge } from "../badge";
import { Reveal } from "../motion/reveal";
const CASE_STUDIES = [
  {
    image: "/images/aakids-parties.png",
    category: "Events • Business Website",
    title: "AA Kids Parties",
    description:
      "A vibrant website showcasing kids' party packages, event planning services, and memorable celebration experiences.",
    url: "https://www.aakidsparties.com/",
  },
  {
    image: "/images/asmaas-brand.png",
    category: "E-commerce • Fashion",
    title: "The Asmaa's Brand",
    description:
      "An elegant online shopping experience designed to showcase modest fashion collections and make browsing easier.",
    url: "https://www.theasmaasbrand.com/",
  },
  {
    image: "/images/sheda.png",
    category: "PropTech • Web Application",
    title: "Sheda",
    description:
      "A modern property technology platform built to simplify digital real estate experiences.",
    url: "https://www.sheda.app",
  },
];


export function CaseStudies() {
  return (
    <section id="work" className="bg-white py-16 sm:py-24">
      <Container>
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <Badge>Selected Work</Badge>
            <h2 className="mt-5 max-w-xl text-3xl font-extrabold leading-tight text-ink sm:text-4xl md:text-[42px]">
              Digital Products Built to Create Momentum
            </h2>
          </div>
          <Link
            href="/work"
            className="hidden shrink-0 items-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-navy-dark hover:scale-[1.03] active:scale-[0.97] sm:inline-flex"
          >
            View All Case Studies
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {CASE_STUDIES.map((item, index) => (
            <Reveal
              key={item.title}
              delay={(index % 2) * 0.1}
              className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${item.title} website`}
              >
                <div className="relative aspect-[600/338] overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={`${item.title} website preview`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 560px, 90vw"
                  />

                  <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow-md transition-transform duration-300 group-hover:rotate-45">
                    <ArrowRight className="h-5 w-5" />
                  </div>
                </div>
              </a>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-bold tracking-wide text-navy uppercase">
                  {item.category}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-ink">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-muted">
                  {item.description}
                </p>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:underline"
                >
                  View Live Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

      </Container>
    </section>
  );
}
