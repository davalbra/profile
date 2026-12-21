import { profile, services, type ProjectImage } from "@/utils/portfolio"

type PublicPage = {
  title: string
  description: string
  path: string
  name: string
} & (
  | { type: "ProfilePage"; section?: never }
  | { type: "Service"; section: "Servicios" }
  | { type: "CreativeWork"; section: "Proyectos"; images: ProjectImage[] }
)

const origin = profile.origin
const author = { "@id": origin + "/#david-bravo" }
const website = { "@id": origin + "/#website" }
const area = ["Ecuador", "Latinoamérica"]

export function usePortfolioSeo(page: PublicPage) {
  const url = origin + page.path
  const isProject = page.type === "CreativeWork"
  const image = isProject ? url + "-social.jpg" : origin + "/david-bravo.png"
  const imageAlt = isProject
    ? page.name + " · " + page.images[0].alt
    : "David Bravo, programador independiente en Guayaquil, Ecuador"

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
    ogImageAlt: imageAlt,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: isProject ? "image/jpeg" : "image/png",
    twitterCard: "summary_large_image",
    twitterTitle: page.title,
    twitterDescription: page.description,
    twitterImage: image,
    twitterImageAlt: imageAlt,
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
              : {
                  author,
                  inLanguage: "es",
                  image: page.images.map(({ src, width, height, caption }) => ({
                    "@type": "ImageObject",
                    contentUrl: origin + src,
                    width,
                    height,
                    caption,
                  })),
                }),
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
    link: [{ rel: "canonical", href: url }],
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
