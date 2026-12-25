import {
    ArtFrame,
    CheckBadge,
} from "../../../../components/sections/featuredProjects/components/art/artParts";

const CODE = {
    x: 48,
    y: 110,
    width: 340,
    height: 280,
    lineTop: 200,
    lineGap: 58,
};
const CODE_LINES = [
    { text: "for j in range(n):", indent: 0 },
    { text: "if a[j] > a[j+1]:", indent: 22 },
    { text: "swap(a, j)", indent: 44 },
];
const BARS = { x: 432, width: 52, gap: 14, baseline: 390, unit: 30 };
const VALUES = [2, 4, 6, 8, 9];
// These two trade places, one bar and one gap apart.
const SWAP_CLASSES = { 6: "sort-bar-left", 8: "sort-bar-right" };

const Bar = ({ value, index }) => {
    const x = BARS.x + index * (BARS.width + BARS.gap);
    const height = value * BARS.unit;
    const swapClass = SWAP_CLASSES[value];

    return (
        <g className={swapClass}>
            <rect
                className={swapClass ? "art-accent" : "art-contrast"}
                x={x}
                y={BARS.baseline - height}
                width={BARS.width}
                height={height}
                rx="8"
            />
            <text
                className="art-text"
                x={x + BARS.width / 2}
                y={BARS.baseline + 34}
                textAnchor="middle"
            >
                {value}
            </text>
        </g>
    );
};

// Code runs line by line, and the array beside it changes with it.
export const AcmAlgorithmsArt = () => (
    <ArtFrame>
        <rect
            className="art-card"
            x={CODE.x}
            y={CODE.y}
            width={CODE.width}
            height={CODE.height}
            rx="16"
        />
        <rect
            className="art-accent code-cursor"
            x={CODE.x + 14}
            y={CODE.lineTop + 2 * CODE.lineGap - 31}
            width={CODE.width - 28}
            height="46"
            rx="8"
        />
        {CODE_LINES.map(({ text, indent }, line) => (
            <text
                key={text}
                className="art-code"
                x={CODE.x + 28 + indent}
                y={CODE.lineTop + line * CODE.lineGap}
            >
                {text}
            </text>
        ))}
        {VALUES.map((value, index) => (
            <Bar key={value} value={value} index={index} />
        ))}
        <CheckBadge x={BARS.x + 26} y="140" />
    </ArtFrame>
);
