import { useLayoutEffect, useState } from "react";

const NODE_GAP = 12;
const RULE_WIDTH = 1;
const WIRE_STAGGER_MS = 45;

const findById = (board, attribute, id) =>
    board.querySelector(`[${attribute}="${CSS.escape(id)}"]`);

// Runs along the rule under the skill's row, so it never crosses a word, then
// curves over to the job or project.
const getWire = (board, wall, { skill, place }) => {
    const origin = board.getBoundingClientRect();
    const word = findById(board, "data-skill", skill);
    const row = word.closest(".skill-category").getBoundingClientRect();
    const node = findById(board, "data-place", place).getBoundingClientRect();
    const startX = word.getBoundingClientRect().left - origin.left;
    const startY = row.bottom - origin.top - RULE_WIDTH / 2;
    const edgeX = wall.getBoundingClientRect().right - origin.left;
    const endX = node.left - origin.left - NODE_GAP;
    const endY = node.top + node.height / 2 - origin.top;
    const middleX = (edgeX + endX) / 2;
    return {
        path: `M${startX} ${startY}H${edgeX}C${middleX} ${startY} ${middleX} ${endY} ${endX} ${endY}`,
        end: { x: endX, y: endY },
    };
};

const ProofWires = ({ boardRef, wallRef, links, selectionKey }) => {
    const [wires, setWires] = useState([]);

    useLayoutEffect(() => {
        const board = boardRef.current;
        const measure = () =>
            setWires(
                links.map((link) => ({
                    ...link,
                    ...getWire(board, wallRef.current, link),
                }))
            );
        measure();

        const resize = new ResizeObserver(measure);
        resize.observe(board);
        resize.observe(wallRef.current);
        return () => resize.disconnect();
    }, [boardRef, wallRef, links]);

    return (
        <svg className="proof-wires" fill="none" aria-hidden="true">
            {wires.map(({ skill, place, path, end }, index) => (
                // The key redraws the wires each time the selection changes.
                <g
                    key={`${selectionKey}-${skill}-${place}`}
                    className="proof-wire"
                    style={{ "--delay": `${index * WIRE_STAGGER_MS}ms` }}
                >
                    <path d={path} pathLength="1" />
                    <circle cx={end.x} cy={end.y} r="4" />
                </g>
            ))}
        </svg>
    );
};

export default ProofWires;
