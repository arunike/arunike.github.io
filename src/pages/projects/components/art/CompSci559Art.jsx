import { ArtFrame } from "../../../../components/sections/featuredProjects/components/art/artParts";

const PLATFORM_Y = 356;
const RAIL_Y = 436;
const DOOR_X = 368;
const STATION_WINDOWS = [262, 474];
const TREES = [92, 172];
const CARRIAGES = [-30, 158];
const CARRIAGE_WINDOWS = [18, 66, 114];
const SIGNAL = { x: 716, lights: [178, 210, 242] };

const Wheel = ({ x }) => (
    <g>
        <circle className="art-ink" cx={x} cy={RAIL_Y - 20} r="20" />
        <circle className="art-paper" cx={x} cy={RAIL_Y - 20} r="7" />
    </g>
);

const Tree = ({ x }) => (
    <g>
        <rect
            className="art-contrast"
            x={x - 5}
            y="300"
            width="10"
            height="56"
        />
        <circle className="art-accent" cx={x} cy="284" r="34" />
    </g>
);

const Station = () => (
    <g>
        <rect className="art-card" x="226" y="196" width="348" height="160" />
        <path className="art-accent" d="M190 200 244 138H556L610 200Z" />
        <rect
            className="art-contrast"
            x="292"
            y="92"
            width="216"
            height="46"
            rx="8"
        />
        <text
            className="art-text ui-text-on-contrast"
            x="400"
            y="124"
            textAnchor="middle"
        >
            Railway Station
        </text>
        {STATION_WINDOWS.map((x) => (
            <g key={x}>
                <rect
                    className="art-ink"
                    x={x}
                    y="228"
                    width="64"
                    height="64"
                    rx="6"
                />
                <path
                    className="station-frame"
                    d={`M${x + 32} 228v64M${x} 260h64`}
                />
            </g>
        ))}
        <path
            className="art-ink"
            d={`M${DOOR_X} 356V250a32 32 0 0 1 64 0V356Z`}
        />
    </g>
);

const Train = () => (
    <g className="station-train">
        {CARRIAGES.map((x) => (
            <g key={x}>
                <rect
                    className="art-ink"
                    x={x + 168}
                    y="402"
                    width="22"
                    height="7"
                />
                <rect
                    className="station-body"
                    x={x}
                    y="326"
                    width="172"
                    height="88"
                    rx="10"
                />
                {CARRIAGE_WINDOWS.map((left) => (
                    <rect
                        key={left}
                        className="art-ink"
                        x={x + left}
                        y="342"
                        width="38"
                        height="32"
                        rx="5"
                    />
                ))}
                <Wheel x={x + 38} />
                <Wheel x={x + 134} />
            </g>
        ))}
        <rect className="station-body" x="484" y="304" width="24" height="44" />
        <rect
            className="station-body"
            x="410"
            y="342"
            width="122"
            height="72"
            rx="14"
        />
        <rect
            className="station-body"
            x="346"
            y="298"
            width="84"
            height="116"
            rx="8"
        />
        <rect
            className="art-ink"
            x="336"
            y="290"
            width="104"
            height="14"
            rx="7"
        />
        <rect
            className="art-ink"
            x="364"
            y="320"
            width="46"
            height="36"
            rx="5"
        />
        <rect
            className="art-ink"
            x="476"
            y="296"
            width="40"
            height="13"
            rx="6"
        />
        <path className="station-body" d="M528 390 574 422H520Z" />
        <circle className="art-paper station-lamp" cx="532" cy="366" r="9" />
        <Wheel x={382} />
        <Wheel x={450} />
        <Wheel x={504} />
    </g>
);

// The train scene from the course: it pulls in, waits at the signal, and leaves.
export const CompSci559Art = () => {
    const [stopY, waitY, goY] = SIGNAL.lights;

    return (
        <ArtFrame>
            <circle className="art-accent" cx="98" cy="96" r="38" />
            <path
                className="art-panel"
                d="M612 104a22 22 0 0 1 6-43 34 34 0 0 1 62-6 26 26 0 0 1 24 49Z"
            />
            {TREES.map((x) => (
                <Tree key={x} x={x} />
            ))}
            <Station />
            <rect
                className="art-contrast"
                x="0"
                y={PLATFORM_Y}
                width="800"
                height="10"
            />
            <rect
                className="art-contrast"
                x={SIGNAL.x - 4}
                y="260"
                width="8"
                height="96"
            />
            <rect
                className="station-signal"
                x={SIGNAL.x - 22}
                y="156"
                width="44"
                height="108"
                rx="14"
            />
            {SIGNAL.lights.map((y) => (
                <circle
                    key={y}
                    className="station-light"
                    cx={SIGNAL.x}
                    cy={y}
                    r="11"
                />
            ))}
            <circle
                className="art-accent station-stop"
                cx={SIGNAL.x}
                cy={stopY}
                r="11"
            />
            <circle
                className="art-accent station-wait"
                cx={SIGNAL.x}
                cy={waitY}
                r="11"
            />
            <circle
                className="art-accent station-go"
                cx={SIGNAL.x}
                cy={goY}
                r="11"
            />
            <rect
                className="art-contrast"
                x="0"
                y={RAIL_Y}
                width="800"
                height="6"
            />
            <path className="station-sleepers" d={`M0 ${RAIL_Y + 13}H800`} />
            <Train />
        </ArtFrame>
    );
};
