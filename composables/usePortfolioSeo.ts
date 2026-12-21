import { profile, services } from "@/utils/portfolio"

interface PublicPage {
  title: string
  description: string
  path: string
  type: "ProfilePage" | "Service" | "CreativeWork"
  name: string
  section?: "Proyectos" | "Servicios"
}

const origin = profile.origin
const author = { "@id": origin + "/#david-bravo" }
const website = { "@id": origin + "/#website" }
const area = ["Ecuador", "Latinoamérica"]

export function usePortfolioSeo(page: PublicPage) {
  const url = origin + page.path
  const image = origin + "/david-bravo.png"

  useSeoMeta({
    title: page.title,
    description: page.description,
    author: profile.name,
    ogTitle: page.title,
    ogDescription: page.description,
    ogType: page.type === "ProfilePage" ? "profile" : "website",
    ogSiteName: "David Bravo · davalbra",
    ogLocale: "es_EC",
    ogUrl: url,
    ogImage: image,
    ogImageAlt: "David Bravo, programador independiente en Guayaquil, Ecuador",
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: "image/png",
    twitterCard: "summary_large_image",
    twitterTitle: page.title,
    twitterDescription: page.description,
    twitterImage: image,
    twitterImageAlt:
      "David Bravo, programador independiente en Guayaquil, Ecuador",
  })

  const person = {
    ...author,
    "@type": "Person",
    name: profile.name,
    alternateName: profile.alias,
    jobTitle: profile.role,
    url: origin + "/",
    email: profile.email,
    sameAs: [profile.github, profile.linkedin],
    worksFor: {
      "@type": "Organization",
      name: "Industrias Pesqueras Santa Priscila",
    },
    homeLocation: {
      "@type": "City",
      name: profile.city,
      containedInPlace: { "@type": "Country", name: profile.country },
    },
    knowsAbout: services.map((service) => service.name),
  }
  const entity = page.type === "ProfilePage" ? author : { "@id": url + "#work" }
  const breadcrumb = { "@id": url + "#breadcrumb" }
  const graph = [
    person,
    {
      ...website,
      "@type": "WebSite",
      name: "David Bravo",
      alternateName: profile.alias,
      url: origin + "/",
      inLanguage: "es",
      publisher: author,
    },
    {
      "@type": page.type === "ProfilePage" ? page.type : "WebPage",
      "@id": url + "#page",
      isPartOf: website,
      name: page.title,
      description: page.description,
      inLanguage: "es",
      url,
      mainEntity: entity,
      ...(page.section ? { breadcrumb } : {}),
    },
    ...(page.section
      ? [
          {
            ...entity,
            "@type": page.type,
            name: page.type === "CreativeWork" ? page.title : page.name,
            description: page.description,
            url,
            ...(page.type === "Service"
              ? { provider: author, serviceType: page.name, areaServed: area }
              : { author, inLanguage: "es" }),
          },
          {
            ...breadcrumb,
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Inicio",
                item: origin + "/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: page.section,
                item:
                  origin +
                  (page.section === "Proyectos" ? "/#projects" : "/#servicios"),
              },
              { "@type": "ListItem", position: 3, name: page.name, item: url },
            ],
          },
        ]
      : []),
  ]

  useHead({
    htmlAttrs: { lang: "es-EC" },
    link: [
      { rel: "canonical", href: url },
      { rel: "icon", href: "/favicon.ico", sizes: "16x16 32x32 48x48 96x96" },
      {
        rel: "icon",
        href: "/davalbra.svg",
        type: "image/svg+xml",
        sizes: "any",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
        sizes: "180x180",
      },
    ],
    script: [
      {
        key: "portfolio-jsonld",
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replace(/</g, "\\u003c"),
      },
    ],
  })
}
