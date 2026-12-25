import { useLayoutEffect, useRef, useMemo, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { projects } from "../../../pages/projects/components/projectsData";
import FeaturedStations from "./components/FeaturedStations";
import { PAGES } from "../../../siteConfig";
import { MOTION } from "../../../utils/motion";
import { prefersReducedMotion } from "../../../utils/prefersReducedMotion";
import {
    LAYER_DISTANCE,
    clamp,
    getCameraPosition,
    getCharShift,
    getCopyPresence,
    getLayerPose,
    getSceneOpacity,
} from "./depthMotion";
import { attachPointerParallax } from "./pointerParallax";

gsap.registerPlugin(ScrollTrigger);

const SCROLL_PER_STATION = 840;
const INTRO_START = "top 65%";
const POINTER_SHIFT_PX = { front: 16, middle: 8, back: -6 };
// Present while a station can be seen, which is when its artwork plays.
const LIVE_ATTRIBUTE = "data-live";
const COPY_DETAIL_SELECTOR =
    ".project-cat, .project-desc, .project-tags, .project-actions";

const FeaturedProjects = () => {
    const triggerRef = useRef(null);
    const dashRef = useRef(null);

    const featuredProjects = useMemo(
        () => projects.filter((p) => p.isFeatured),
        []
    );

    const [activeIndex, setActiveIndex] = useState(0);

    useLayoutEffect(() => {
        // The last stop leads to the Projects page.
        const totalStations =
            featuredProjects.length + (PAGES.projects ? 1 : 0);
        const scrollDistance = totalStations * SCROLL_PER_STATION;
        const mm = gsap.matchMedia();

        mm.add("(min-width: 1001px)", () => {
            const section = triggerRef.current;
            if (!section) return undefined;

            const reducedMotion = prefersReducedMotion();
            const stations = gsap.utils
                .toArray(".depth-station", section)
                .map((station) => ({
                    station,
                    copy: station.querySelector(".depth-copy"),
                    scene: station.querySelector(".depth-scene"),
                    chars: station.querySelectorAll(".char"),
                    details: station.querySelectorAll(COPY_DETAIL_SELECTOR),
                    layers: gsap.utils
                        .toArray(".depth-layer", station)
                        .map((element) => ({
                            element,
                            float: element.querySelector(".depth-float"),
                            plane: element.dataset.plane,
                        })),
                }));

            const renderScene = (
                { station, scene, layers },
                index,
                position
            ) => {
                const opacity = getSceneOpacity(index, position);
                station.toggleAttribute(LIVE_ATTRIBUTE, opacity > 0);
                gsap.set(scene, { autoAlpha: opacity });
                if (opacity === 0) return;

                layers.forEach(({ element, plane }) =>
                    gsap.set(
                        element,
                        getLayerPose(
                            index,
                            position,
                            LAYER_DISTANCE[plane],
                            window.innerWidth
                        )
                    )
                );
            };

            const renderCopy = ({ copy, chars, details }, index, position) => {
                const presence = getCopyPresence(index, position);
                const isVisible = presence.enter > 0 && presence.leave < 1;
                gsap.set(copy, { autoAlpha: isVisible ? 1 : 0 });
                if (!isVisible) return;

                chars.forEach((char, charIndex) =>
                    gsap.set(char, {
                        yPercent: getCharShift(
                            charIndex,
                            chars.length,
                            presence
                        ),
                    })
                );
                gsap.set(details, {
                    opacity: presence.enter * (1 - presence.leave),
                    y: (1 - presence.enter) * 14 - presence.leave * 10,
                });
            };

            const render = (rawPosition) => {
                const position = reducedMotion
                    ? Math.max(Math.round(rawPosition), 0)
                    : rawPosition;
                stations.forEach((station, index) => {
                    renderScene(station, index, position);
                    renderCopy(station, index, position);
                });
                setActiveIndex(
                    clamp(Math.round(position), 0, totalStations - 1)
                );
            };

            const renderScroll = (progress) => {
                const position = getCameraPosition(progress, totalStations);
                dashRef.current?.style.setProperty(
                    "--featured-progress",
                    position / (totalStations - 1)
                );
                render(position);
            };

            render(-1);

            // The first project arrives on approach, so the section already
            // shows it when it pins or when the nav jumps here.
            const introTrigger = ScrollTrigger.create({
                trigger: section,
                start: INTRO_START,
                end: "top top",
                onUpdate: (self) => {
                    if (self.progress < 1) render(self.progress - 1);
                },
            });

            const pinTrigger = ScrollTrigger.create({
                trigger: section,
                start: "top top",
                end: `+=${scrollDistance}`,
                pin: ".featured-projects-pin",
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onToggle: (self) =>
                    section.classList.toggle("is-pinned", self.isActive),
                onUpdate: (self) => renderScroll(self.progress),
                onRefresh: (self) => {
                    if (introTrigger.progress < 1) {
                        render(introTrigger.progress - 1);
                    } else {
                        renderScroll(self.progress);
                    }
                },
            });

            const detachParallax = reducedMotion
                ? () => {}
                : attachPointerParallax(
                      section,
                      stations.flatMap(({ layers }) =>
                          layers.map(({ float, plane }) => ({
                              element: float,
                              shift: POINTER_SHIFT_PX[plane],
                          }))
                      )
                  );

            return () => {
                detachParallax();
                introTrigger.kill();
                pinTrigger.kill();
                section.classList.remove("is-pinned");
                stations.forEach(({ station }) =>
                    station.removeAttribute(LIVE_ATTRIBUTE)
                );
                gsap.set(
                    stations.flatMap(
                        ({ copy, scene, chars, details, layers }) => [
                            copy,
                            scene,
                            ...chars,
                            ...details,
                            ...layers.map(({ element }) => element),
                        ]
                    ),
                    { clearProps: "transform,opacity,visibility" }
                );
            };
        });

        mm.add("(max-width: 1000px)", () => {
            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add(
                                "project-slide-animated"
                            );
                            observer.unobserve(entry.target);
                        }
                    });
                },
                {
                    rootMargin: MOTION.reveal.rootMargin,
                    threshold: MOTION.reveal.threshold,
                }
            );

            const slides = document.querySelectorAll(".project-slide");
            slides.forEach((slide) => observer.observe(slide));

            const liveObserver = new IntersectionObserver((entries) =>
                entries.forEach(({ target, isIntersecting }) =>
                    target.toggleAttribute(LIVE_ATTRIBUTE, isIntersecting)
                )
            );
            slides.forEach((slide) => liveObserver.observe(slide));

            return () => {
                slides.forEach((slide) => {
                    observer.unobserve(slide);
                    slide.removeAttribute(LIVE_ATTRIBUTE);
                });
                liveObserver.disconnect();
            };
        });

        return () => {
            mm.revert();
        };
    }, [featuredProjects]);

    return (
        <section
            id="featured-projects"
            className="featured-projects-container"
            ref={triggerRef}
        >
            <div className="featured-projects-pin">
                <div className="featured-header section-header">
                    <p className="featured-kicker">Portfolio Selection</p>
                    <h2 className="section-title">Featured Projects</h2>
                    <p className="featured-subtitle section-subtitle">
                        Product platforms, data tools, and interactive web
                        experiences.
                    </p>
                </div>

                <FeaturedStations
                    projects={featuredProjects}
                    projectCount={projects.length}
                    activeIndex={activeIndex}
                />

                <div
                    className="featured-scroll-dash"
                    aria-hidden="true"
                    ref={dashRef}
                >
                    <span>
                        {activeIndex < featuredProjects.length
                            ? String(activeIndex + 1).padStart(2, "0")
                            : "All"}
                    </span>
                    <div className="featured-scroll-track">
                        <div className="featured-scroll-fill"></div>
                    </div>
                    <span>
                        {String(featuredProjects.length).padStart(2, "0")}
                    </span>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProjects;
