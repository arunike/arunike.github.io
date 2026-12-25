import { ArtFrame, CheckBadge, at } from "./artParts";

const PAGE = { x: 474, y: 46, width: 262, height: 408 };
const EDITOR = { x: 48, y: 46, width: 344, height: 408 };
const FIELD_X = EDITOR.x + 24;

// Each field fills in while the matching part of the page is written.
const FIELDS = [
    { label: "Name", y: 72, start: 0.2, value: 130 },
    { label: "Experience", y: 166, start: 1, value: 220 },
    { label: "Skills", y: 260, start: 2, value: 170 },
];
const PAGE_SECTIONS = [
    { title: "Experience", y: 176, start: 1, lines: [206, 176, 194, 128] },
    { title: "Skills", y: 316, start: 2, lines: [186, 206, 144] },
];
const LINE_GAP = 20;
const LINE_STAGGER_SECONDS = 0.15;

const WrittenBar = ({ x, y, width, height = 8, start, className }) => (
    <rect
        className={`art-write ${className}`}
        style={at(start)}
        x={x}
        y={y}
        width={width}
        height={height}
        rx={height / 2}
    />
);

const Editor = () => (
    <>
        <rect className="art-panel" {...EDITOR} rx="12" />
        {FIELDS.map(({ label, y, start, value }) => (
            <g key={label}>
                <text className="art-text art-text-soft" x={FIELD_X} y={y + 18}>
                    {label}
                </text>
                <rect
                    className="resume-field"
                    x={FIELD_X}
                    y={y + 30}
                    width={EDITOR.width - 48}
                    height="44"
                    rx="8"
                />
                <WrittenBar
                    className="art-contrast"
                    x={FIELD_X + 16}
                    y={y + 47}
                    width={value}
                    height={10}
                    start={start}
                />
            </g>
        ))}
        <g className="art-press">
            <rect
                className="art-accent"
                x={FIELD_X}
                y="376"
                width={EDITOR.width - 48}
                height="52"
                rx="26"
            />
            <text
                className="art-text art-text-ink"
                x={EDITOR.x + EDITOR.width / 2}
                y="410"
                textAnchor="middle"
            >
                Export PDF
            </text>
        </g>
    </>
);

const Page = () => (
    <>
        <rect className="art-card" {...PAGE} rx="8" />
        <circle className="art-accent" cx={PAGE.x + 56} cy="102" r="30" />
        <g className="art-ink">
            <circle cx={PAGE.x + 56} cy="94" r="10" />
            <path d={`M${PAGE.x + 37} 121a19 15 0 0 1 38 0Z`} />
        </g>
        <WrittenBar
            className="art-ink"
            x={PAGE.x + 104}
            y={84}
            width={126}
            height={16}
            start={0.2}
        />
        <WrittenBar
            className="resume-line"
            x={PAGE.x + 104}
            y={110}
            width={88}
            start={0.4}
        />
        {PAGE_SECTIONS.map(({ title, y, start, lines }) => (
            <g key={title}>
                <text className="art-text art-text-ink" x={PAGE.x + 28} y={y}>
                    {title}
                </text>
                {lines.map((width, line) => (
                    <WrittenBar
                        key={width}
                        className="resume-line"
                        x={PAGE.x + 28}
                        y={y + 18 + line * LINE_GAP}
                        width={width}
                        start={start + line * LINE_STAGGER_SECONDS}
                    />
                ))}
            </g>
        ))}
    </>
);

// A resume builder: fields on the left, the page they produce on the right.
export const ResumeStackArt = () => (
    <ArtFrame>
        <Editor />
        <rect className="resume-sheet resume-sheet-back" {...PAGE} rx="8" />
        <rect className="resume-sheet resume-sheet-middle" {...PAGE} rx="8" />
        <Page />
        <CheckBadge
            isAccent
            x={PAGE.x + PAGE.width - 6}
            y={PAGE.y + PAGE.height - 12}
        />
    </ArtFrame>
);
