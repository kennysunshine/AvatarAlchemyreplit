/**
 * Vimeo player. For a private (unlisted) link, pass the hash, the part after the video number
 * in the share link, e.g. vimeo.com/1219006222/a1f41bf612 → id "1219006222", hash "a1f41bf612".
 * It only plays on this site if the video's Vimeo privacy settings allow avatar-alchemy.com.
 */
export function VimeoEmbed({ id, hash, label }: { id: string; hash?: string; label: string }) {
    const src = `https://player.vimeo.com/video/${id}?${hash ? `h=${hash}&` : ""}dnt=1&title=0&byline=0&portrait=0`;
    return (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
            <iframe
                src={src}
                title={label}
                loading="lazy"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
            />
        </div>
    );
}
