import { useRef } from "react";

import InfrastructureLayer from "./components/InfrastructureLayer";
import InterfaceLayer from "./components/InterfaceLayer";
import ServicesLayer from "./components/ServicesLayer";
import { HEADLINE, LAYERS } from "./expertiseData";
import { useLensScene } from "./useLensScene";

const FULL_HEADLINE = HEADLINE.map(({ text }) => text).join(" ");

const Expertise = () => {
    const sectionRef = useRef(null);
    const stageRef = useRef(null);
    const activeLayer = useLensScene(sectionRef, stageRef);

    return (
        <section
            id="expertise"
            className="expertise-container"
            ref={sectionRef}
        >
            <div className="expertise-pin">
                <h2 className="expertise-headline" aria-label={FULL_HEADLINE}>
                    {HEADLINE.map(({ layer, text }) => (
                        <span
                            key={layer}
                            className="expertise-phrase"
                            data-phrase-layer={layer}
                            aria-hidden="true"
                        >
                            {text.split(" ").map((word, index) => (
                                <span key={index}>{`${word} `}</span>
                            ))}
                        </span>
                    ))}
                </h2>

                <div className="xray-frame">
                    <div
                        className="xray-stage"
                        ref={stageRef}
                        aria-hidden="true"
                    >
                        <div className="xray-layer" data-layer="interface">
                            <InterfaceLayer />
                        </div>
                        <div className="xray-layer" data-layer="services">
                            <ServicesLayer />
                        </div>
                        <div className="xray-layer" data-layer="infrastructure">
                            <InfrastructureLayer />
                        </div>
                        <svg className="lens-ring">
                            <circle className="lens-ring-edge" />
                            <circle className="lens-ring-glass" />
                        </svg>
                    </div>
                </div>

                <ul className="xray-captions">
                    {LAYERS.map(({ id, label, skills }, index) => (
                        <li
                            key={id}
                            className={`xray-caption ${
                                index === activeLayer
                                    ? "xray-caption-active"
                                    : ""
                            }`}
                        >
                            <h3>{label}</h3>
                            <p>{skills.join(", ")}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Expertise;
