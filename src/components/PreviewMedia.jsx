import { prefersReducedMotion } from "../utils/prefersReducedMotion";

const isVideo = (src) => src.endsWith(".mp4");

// Screen recordings are muted videos, which are far smaller than GIFs.
const PreviewMedia = ({ src, alt, ...props }) => {
    if (!isVideo(src)) {
        return <img src={src} alt={alt} decoding="async" {...props} />;
    }

    const isStill = prefersReducedMotion();
    return (
        <video
            src={src}
            aria-label={alt}
            autoPlay={!isStill}
            controls={isStill}
            muted
            loop
            playsInline
            {...props}
        />
    );
};

export default PreviewMedia;
