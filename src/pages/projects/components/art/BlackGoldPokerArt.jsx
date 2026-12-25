import {
    ArtFrame,
    RESULT_SECONDS,
    at,
} from "../../../../components/sections/featuredProjects/components/art/artParts";

const FAN = { x: 545, y: 560, radius: 270, step: 10.5 };
const CARD = { width: 100, height: 148 };
const CARDS = [-3, -2, -1, 0, 1, 2, 3];
const DRAWN_CARD = 0;
const FINGERTIP = { x: 140, y: 150 };
const WRIST = [175, 372];
const FINGERS = [
    [
        [134, 338],
        [108, 312],
        [104, 282],
    ],
    [
        [146, 272],
        [142, 230],
        [141, 190],
        [FINGERTIP.x, FINGERTIP.y],
    ],
    [
        [174, 264],
        [178, 232],
        [180, 268],
    ],
    [
        [200, 268],
        [204, 240],
        [204, 274],
    ],
    [
        [222, 280],
        [226, 258],
        [224, 286],
    ],
];

const toPath = (points) =>
    `M${points.map((point) => point.join(" ")).join("L")}`;

const PlayingCard = ({ isDrawn }) => (
    <g transform={`translate(${FAN.x} ${FAN.y - FAN.radius})`}>
        <rect
            className={isDrawn ? "art-accent" : "poker-card"}
            x={-CARD.width / 2}
            y={-CARD.height / 2}
            width={CARD.width}
            height={CARD.height}
            rx="10"
        />
        {isDrawn && (
            <text
                className="art-text art-text-ink art-text-large"
                x="-38"
                y="-38"
            >
                A
            </text>
        )}
        <path
            className={isDrawn ? "art-ink" : "art-accent"}
            transform={isDrawn ? undefined : "translate(0 -34) scale(0.6)"}
            d="M0-30C10-12 30-4 30 12C30 28 10 30 4 18Q5 30 12 36H-12Q-5 30-4 18C-10 30-30 28-30 12C-30-4-10-12 0-30Z"
        />
    </g>
);

// A webcam reads a pointing finger, which draws a card from the fan.
export const BlackGoldPokerArt = () => (
    <ArtFrame>
        <rect
            className="poker-camera"
            x="48"
            y="90"
            width="250"
            height="320"
            rx="16"
        />
        <g className="poker-hand">
            <rect
                className="art-paper"
                x="126"
                y="252"
                width="116"
                height="106"
                rx="34"
            />
            <path className="poker-finger" d="M156 340h34v55h-34z" />
            {FINGERS.map((points) => (
                <path
                    key={points[0]}
                    className="poker-finger"
                    d={toPath(points)}
                />
            ))}
            {FINGERS.map((points) => (
                <g key={points[0]}>
                    <path
                        className="poker-bone"
                        d={toPath([WRIST, ...points])}
                    />
                    {points.map(([x, y]) => (
                        <circle
                            key={y}
                            className="poker-joint"
                            cx={x}
                            cy={y}
                            r="5.5"
                        />
                    ))}
                </g>
            ))}
            <circle
                className="poker-joint"
                cx={WRIST[0]}
                cy={WRIST[1]}
                r="5.5"
            />
            <circle
                className="art-ring art-ripple"
                style={at(RESULT_SECONDS)}
                cx={FINGERTIP.x}
                cy={FINGERTIP.y}
                r="26"
            />
        </g>
        {CARDS.map((card) => (
            <g
                key={card}
                transform={`rotate(${card * FAN.step} ${FAN.x} ${FAN.y})`}
            >
                {card === DRAWN_CARD ? (
                    <g className="poker-drawn">
                        <PlayingCard isDrawn />
                    </g>
                ) : (
                    <PlayingCard />
                )}
            </g>
        ))}
        <text className="art-text" x={FAN.x} y="456" textAnchor="middle">
            Point to draw
        </text>
    </ArtFrame>
);
