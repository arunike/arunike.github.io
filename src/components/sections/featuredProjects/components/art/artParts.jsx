const VIEW_WIDTH = 800;
const VIEW_HEIGHT = 500;

// Every drawing loops on --cycle in featured-projects-art-motion.css, and each
// story lands its result at the same moment of that loop.
export const TRAVEL_SECONDS = 1.5;
export const RESULT_SECONDS = 3.3;

export const at = (seconds) => ({ "--at": `${seconds.toFixed(2)}s` });

export const ArtFrame = ({ children }) => (
    <svg
        className="project-art"
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
    >
        {children}
    </svg>
);

const CheckMark = ({ x, y }) => (
    <path className="art-check-mark" d={`M${x - 9} ${y}l6 7 12-14`} />
);

// Arrives with the result of the story. The accent version is for light
// surfaces.
export const CheckBadge = ({ x, y, isAccent }) => (
    <g className={`art-result ${isAccent ? "art-badge-accent" : ""}`}>
        <circle className="art-paper" cx={x} cy={y} r="21" />
        <CheckMark x={x} y={y} />
    </g>
);

export const TickBadge = ({ x, y, start }) => (
    <g className="art-tick" style={at(start)}>
        <circle className="art-paper" cx={x} cy={y} r="17" />
        <CheckMark x={x} y={y} />
    </g>
);
