import {
    ArtFrame,
    at,
} from "../../../../components/sections/featuredProjects/components/art/artParts";

const KEYS = { x: 80, y: 278, width: 64, height: 172, count: 10 };
const BLACK_KEY = { width: 38, height: 104 };
const KEYS_WITH_SHARP = [0, 1, 3, 4, 5, 7, 8];
const STAFF = { left: 48, right: 752, bottom: 186, gap: 22, lines: 5 };
const WIND = { height: 16, length: 105, sample: 16 };
// The white key of each note, so the staff and the keyboard agree.
const MELODY = [2, 4, 5, 7, 6, 8];
const NOTE = { x: 118, gap: 112, stem: 58 };
const FIRST_NOTE_SECONDS = 0.4;
const NOTE_SECONDS = 0.62;

const getWind = (x) => WIND.height * Math.sin((x - STAFF.left) / WIND.length);

const getStaffLine = (line) => {
    const points = [];
    for (let x = STAFF.left; x <= STAFF.right; x += WIND.sample) {
        points.push(
            `${x} ${(STAFF.bottom - line * STAFF.gap + getWind(x)).toFixed(1)}`
        );
    }
    return `M${points.join("L")}`;
};

const STAFF_LINES = Array.from({ length: STAFF.lines }, (_, line) =>
    getStaffLine(line)
);

const Note = ({ pitch, index }) => {
    const x = NOTE.x + index * NOTE.gap;
    // Each white key is half a gap higher, and key 2 is the bottom line.
    const y = STAFF.bottom - ((pitch - 2) * STAFF.gap) / 2 + getWind(x);

    return (
        <g
            className="art-tick"
            style={at(FIRST_NOTE_SECONDS + index * NOTE_SECONDS)}
        >
            <ellipse
                className="art-accent"
                cx={x}
                cy={y}
                rx="16"
                ry="12"
                transform={`rotate(-20 ${x} ${y})`}
            />
            <path
                className="piano-stem"
                d={`M${x + 14} ${y - 4}v${-NOTE.stem}q4 16 18 24`}
            />
        </g>
    );
};

const WhiteKey = ({ index, ...props }) => (
    <rect
        x={KEYS.x + index * KEYS.width}
        y={KEYS.y}
        width={KEYS.width}
        height={KEYS.height}
        rx="6"
        {...props}
    />
);

// The piano plays, and its notes drift by on a staff bent by the wind.
export const SongOfTheWindArt = () => (
    <ArtFrame>
        {STAFF_LINES.map((line) => (
            <path key={line} className="art-line" d={line} />
        ))}
        {MELODY.map((pitch, index) => (
            <Note key={pitch} pitch={pitch} index={index} />
        ))}
        {Array.from({ length: KEYS.count }, (_, index) => (
            <WhiteKey key={index} index={index} className="piano-key" />
        ))}
        {MELODY.map((pitch, index) => (
            <WhiteKey
                key={pitch}
                index={pitch}
                className="art-accent piano-press"
                style={at(FIRST_NOTE_SECONDS + index * NOTE_SECONDS)}
            />
        ))}
        {KEYS_WITH_SHARP.map((index) => (
            <rect
                key={index}
                className="art-ink"
                x={KEYS.x + (index + 1) * KEYS.width - BLACK_KEY.width / 2}
                y={KEYS.y}
                width={BLACK_KEY.width}
                height={BLACK_KEY.height}
                rx="5"
            />
        ))}
    </ArtFrame>
);
