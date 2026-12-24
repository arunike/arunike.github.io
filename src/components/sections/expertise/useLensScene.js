import { useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { prefersReducedMotion } from "../../../utils/prefersReducedMotion";
import {
    getLensPhase,
    getLensRadii,
    getRoamPoint,
    getWordOpacity,
    settlePhase,
} from "./lensMotion";

gsap.registerPlugin(ScrollTrigger);

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";
const FOLLOW_SECONDS = 0.55;

const collectWords = (section) =>
    gsap.utils.toArray("[data-phrase-layer]", section).flatMap((phrase) => {
        const words = Array.from(phrase.children);
        return words.map((element, index) => ({
            element,
            index,
            count: words.length,
            layer: Number(phrase.dataset.phraseLayer),
        }));
    });

export const useLensScene = (sectionRef, stageRef) => {
    const [activeLayer, setActiveLayer] = useState(0);

    useLayoutEffect(() => {
        const section = sectionRef.current;
        const stage = stageRef.current;
        if (!section || !stage) return undefined;

        const reducedMotion = prefersReducedMotion();
        const services = stage.querySelector('[data-layer="services"]');
        const infrastructure = stage.querySelector(
            '[data-layer="infrastructure"]'
        );
        const rings = stage.querySelectorAll(".lens-ring circle");
        const words = collectWords(section);

        // Fractions of the stage, so a resize never strands the lens.
        const lens = { ...getRoamPoint(0) };
        let size = { width: stage.clientWidth, height: stage.clientHeight };
        let phase = getLensPhase(0);
        let progress = 0;
        // Kept after the pointer leaves, so the lens stays where it was put.
        let pointer = null;

        const clipTo = (element, center, radius) => {
            const clip = `circle(${radius.toFixed(1)}px at ${center.x.toFixed(1)}px ${center.y.toFixed(1)}px)`;
            element.style.clipPath = clip;
            element.style.webkitClipPath = clip;
        };

        const paintLens = () => {
            const center = { x: lens.x * size.width, y: lens.y * size.height };
            const radii = getLensRadii(phase, center, size);
            if (reducedMotion && phase.servicesGrowth === 0) radii.services = 0;

            clipTo(services, center, radii.services);
            clipTo(infrastructure, center, radii.infrastructure);

            const ringRadius =
                phase.servicesGrowth < 1
                    ? radii.services
                    : radii.infrastructure;
            rings.forEach((ring) => {
                ring.setAttribute("cx", center.x);
                ring.setAttribute("cy", center.y);
                ring.setAttribute("r", ringRadius);
            });
        };

        const moveLens = () =>
            gsap.to(lens, {
                ...(pointer ?? getRoamPoint(progress)),
                duration: reducedMotion ? 0 : FOLLOW_SECONDS,
                ease: "power3.out",
                overwrite: true,
                onUpdate: paintLens,
            });

        const renderScroll = (nextProgress) => {
            progress = nextProgress;
            const rawPhase = getLensPhase(progress);
            phase = reducedMotion ? settlePhase(rawPhase) : rawPhase;

            words.forEach(({ element, layer, index, count }) => {
                element.style.opacity = getWordOpacity(
                    layer,
                    index,
                    count,
                    phase
                );
            });
            setActiveLayer(phase.activeLayer);
            paintLens();
            moveLens();
        };

        renderScroll(0);

        const trigger = ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            onUpdate: (self) => renderScroll(self.progress),
            onRefresh: (self) => renderScroll(self.progress),
        });

        // The looping details only run while they can be seen.
        const visibility = new IntersectionObserver(([entry]) =>
            section.classList.toggle("is-live", entry.isIntersecting)
        );
        visibility.observe(stage);

        const resize = new ResizeObserver(() => {
            size = { width: stage.clientWidth, height: stage.clientHeight };
            paintLens();
        });
        resize.observe(stage);

        const handlePointerMove = (event) => {
            const bounds = stage.getBoundingClientRect();
            pointer = {
                x: (event.clientX - bounds.left) / bounds.width,
                y: (event.clientY - bounds.top) / bounds.height,
            };
            moveLens();
        };
        const followsPointer =
            !reducedMotion && window.matchMedia(FINE_POINTER_QUERY).matches;
        if (followsPointer) {
            stage.addEventListener("pointermove", handlePointerMove, {
                passive: true,
            });
        }

        return () => {
            stage.removeEventListener("pointermove", handlePointerMove);
            visibility.disconnect();
            resize.disconnect();
            trigger.kill();
            gsap.killTweensOf(lens);
        };
    }, [sectionRef, stageRef]);

    return activeLayer;
};
