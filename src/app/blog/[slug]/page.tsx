import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { articles, articleSchema, formatDate, getArticle } from "@/lib/articles";

// Markdown articles in src/content/blog. The older posts have their own folders under src/app/blog.
export const dynamicParams = false;
export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const a = getArticle((await params).slug);
    if (!a) return {};
    const path = `/blog/${a.slug}`;
    return {
        title: a.title,
        description: a.description,
        alternates: { canonical: path },
        openGraph: { type: "article", title: a.title, description: a.description, url: path, publishedTime: a.date, authors: ["Kenny Swann"] },
    };
}

export default async function ArticlePage({ params }: Props) {
    const a = getArticle((await params).slug);
    if (!a) notFound();

    return (
        <main className="min-h-screen bg-[#070b14] text-white">
            <JsonLd data={articleSchema(a)} />
            <Navbar />

            <article className="pt-32 pb-20 px-4 sm:px-6 max-w-3xl mx-auto">
                <Link href="/#blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary transition-colors mb-8 text-sm">
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </Link>
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-6">
                    <span>By {a.author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> <time dateTime={a.date}>{formatDate(a.date)}</time></span>
                </p>
                <div className="article-body" dangerouslySetInnerHTML={{ __html: a.html }} />
            </article>

            <Footer />
        </main>
    );
}
