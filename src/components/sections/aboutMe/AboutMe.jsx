import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ProfilePicture from "../../../assets/images/profile_picture.png";
import { MOTION } from "../../../utils/motion";
import { prefersReducedMotion } from "../../../utils/prefersReducedMotion";
import splitChars from "../../../utils/splitChars";

gsap.registerPlugin(ScrollTrigger);

const GREETING = ["Hi, I’m", "Richie"];
const PORTRAIT_GROWTH = 1.06;

const AboutMe = () => {
    const sectionRef = useRef(null);
    const portraitRef = useRef(null);

    useEffect(() => {
        if (prefersReducedMotion()) return;

        const ctx = gsap.context((self) => {
            const trigger = sectionRef.current;

            gsap.to(portraitRef.current, {
                scale: PORTRAIT_GROWTH,
                ease: "none",
                scrollTrigger: {
                    trigger,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            gsap.timeline({ scrollTrigger: { trigger, start: "top 72%" } })
                .from(self.selector(".char"), {
                    yPercent: 110,
                    duration: MOTION.duration.slow,
                    ease: MOTION.ease,
                    stagger: MOTION.stagger.tight,
                })
                .from(
                    self.selector(".about-rise"),
                    {
                        y: 18,
                        autoAlpha: 0,
                        duration: MOTION.duration.base,
                        ease: MOTION.ease,
                        stagger: MOTION.stagger.base,
                    },
                    0.2
                );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="about-hero" className="about" ref={sectionRef}>
            <div className="about-copy">
                <h2 className="about-heading" aria-label={GREETING.join(" ")}>
                    {GREETING.map((line) => (
                        <span
                            key={line}
                            className="masked-line"
                            aria-hidden="true"
                        >
                            {splitChars(line)}
                        </span>
                    ))}
                </h2>
                <p className="about-lead about-rise">
                    I bring a Day 1 mindset to every project: stay close to
                    users, move fast, and keep raising the bar.
                </p>
                <p className="about-body about-rise">
                    I studied Computer Science and Data Science at UW–Madison.
                </p>
            </div>

            <div className="about-portrait">
                <img
                    ref={portraitRef}
                    src={ProfilePicture}
                    alt="Illustration of Richie coding on a laptop in a Wisconsin hoodie"
                    loading="lazy"
                    decoding="async"
                />
            </div>
        </section>
    );
};

export default AboutMe;
