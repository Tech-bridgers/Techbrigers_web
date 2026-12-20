// import Image from "next/image";
// import Link from "next/link";
// import { ArrowRight } from "lucide-react";
// import { Container } from "../container";
// import { Badge } from "../badge";
// import { Reveal } from "../motion/reveal";

// const PROJECTS = [
//   {
//     image: "/images/case-finedge.jpg",
//     category: "Fintech • Web application",
//     title: "FinEdge Banking",
//     description:
//       "A clearer way for growing teams to monitor cash flow and act on financial insights.",
//   },
//   {
//     image: "/images/case-marketloop.jpg",
//     category: "Commerce • Mobile application",
//     title: "MarketLoop",
//     description:
//       "A mobile marketplace that helps local brands manage orders and build repeat customers.",
//   },
//   {
//     image: "/images/case-carelink.jpg",
//     category: "Healthtech • MVP",
//     title: "CareLink Health",
//     description:
//       "A focused patient coordination platform designed and launched in twelve weeks.",
//   },
//   {
//     image: "/images/case-foundry.jpg",
//     category: "SaaS • Product design",
//     title: "Foundry Workspace",
//     description:
//       "A collaborative operations hub that turns fragmented workflows into one calm workspace.",
//   },
// ];

// export function WorkGrid() {
//   return (
//     <section className="bg-mist py-16 sm:py-24">
//       <Container>
//         <Reveal className="mx-auto max-w-2xl text-center">
//           <Badge>Our Work</Badge>
//           <h2 className="mt-5 text-3xl font-extrabold leading-tight text-ink sm:text-4xl md:text-[42px]">
//             Built across industries and stages
//           </h2>
//         </Reveal>

//         <div className="mt-14 grid gap-6 md:grid-cols-2">
//           {PROJECTS.map((item, index) => (
//             <Reveal
//               key={item.title}
//               delay={(index % 2) * 0.1}
//               className="overflow-hidden rounded-3xl border border-black/5 bg-white"
//             >
//               <div className="relative aspect-600/338">
//                 <Image
//                   src={item.image}
//                   alt={item.title}
//                   fill
//                   className="object-cover"
//                   sizes="(min-width: 768px) 560px, 90vw"
//                 />
//               </div>
//               <div className="p-8">
//                 <p className="text-sm font-bold text-navy">{item.category}</p>
//                 <h3 className="mt-2 text-2xl font-bold text-ink">
//                   {item.title}
//                 </h3>
//                 <p className="mt-3 text-muted">{item.description}</p>
//                 <Link
//                   href="/#contact"
//                   className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:underline"
//                 >
//                   View project
//                   <ArrowRight className="h-4 w-4" />
//                 </Link>
//               </div>
//             </Reveal>
//           ))}
//         </div>
//       </Container>
//     </section>
//   );
// }

import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Container } from "../container";
import { Badge } from "../badge";
import { Reveal } from "../motion/reveal";

const PROJECTS = [
  {
    image: "/images/aakids-parties.png",
    category: "Events • Business Website",
    title: "AA Kids Parties",
    description:
      "A vibrant digital experience for a kids' event company, showcasing party packages, creative activities, event planning, and unforgettable celebrations.",
    url: "https://www.aakidsparties.com/",
    linkText: "Visit live website",
  },
  {
    image: "/images/asmaas-brand.png",
    category: "E-commerce • Fashion",
    title: "The Asmaa's Brand",
    description:
      "An elegant online shopping experience for a modest fashion brand, featuring product collections, shopping categories, Islamic essentials, and a seamless browsing experience.",
    url: "https://www.theasmaasbrand.com/",
    linkText: "Explore website",
  },
  {
    image: "/images/sheda.png",
    category: "PropTech • Web Application",
    title: "Sheda",
    description:
      "A modern property technology platform designed to simplify real estate interactions through digital property services and blockchain-powered solutions.",
    url: "https://www.sheda.app/",
    linkText: "Explore application",
  },
];

export function WorkGrid() {
  return (
    <section className="bg-mist py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Our Work</Badge>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-ink sm:text-4xl md:text-[42px]">
            Real Projects. Meaningful Digital Experiences.
          </h2>

          <p className="mt-5 text-base leading-7 text-muted sm:text-lg">
            Explore some of the websites and digital products we have
            worked on, built to solve real problems and create
            meaningful experiences.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-7 md:grid-cols-2 lg:mt-14 lg:grid-cols-2">
          {PROJECTS.map((item, index) => (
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
                className="block"
              >
                <div className="relative aspect-[600/338] overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={`${item.title} website preview`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(min-width: 768px) 560px, 90vw"
                  />

                  <div className="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />

                  <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-navy shadow-md transition-all duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
              </a>

              <div className="p-6 sm:p-8">
                <p className="text-sm font-bold text-navy">
                  {item.category}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-ink sm:text-[26px]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-muted sm:text-base">
                  {item.description}
                </p>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy transition-colors hover:text-[#0a0336]"
                >
                  {item.linkText}
                  <ExternalLink className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <p className="text-sm text-muted">
            Have a project in mind? Let's build something meaningful.
          </p>

          <a
            href="/#contact"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#1b2361] hover:shadow-lg"
          >
            Start a project
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
