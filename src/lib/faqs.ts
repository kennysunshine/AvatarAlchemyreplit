// Answers drafted by Claude from general knowledge and approved by Kenny.
export const faqs: { q: string; a: string }[] = [
    {
        q: "How does my business show up in AI search results like ChatGPT and Gemini?",
        a: "AI assistants such as ChatGPT, Gemini and Google's AI Overviews build their answers from information they find across the web: your website, your Google Business Profile, reviews, directory listings and mentions on other sites. They tend to recommend businesses they can clearly identify and trust. To show up, your business needs the same details everywhere (name, contact details and what you do), a website that states plainly what you offer and who you serve, structured data that machines can read, and genuine reviews and mentions from other websites.",
    },
    {
        q: "What is a 'Digital Twin' or AI Avatar for business?",
        a: "A Digital Twin is an AI-generated video presenter, often modelled on the business owner's own face and voice with their permission. Once it is set up, you can create new videos by supplying a script, without filming each one. Businesses use them for social media clips, explainer videos, training and versions of the same message in other languages. You can see examples made with my own Digital Twin on the Video & AI Avatars page.",
    },
    {
        q: "How much content do I need to start video repurposing?",
        a: "Less than you might think. A single long video, such as a webinar, talk, interview or tutorial, can be cut into many short clips for TikTok, Instagram Reels and YouTube Shorts, each with captions and your branding. If you have older recordings sitting unused, they are usually a good place to start. Every repurposing project begins with a conversation about your goals and the content you already have, so we can agree on what will work best for you.",
    },
    {
        q: "Is traditional SEO dead because of AI?",
        a: "No, but it has changed. AI search tools still rely on the same foundations as traditional SEO: a fast, well-structured website, clear information about what you do, and trusted links and mentions from other sites. What is new is that AI tools summarise an answer instead of just listing links, so being clearly described and widely mentioned matters more than ever. The best approach is to do both: solid SEO for Google, and making sure AI tools can understand and recommend you.",
    },
    {
        q: "What's the difference between AI Visibility and Programmatic SEO?",
        a: "AI Visibility gets the basics right so Google and AI tools can find and trust you: structured data on your site, a complete Google Business Profile, consistent listings, a simple way to ask for reviews, and a monthly check of what ChatGPT, Gemini and Perplexity say about you. Programmatic SEO builds on that. It adds hundreds of useful pages, one for each service and area your customers search for. The Programmatic SEO monthly plan includes everything in AI Visibility.",
    },
    {
        q: "Why is there a minimum term?",
        a: "This work usually takes a few months to show, so the minimum gives it time to work. AI Visibility has a 6-month minimum at the lower price or a 3-month minimum at the higher price. Programmatic SEO is £3,000 build, then £1,000/month, with a 6-month minimum. After the minimum, both are rolling monthly and you can stop at any time. You keep every page built.",
    },
];

export function faqPageSchema(list: { q: string; a: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: list.map(({ q, a }) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
        })),
    };
}
