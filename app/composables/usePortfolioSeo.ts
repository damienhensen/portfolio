import type { Screenshot } from "~/types/Screenshot";
import { profiles } from "~/constants/profiles";

const origin = "https://damienhensen.nl";
const author = {
  "@type": "Person",
  "@id": origin + "/about/#person",
  name: "Damien Hensen",
  jobTitle: "Software Engineer",
  url: origin + "/about/",
  image: origin + "/images/damien.jpg",
  sameAs: profiles
    .filter(([label]) => label === "GitHub" || label === "LinkedIn")
    .map(([, url]) => url),
};

type PageMeta = {
  title: string;
  description: string;
  type:
    | "WebSite"
    | "CollectionPage"
    | "ProfilePage"
    | "ContactPage"
    | "BlogPosting"
    | "SoftwareSourceCode";
  image?: Screenshot;
  published?: string;
  modified?: string;
  repository?: string;
  tags?: string[];
};

export function usePortfolioSeo(getPage: () => PageMeta) {
  const { nl } = useRetro();
  const route = useRoute();
  const localePath = useLocalePath();
  const path = route.path.replace(/^\/en(?=\/)/, "");
  const dutch = origin + localePath(path, "nl");
  const english = origin + localePath(path, "en");
  const url = origin + route.path;
  const page = computed(getPage);
  const image = computed(() =>
    page.value.image ? origin + page.value.image.src : author.image,
  );
  const alt = computed(() => page.value.image?.alt || author.name);

  useSeoMeta({
    title: () => page.value.title,
    description: () => page.value.description,
    author: author.name,
    ogSiteName: author.name,
    ogLocale: () => (nl.value ? "nl_NL" : "en_GB"),
    ogType: () =>
      page.value.type === "BlogPosting"
        ? "article"
        : page.value.type === "ProfilePage"
          ? "profile"
          : "website",
    ogUrl: url,
    ogTitle: () => page.value.title,
    ogDescription: () => page.value.description,
    ogImage: image,
    ogImageAlt: alt,
    articlePublishedTime: () => page.value.published,
    articleModifiedTime: () => page.value.modified,
    twitterCard: () =>
      page.value.image?.type === "desktop" ? "summary_large_image" : "summary",
    twitterTitle: () => page.value.title,
    twitterDescription: () => page.value.description,
    twitterImage: image,
    twitterImageAlt: alt,
  });

  useHead(() => {
    const { type, title, description, published, modified, repository, tags } =
      page.value;
    const data = {
      "@context": "https://schema.org",
      "@type": type,
      name: type === "WebSite" ? author.name : title,
      description,
      url,
      image: image.value,
      inLanguage: nl.value ? "nl" : "en",
      author: { ...author, url: origin + localePath("/about/") },
      ...(type === "ProfilePage" && { mainEntity: author }),
      ...(type === "BlogPosting" && {
        headline: title.replace(/ \| Damien Hensen$/, ""),
        datePublished: published,
        dateModified: modified,
        mainEntityOfPage: url,
      }),
      codeRepository: repository,
      keywords: tags,
    };
    return {
      link: [
        { rel: "canonical", href: url },
        { rel: "alternate", hreflang: "nl", href: dutch },
        { rel: "alternate", hreflang: "en", href: english },
        { rel: "alternate", hreflang: "x-default", href: dutch },
      ],
      script: [
        {
          key: "portfolio-schema",
          type: "application/ld+json",
          innerHTML: JSON.stringify(data).replaceAll("<", "\\u003c"),
        },
      ],
    };
  });
}
