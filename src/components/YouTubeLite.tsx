"use client";
import { useState } from "react";
import { Play } from "lucide-react";

/**
 * Click-to-play YouTube video. Shows the thumbnail first and only loads YouTube's player
 * when clicked, so the page stays fast. Uses youtube-nocookie.com (no tracking cookies until played).
 * Works for unlisted videos too.
 */
export function YouTubeLite({ id, label, large = false }: { id: string; label: string; large?: boolean }) {
    const [playing, setPlaying] = useState(false);

    return (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
            {playing ? (
                <iframe
                    src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
                    title={label}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                />
            ) : (
                <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full" aria-label={`Play: ${label}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                    <span className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <span
                        className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-blue-500 group-hover:bg-blue-600 shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-colors ${large ? "w-20 h-20" : "w-14 h-14"}`}
                    >
                        <Play className={`${large ? "w-8 h-8" : "w-6 h-6"} text-white fill-white ml-1`} />
                    </span>
                </button>
            )}
        </div>
    );
}
