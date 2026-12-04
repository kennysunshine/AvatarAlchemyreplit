import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { SITE_URL, BUSINESS_ID, BUSINESS_NAME, FOUNDER_ID } from "./site";

/**
 * Articles written by Kenny as Markdown with front matter, in src/content/blog/<slug>.md.
 * The wording is published exactly as written; read at build time so it is in the server HTML.
 */
const DIR = path.join(process.cwd(), "src/content/blog");

export type Article = {
    slug: string;
    title: string;
    description: string;
    author: string;
    date: string; // ISO date
    html: string;
    faqs: { q: string; a: string }[];
};

function parse(file: string): Article {
    const raw = fs.readFileSync(path.join(DIR, file), "utf8");
    const [, front, body] = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)!;
    const meta = Object.fromEntries(
        front.split("\n").map((line) => {
            const i = line.indexOf(":");
            return [line.slice(0, i).trim(), line.slice(i + 1).trim().replace(/^"(.*)"$/, "$1")];
        }),
    );
    // FAQ section: "**Question?**" on one line, the answer on the next, ending at the "---" rule.
    const faqSection = body.split("## Frequently asked questions")[1]?.split(/\n---\n/)[0] ?? "";
    const faqs = Array.from(faqSection.matchAll(/^\*\*(.+?)\*\*\n(.+)$/gm), ([, q, a]) => ({ q, a: a.trim() }));
    return {
        slug: meta.slug,
        title: meta.title,
        description: meta.description,
        author: meta.author,
        date: meta.date,
        // breaks: true keeps each FAQ answer on its own line under the question, as in the source file.
        html: marked.parse(body, { async: false, breaks: true }),
        faqs,
    };
}

export const articles: Article[] = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map(parse)
    .sort((a, b) => b.date.localeCompare(a.date));

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

export const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function articleSchema(a: Article) {
    const url = `${SITE_URL}/blog/${a.slug}`;
    const graph: object[] = [
        {
            "@type": "Article",
            headline: a.title,
            description: a.description,
            // Google wants a full datetime with timezone; midnight UK time (GMT) on the front-matter date.
            datePublished: `${a.date}T00:00:00+00:00`,
            mainEntityOfPage: url,
            url,
            image: `${SITE_URL}/avatar-alchemy-logo.png`,
            author: { "@type": "Person", "@id": FOUNDER_ID, name: "Kenny Swann", url: `${SITE_URL}/#about` },
            publisher: { "@type": "Organization", "@id": BUSINESS_ID, name: BUSINESS_NAME, logo: `${SITE_URL}/avatar-alchemy-logo.png` },
        },
    ];
    if (a.faqs.length) {
        graph.push({
            "@type": "FAQPage",
            mainEntity: a.faqs.map(({ q, a: answer }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: answer } })),
        });
    }
    return { "@context": "https://schema.org", "@graph": graph };
}
