"use client";
import { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';

const portfolioData: Record<string, { label: string; title: string; images: { src: string; alt: string; title?: string }[]; video?: string; vimeo?: string; hidden?: boolean }> = {
    // EHC Sports removed due to low resolution assets
    "Glastonbury Wellness": {
        label: "Wellness",
        title: "Glastonbury Wellness Centre",
        images: [
            { src: "/portfolio/too-many-paths.png", title: "Too Many Paths to Choose", alt: "Ad: hands sorting dried herbs and amethyst crystals on wood, headline 'Too many paths to choose?'" },
            { src: "/portfolio/your-path-to-peace.png", title: "Your Path to Peace", alt: "Ad: woman in a yoga pose at sunset with Glastonbury Tor behind, headline 'Your path to peace, resourced.'" },
        ],
    },
    // HIDDEN: these images 404 (they lived in the old Replit build's /assets). Re-upload them, update the src paths, then delete `hidden: true`.
    "Biochi": {
        hidden: true,
        label: "Supplements",
        title: "Biochi Natural Supplements",
        images: [
            { src: "https://www.avatar-alchemy.com/assets/Nature-Sourced_Power_version_1_1768848502687-LbAM2nBW.png", alt: "Nature-Sourced Power" },
            { src: "https://www.avatar-alchemy.com/assets/Overwhelmed_by_Supplements__version_1_1768848502689-DgbxlpBD.png", alt: "Overwhelmed by Supplements" },
            { src: "https://www.avatar-alchemy.com/assets/Treasure_1__Oceanic_Energy__version_1_1768848502691-Dd1c_OqK.png", alt: "Treasure 1: Oceanic Energy" },
            { src: "https://www.avatar-alchemy.com/assets/Treasure_2__Earthly_Power__version_1_1768848502690-WsfOVJbz.png", alt: "Treasure 2: Earthly Power" },
            { src: "https://www.avatar-alchemy.com/assets/Treasure_3__Botanical_Balance__version_1_1768848502690-CLxDHimA.png", alt: "Treasure 3: Botanical Balance" },
            { src: "https://www.avatar-alchemy.com/assets/The_Core_3_System_version_1_1768848502691-CHqRdMk3.png", alt: "The Core 3 System" },
        ],
    },
    // HIDDEN: images missing, see the note on Biochi.
    "British Chelonia Group": {
        hidden: true,
        label: "Conservation",
        title: "British Chelonia Group",
        images: [
            { src: "https://www.avatar-alchemy.com/assets/50_Million_Years_of_Survival_version_1_1768829321062-CC54o_lU.png", alt: "50 Million Years of Survival" },
            { src: "https://www.avatar-alchemy.com/assets/Ancient_Legacies_Need_Your_Help_version_1_1768829321069-Fqf0lg_0.png", alt: "Ancient Legacies Need Your Help" },
            { src: "https://www.avatar-alchemy.com/assets/Protecting_Chelonia_for_Generations_version_1_1768829321070-ChgJZnCV.png", alt: "Protecting Chelonia for Generations" },
        ],
    },
    // HIDDEN: images missing, see the note on Biochi.
    "Pet Info Club": {
        hidden: true,
        label: "Pets & History",
        title: "Pet Info Club / Museum",
        images: [
            { src: "https://www.avatar-alchemy.com/assets/logo_cali_1768830155882-DcuDmhE7.png", alt: "Museum of Aquarium & Pet History" },
            { src: "https://www.avatar-alchemy.com/assets/ChatGPT_Image_Jul_28__2025__04_03_36_PM_1758720677527_1768830242340-Bhy2Nu6D.png", alt: "PetInfoClub.com" },
        ],
        vimeo: "https://vimeo.com/1131463466"
    },
};

const categories = Object.keys(portfolioData).filter((cat) => !portfolioData[cat].hidden);

export function Portfolio() {
    const [activeTab, setActiveTab] = useState(categories[0]);
    const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);
    const data = portfolioData[activeTab];

    return (
        <section className="py-24 px-6 bg-[#070b14]">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Recent work</h2>
                <p className="text-xl text-gray-400 mb-12">
                    A selection of projects for clients and partners.
                </p>

                {/* Tabs (only shown when there is more than one project to choose from) */}
                {categories.length > 1 && <div className="flex flex-wrap justify-center gap-2 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveTab(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all border ${cat === activeTab
                                ? 'bg-blue-500 text-white border-primary'
                                : 'bg-transparent text-gray-400 border-white/10 hover:border-white/20 hover:text-white'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>}

                {/* Portfolio Grid - Changed to Flex for centering/symmetry */}
                <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto">
                    {data.images.map((img, idx) => (
                        <div
                            key={idx}
                            onClick={() => setSelectedImage(img)}
                            className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-[#0d1527] rounded-2xl overflow-hidden border border-white/5 shadow-2xl group hover:-translate-y-2 transition-transform duration-500 cursor-pointer"
                        >
                            <div className="aspect-square relative overflow-hidden bg-black/50">
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <span className="bg-black/70 text-white text-xs px-3 py-1 rounded-full backdrop-blur-sm">View Full Size</span>
                                </div>
                            </div>
                            <div className="p-4 text-left">
                                <span className="text-xs text-gray-500 uppercase tracking-widest mb-1 block">{data.label}</span>
                                <p className="text-sm font-medium text-gray-300 truncate">{img.title ?? img.alt}</p>
                            </div>
                        </div>
                    ))}

                    {/* Video card if exists */}
                    {data.video && (
                        <div className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-[#0d1527] rounded-2xl overflow-hidden border border-white/5 shadow-2xl group hover:-translate-y-2 transition-transform duration-500">
                            <div className="aspect-square relative overflow-hidden bg-black">
                                <video
                                    className="w-full h-full object-contain"
                                    controls
                                    playsInline
                                    muted
                                >
                                    <source src={data.video} type="video/mp4" />
                                </video>
                            </div>
                            <div className="p-4 text-left">
                                <span className="text-xs text-gray-500 uppercase tracking-widest mb-1 block">{data.label}</span>
                                <p className="text-sm font-medium text-gray-300">Video Content</p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Vimeo link */}
                {data.vimeo && (
                    <div className="mt-8">
                        <a
                            href={data.vimeo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover font-medium text-sm transition-colors"
                        >
                            Watch on Vimeo <ExternalLink className="w-4 h-4" />
                        </a>
                    </div>
                )}

            </div>

            {/* Lightbox Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
                    onClick={() => setSelectedImage(null)}
                >
                    <button
                        onClick={() => setSelectedImage(null)}
                        className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                    <img
                        src={selectedImage.src}
                        alt={selectedImage.alt}
                        className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
                    />
                </div>
            )}
        </section>
    );
}
