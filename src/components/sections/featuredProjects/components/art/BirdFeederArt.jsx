import { ArtFrame, at } from "./artParts";

const TRAY_Y = 402;
const SEEDS = [492, 506, 520, 534, 499, 513, 527];
const SEEDS_IN_BOTTOM_ROW = 4;
const LABEL_SECONDS = 0.6;

// A bird on a feeder, marked and named the way an object detector reports it.
export const BirdFeederArt = () => (
    <ArtFrame>
        <path className="art-contrast" d={`M388 ${TRAY_Y + 22}h24V500h-24Z`} />
        <rect
            className="art-contrast"
            x="230"
            y={TRAY_Y}
            width="340"
            height="22"
            rx="6"
        />
        {SEEDS.map((x, index) => (
            <circle
                key={x}
                className="art-accent"
                cx={x}
                cy={TRAY_Y - (index < SEEDS_IN_BOTTOM_ROW ? 6 : 17)}
                r="6"
            />
        ))}
        <g className="bird-hop">
            <path className="art-contrast-line" d="M378 340V402M424 340V402" />
            <path
                className="art-contrast bird-tail"
                d="M300 222 196 158V222Z"
            />
            <path className="art-accent" d="M270 222A130 130 0 0 0 530 222Z" />
            <g className="bird-head">
                <circle className="art-accent" cx="476" cy="188" r="58" />
                <path className="art-contrast" d="M530 166 596 190 530 212Z" />
                <circle className="art-ink bird-eye" cx="490" cy="176" r="9" />
            </g>
            <path
                className="art-contrast bird-wing"
                d="M300 222A100 100 0 0 0 400 322V222Z"
            />
        </g>
        <path
            className="art-bracket art-focus"
            d="M150 140V96H194M606 96H650V140M650 388V432H606M194 432H150V388"
        />
        <g className="art-tick" style={at(LABEL_SECONDS)}>
            <rect
                className="art-accent"
                x="148"
                y="40"
                width="156"
                height="44"
                rx="6"
            />
            <text className="art-text art-text-ink" x="164" y="70">
                Blue jay 98%
            </text>
        </g>
    </ArtFrame>
);
