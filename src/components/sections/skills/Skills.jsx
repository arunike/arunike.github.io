import { useEffect, useMemo, useRef, useState } from "react";
import ProofWires from "./components/ProofWires";
import {
    PLACES,
    PROVEN_CATEGORIES,
    UNPROVEN_SKILLS,
    describeSelection,
} from "./skillProof";

const REVEAL_THRESHOLD = 0.2;
const FIRST_SELECTION = { type: "skill", id: "React" };
const PLACE_GROUPS = [
    { title: "At work", kind: "job" },
    { title: "In projects", kind: "project" },
];

const Skills = () => {
    const boardRef = useRef(null);
    const wallRef = useRef(null);
    const [isShown, setIsShown] = useState(false);
    // Kept after the pointer leaves, so the last answer stays on screen.
    const [selection, setSelection] = useState(FIRST_SELECTION);
    const { links, logo, summary, names } = useMemo(
        () => describeSelection(selection),
        [selection]
    );

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setIsShown(true);
                observer.disconnect();
            },
            { threshold: REVEAL_THRESHOLD }
        );
        observer.observe(boardRef.current);
        return () => observer.disconnect();
    }, []);

    const getItemProps = (type, id) => {
        const select = () =>
            setSelection((current) =>
                current.type === type && current.id === id
                    ? current
                    : { type, id }
            );
        const isPicked = selection.type === type && selection.id === id;
        const isLinked = links.some((link) => link[type] === id);
        return {
            type: "button",
            "aria-pressed": isPicked,
            "data-lit": isPicked || isLinked || undefined,
            onPointerEnter: select,
            onFocus: select,
            onClick: select,
        };
    };

    return (
        <section id="skills" className="skills-section">
            <div
                className={`skills-board ${isShown ? "is-shown" : ""}`}
                data-picked={selection.type}
                ref={boardRef}
            >
                <div className="skills-header">
                    <h2 className="section-title skills-heading">Skillset</h2>
                    <p className="section-subtitle">
                        Strongest first in every row. Pick one to see where I
                        used it.
                    </p>
                </div>

                <div className="proof-readout" aria-live="polite">
                    {/* The key restarts the entrance on every new pick. */}
                    <div className="proof-readout-content" key={selection.id}>
                        {logo && (
                            <span className="proof-logo">
                                <img src={logo} alt="" decoding="async" />
                            </span>
                        )}
                        <div>
                            <p className="proof-name">{selection.id}</p>
                            <p className="proof-summary">{summary}</p>
                            <p className="proof-names">{names.join(", ")}</p>
                        </div>
                    </div>
                </div>

                <div className="skills-wall" ref={wallRef}>
                    {PROVEN_CATEGORIES.map(({ title, skills }) => (
                        <div key={title} className="skill-category">
                            <h3 className="skills-label">{title}</h3>
                            <ul className="skill-words">
                                {skills.map(({ name }, rank) => (
                                    <li
                                        key={name}
                                        data-skill={name}
                                        style={{ "--rank": rank }}
                                    >
                                        <button
                                            className="skill-word"
                                            {...getItemProps("skill", name)}
                                        >
                                            {name}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="proof-places">
                    {PLACE_GROUPS.map(({ title, kind }) => (
                        <div key={kind}>
                            <h3 className="skills-label">{title}</h3>
                            <ul>
                                {PLACES.filter(
                                    (place) => place.kind === kind
                                ).map(({ id }) => (
                                    <li key={id} data-place={id}>
                                        <button
                                            className="proof-place"
                                            {...getItemProps("place", id)}
                                        >
                                            {id}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="skills-also">
                    <h3 className="skills-label">Also worked with</h3>
                    <p>{UNPROVEN_SKILLS.join(", ")}</p>
                </div>

                {isShown && (
                    <ProofWires
                        boardRef={boardRef}
                        wallRef={wallRef}
                        links={links}
                        selectionKey={selection.id}
                    />
                )}
            </div>
        </section>
    );
};

export default Skills;
