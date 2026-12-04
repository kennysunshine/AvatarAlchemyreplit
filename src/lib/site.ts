// Single source for the site's address and the business details search engines read.
import { AREAS, PRICES, PSEO_URL } from "@/components/shared/site-links";

export const SITE_URL = "https://www.avatar-alchemy.com";
export const BUSINESS_NAME = "Avatar Alchemy";
export const SITE_DESCRIPTION =
    "Websites, Google visibility and AI search for local businesses across the UK, from a base in Wells, Somerset.";

export const BUSINESS_ID = `${SITE_URL}/#business`;
export const FOUNDER_ID = `${SITE_URL}/#kenny-swann`;

// Matches the footer line (LOCATION_LINE): the listed towns plus the UK.
export const AREA_SERVED = [
    ...AREAS.map((name) => ({ "@type": "City", name })),
    { "@type": "Country", name: "United Kingdom" },
];

/** Reference to the business, for `provider` on Service schema. */
export const PROVIDER = { "@id": BUSINESS_ID, "@type": "ProfessionalService", name: BUSINESS_NAME };

// Business details read by Google and AI tools (schema.org ProfessionalService + founder).
// Confirmed by Kenny: phone, email (kenny.swann@), Mon–Fri 9–5 hours. No price range on purpose (removed at Kenny's request).
export const businessSchema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "ProfessionalService",
            "@id": BUSINESS_ID,
            name: BUSINESS_NAME,
            url: SITE_URL,
            telephone: "+447856430336",
            email: "kenny.swann@avatar-alchemy.com",
            image: `${SITE_URL}/avatar-alchemy-logo.png`,
            logo: `${SITE_URL}/avatar-alchemy-logo.png`,
            description: SITE_DESCRIPTION,
            founder: { "@id": FOUNDER_ID },
            // Service-area business: town and county only, no street address.
            address: {
                "@type": "PostalAddress",
                addressLocality: "Wells",
                addressRegion: "Somerset",
                addressCountry: "GB",
            },
            areaServed: AREA_SERVED,
            sameAs: [
                "https://www.linkedin.com/company/avataralchemy/",
                "https://www.facebook.com/profile.php?id=61551733191534",
                "https://www.youtube.com/@KennyswannAI",
            ],
            openingHoursSpecification: [
                {
                    "@type": "OpeningHoursSpecification",
                    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                    opens: "09:00",
                    closes: "17:00",
                },
            ],
        },
        {
            "@type": "Person",
            "@id": FOUNDER_ID,
            name: "Kenny Swann",
            url: `${SITE_URL}/#about`,
            worksFor: { "@id": BUSINESS_ID },
        },
    ],
};

export const AI_VISIBILITY_DESCRIPTION =
    "Make sure Google, ChatGPT, Gemini and Perplexity can clearly identify your business and trust it enough to recommend. From £395/month, no setup fee.";

export const aiVisibilityService = {
    "@type": "Service",
    name: "AI Visibility",
    description: AI_VISIBILITY_DESCRIPTION,
    url: `${SITE_URL}/ai-visibility`,
    serviceType: "AI search and Google visibility",
    areaServed: AREA_SERVED,
    provider: PROVIDER,
    offers: [
        { "@type": "Offer", name: "AI Visibility, 6-month plan", price: PRICES.aiVisibility6, priceCurrency: "GBP", description: "Per month, 6-month minimum, then rolling monthly" },
        { "@type": "Offer", name: "AI Visibility, 3-month plan", price: PRICES.aiVisibility3, priceCurrency: "GBP", description: "Per month, 3-month minimum, then rolling monthly" },
    ],
};

export const pseoService = {
    "@type": "Service",
    name: "Programmatic SEO",
    description: "£3,000 build, then £1,000/month. 6-month minimum, then rolling monthly. You keep every page built. Includes everything in AI Visibility.",
    url: `${PSEO_URL}/`,
    serviceType: "Programmatic SEO",
    areaServed: AREA_SERVED,
    provider: PROVIDER,
    offers: [
        { "@type": "Offer", name: "Programmatic SEO build", price: PRICES.pseoBuild, priceCurrency: "GBP", description: "One-off build" },
        { "@type": "Offer", name: "Programmatic SEO monthly plan", price: PRICES.pseoMonthly, priceCurrency: "GBP", description: "Per month, 6-month minimum, then rolling monthly" },
    ],
};

export type BlogPost = {
    slug: string;
    title: string;
    description: string;
    datePublished: string; // ISO date
    category: string;
};

// Titles, dates and categories match each post page; descriptions are taken from each post's opening paragraph.
export const blogPosts: Record<string, BlogPost> = {
    "what-is-geo": {
        slug: "what-is-geo",
        title: "What is GEO? (Generative Engine Optimization)",
        description:
            "As Google Search Generative Experience (SGE), Perplexity, and ChatGPT become the primary ways people find information, a new discipline has emerged: Generative Engine Optimization (GEO).",
        datePublished: "2026-01-15",
        category: "AI Search",
    },
    "local-business-ai-search": {
        slug: "local-business-ai-search",
        title: "How AI Search Engines Recommend Local Businesses",
        description:
            "If you own a local business, the way customers find you has fundamentally changed. It's no longer just about \"near me\" searches—it's about how AI models perceive your real-world reputation.",
        datePublished: "2026-01-10",
        category: "Local Business",
    },
    "digital-twins": {
        slug: "digital-twins",
        title: "Digital Twins: The Future of Content Creation",
        description:
            "Digital Twins of creators, founders, and brands are revolutionizing how content is produced, distributed, and consumed.",
        datePublished: "2026-01-05",
        category: "AI Avatars",
    },
};

export function blogPostMetadata(slug: string) {
    const post = blogPosts[slug];
    const path = `/blog/${slug}`;
    return {
        title: post.title,
        description: post.description,
        alternates: { canonical: path },
        openGraph: {
            type: "article" as const,
            title: post.title,
            description: post.description,
            url: path,
            publishedTime: post.datePublished,
        },
    };
}

export function blogPostSchema(slug: string) {
    const post = blogPosts[slug];
    return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.description,
        datePublished: post.datePublished,
        articleSection: post.category,
        mainEntityOfPage: `${SITE_URL}/blog/${slug}`,
        image: `${SITE_URL}/avatar-alchemy-logo.png`,
        author: { "@id": `${SITE_URL}/#business`, "@type": "Organization", name: BUSINESS_NAME },
        publisher: { "@id": `${SITE_URL}/#business`, "@type": "Organization", name: BUSINESS_NAME },
    };
}
