import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "../../../utils/prefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

// How far down the screen the tip of the line sits while it draws. Every
// segment shares it, so one starts exactly where the last one ended.
const TIP_POSITION = "68%";
const COPY_REVEAL_START = "top 84%";

const createSegmentTrigger = (segment) => {
    const lines = segment.querySelectorAll(".career-line");
    const details = [...segment.querySelectorAll("[data-at]")].map(
        (element) => ({ element, at: Number(element.dataset.at) })
    );
    const draw = ({ progress }) => {
        lines.forEach((line) => {
            line.style.strokeDashoffset = 1 - progress;
        });
        details.forEach(({ element, at }) =>
            element.classList.toggle("is-drawn", progress >= at)
        );
    };
    return ScrollTrigger.create({
        trigger: segment,
        start: `top ${TIP_POSITION}`,
        end: `bottom ${TIP_POSITION}`,
        onUpdate: draw,
        onRefresh: draw,
    });
};

// Without this hook, or with reduced motion, the line is simply shown drawn.
const useLineDrawing = (sectionRef) => {
    useLayoutEffect(() => {
        const section = sectionRef.current;
        if (!section || prefersReducedMotion()) return undefined;

        section.classList.add("is-drawing");
        const segments = [...section.querySelectorAll("[data-segment]")];
        const triggers = segments.map(createSegmentTrigger);

        section.querySelectorAll("[data-copy]").forEach((copy) =>
            triggers.push(
                ScrollTrigger.create({
                    trigger: copy,
                    start: COPY_REVEAL_START,
                    end: "max",
                    toggleClass: "is-drawn",
                })
            )
        );

        // The looping details only run while they can be seen.
        const visibility = new IntersectionObserver((entries) =>
            entries.forEach(({ target, isIntersecting }) =>
                target.classList.toggle("is-live", isIntersecting)
            )
        );
        segments.forEach((segment) => visibility.observe(segment));

        return () => {
            visibility.disconnect();
            triggers.forEach((trigger) => trigger.kill());
            section.classList.remove("is-drawing");
        };
    }, [sectionRef]);
};

export default useLineDrawing;
