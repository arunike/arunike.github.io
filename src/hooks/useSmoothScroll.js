import { useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../utils/prefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const SCROLL_SETTINGS = {
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false,
};

const useSmoothScroll = () => {
    const lenisRef = useRef(null);

    const start = useCallback(() => {
        const lenis = lenisRef.current;
        if (!lenis) return false;
        lenis.start();
        return true;
    }, []);

    const stop = useCallback(() => {
        const lenis = lenisRef.current;
        if (!lenis) return false;
        lenis.stop();
        return true;
    }, []);

    const scrollTo = useCallback((target, options) => {
        const lenis = lenisRef.current;
        if (!lenis) return false;
        lenis.scrollTo(target, options);
        return true;
    }, []);

    useEffect(() => {
        if (typeof window === "undefined") {
            return;
        }

        if (prefersReducedMotion()) {
            return;
        }

        const lenis = new Lenis(SCROLL_SETTINGS);
        lenisRef.current = lenis;

        lenis.on("scroll", ScrollTrigger.update);

        const raf = (time) => lenis.raf(time * 1000);

        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        return () => {
            gsap.ticker.remove(raf);
            lenis.destroy();
            lenisRef.current = null;
        };
    }, []);

    return { start, stop, scrollTo };
};

export default useSmoothScroll;
