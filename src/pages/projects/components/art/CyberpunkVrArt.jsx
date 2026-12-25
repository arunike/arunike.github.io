import { useId } from "react";
import {
    ArtFrame,
    at,
} from "../../../../components/sections/featuredProjects/components/art/artParts";

const HEADSET =
    "M136 96H664Q724 96 724 156V344Q724 404 664 404H506Q482 404 468 386L452 368Q400 334 348 368L332 386Q318 404 294 404H136Q76 404 76 344V156Q76 96 136 96Z";
const HORIZON = 246;
const BUILDINGS = [
    { x: 76, width: 62, height: 104 },
    { x: 144, width: 50, height: 140 },
    { x: 200, width: 66, height: 86 },
    { x: 272, width: 44, height: 118 },
    { x: 484, width: 48, height: 124 },
    { x: 538, width: 66, height: 92 },
    { x: 610, width: 48, height: 138 },
    { x: 664, width: 62, height: 100 },
];
const WINDOW = { width: 9, height: 12, gapX: 18, gapY: 24, margin: 11 };
const LANE_EDGES = [-1, 1];
const MARK_COUNT = 4;
const MARK_LOOP_SECONDS = 1.6;

const getWindows = ({ x, width, height }) => {
    const windows = [];
    for (
        let left = WINDOW.margin;
        left + WINDOW.width < width;
        left += WINDOW.gapX
    ) {
        for (
            let top = WINDOW.margin;
            top + WINDOW.height < height;
            top += WINDOW.gapY
        ) {
            // Some rooms are dark, in a fixed pattern.
            if ((x + left * 3 + top) % 5 > 1) {
                windows.push({ x: x + left, y: HORIZON - height + top });
            }
        }
    }
    return windows;
};

const Building = ({ building }) => (
    <g>
        <rect
            className="city-building"
            x={building.x}
            y={HORIZON - building.height}
            width={building.width}
            height={building.height}
        />
        {getWindows(building).map(({ x, y }) => (
            <rect
                key={`${x}-${y}`}
                className="art-accent"
                x={x}
                y={y}
                width={WINDOW.width}
                height={WINDOW.height}
            />
        ))}
    </g>
);

const Car = () => (
    <g className="city-car">
        <path
            className="art-paper"
            d="M352 296 366 268Q369 262 376 262H424Q431 262 434 268L448 296Z"
        />
        <path className="art-ink" d="M364 292 374 272H426L436 292Z" />
        <rect
            className="art-paper"
            x="338"
            y="292"
            width="124"
            height="38"
            rx="9"
        />
        <rect
            className="art-accent"
            x="346"
            y="301"
            width="30"
            height="10"
            rx="3"
        />
        <rect
            className="art-accent"
            x="424"
            y="301"
            width="30"
            height="10"
            rx="3"
        />
        <rect
            className="city-tire"
            x="346"
            y="328"
            width="22"
            height="13"
            rx="4"
        />
        <rect
            className="city-tire"
            x="432"
            y="328"
            width="22"
            height="13"
            rx="4"
        />
    </g>
);

// The race through a neon city, seen through a VR headset.
export const CyberpunkVrArt = () => {
    const clipId = useId();

    return (
        <ArtFrame>
            <clipPath id={clipId}>
                <path d={HEADSET} />
            </clipPath>
            <path
                className="art-contrast"
                d="M0 204H90V296H0ZM710 204H800V296H710Z"
            />
            <g clipPath={`url(#${clipId})`}>
                <rect
                    className="art-ink"
                    x="60"
                    y="80"
                    width="680"
                    height="340"
                />
                <circle
                    className="art-accent"
                    cx="400"
                    cy={HORIZON - 34}
                    r="72"
                />
                {BUILDINGS.map((building) => (
                    <Building key={building.x} building={building} />
                ))}
                <rect
                    className="city-ground"
                    x="60"
                    y={HORIZON}
                    width="680"
                    height="180"
                />
                <path
                    className="art-ink"
                    d={`M392 ${HORIZON}H408L690 410H110Z`}
                />
                <path
                    className="city-edge"
                    d={`M60 ${HORIZON}H740M392 ${HORIZON}L110 410M408 ${HORIZON}L690 410`}
                />
                {LANE_EDGES.map((side) =>
                    Array.from({ length: MARK_COUNT }, (_, mark) => (
                        <path
                            key={`${side}-${mark}`}
                            className="city-mark"
                            style={{
                                ...at((-mark * MARK_LOOP_SECONDS) / MARK_COUNT),
                                "--depth": (mark + 1) / MARK_COUNT,
                            }}
                            d={`M${400 + side * 82} 356L${400 + side * 94} 356L${400 + side * 132} 402L${400 + side * 114} 402Z`}
                        />
                    ))
                )}
                <Car />
            </g>
            <path className="headset-rim" d={HEADSET} />
            <path className="headset-shell" d={HEADSET} />
        </ArtFrame>
    );
};
