import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MOTION } from "../../../utils/motion";
import { prefersReducedMotion } from "../../../utils/prefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const TUCKED_PERCENT = 72;
const RISE_SECONDS = 1.3;
const POSTMARK_DROP_SCALE = 1.5;
// Stacked layouts skip the rise: it would leave a blank screen above the pocket.
const SIDE_BY_SIDE = "(min-width: 1001px)";

export const useEnvelopeScene = (sectionRef) => {
    useEffect(() => {
        if (prefersReducedMotion()) return;

        const media = gsap.matchMedia(sectionRef);

        media.add({ isSideBySide: SIDE_BY_SIDE, isAny: "all" }, (context) => {
            gsap.from(".contact-heading .char", {
                yPercent: 110,
                duration: MOTION.duration.slow,
                ease: MOTION.ease,
                stagger: MOTION.stagger.tight,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 65%",
                },
            });

            const delivery = gsap.timeline({
                scrollTrigger: {
                    trigger: ".envelope-front",
                    start: "top 98%",
                },
            });

            if (context.conditions.isSideBySide) {
                delivery.from(".letter", {
                    yPercent: TUCKED_PERCENT,
                    duration: RISE_SECONDS,
                    ease: MOTION.easeInOut,
                });
            }

            delivery.from(".postmark", {
                autoAlpha: 0,
                scale: POSTMARK_DROP_SCALE,
                duration: MOTION.duration.fast,
                ease: MOTION.easeIn,
            });
        });

        return () => media.revert();
    }, [sectionRef]);
};
