import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Symbols from "../assets/images/symbols/symbols.png";
import { MOTION } from "../utils/motion";
import splitChars from "../utils/splitChars";

const Landing = ({ loaded }) => {
    const landingRef = useRef(null);

    useLayoutEffect(() => {
        if (!loaded) return;

        let ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.from(".landing-name .char", {
                y: "110%",
                duration: MOTION.duration.slow,
                ease: MOTION.ease,
                stagger: MOTION.stagger.tight,
                delay: 0,
            });
        }, landingRef);

        return () => ctx.revert();
    }, [loaded]);

    return (
        <section id="landing" className="landing" ref={landingRef}>
            <h1 className="landing-name" aria-label="Richie Zhou">
                <span className="landing-header landing-header-1">
                    <span className="masked-line">{splitChars("Richie")}</span>
                </span>
                <span className="landing-header landing-header-2">
                    <span className="masked-line">{splitChars("Zhou")}</span>
                </span>
            </h1>
            <div className="landing-footer">
                <div className="landing-footer-symbols">
                    <img src={Symbols} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="landing-footer-tags">
                    <p className="mn">Showcase Mode: ON </p>
                </div>
            </div>
        </section>
    );
};

export default Landing;
