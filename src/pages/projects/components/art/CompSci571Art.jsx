import {
    ArtFrame,
    RESULT_SECONDS,
    at,
} from "../../../../components/sections/featuredProjects/components/art/artParts";

const BROWSER = { x: 40, y: 110, width: 330, height: 270 };
const PHONE = { x: 412, y: 70, width: 160, height: 310 };
const VOICE = { x: 612, width: 150, center: 687 };
const LABEL_Y = 432;
const ARTICLES = [0, 1];
const PASTRIES = ["Muffin", "Donut", "Pie"];

const Label = ({ x, children }) => (
    <text className="art-text" x={x} y={LABEL_Y} textAnchor="middle">
        {children}
    </text>
);

const Browser = () => (
    <g transform={`translate(${BROWSER.x} ${BROWSER.y})`}>
        <rect
            className="art-card"
            width={BROWSER.width}
            height={BROWSER.height}
            rx="14"
        />
        {[24, 42, 60].map((x) => (
            <circle key={x} className="art-ink" cx={x} cy="24" r="5" />
        ))}
        <text className="art-text art-text-ink art-text-large" x="22" y="78">
            Badger News
        </text>
        {ARTICLES.map((article) => (
            <g key={article} transform={`translate(${22 + article * 148} 98)`}>
                <g className="art-tick" style={at(0.4 + article * 0.4)}>
                    <rect
                        className="art-accent"
                        width="138"
                        height="92"
                        rx="8"
                    />
                    <path
                        className="art-ink"
                        d="M14 92 52 44 76 70 94 52 126 92Z"
                    />
                    <rect
                        className="ui-line"
                        y="106"
                        width="126"
                        height="9"
                        rx="4.5"
                    />
                    <rect
                        className="ui-line"
                        y="124"
                        width="84"
                        height="9"
                        rx="4.5"
                    />
                </g>
            </g>
        ))}
    </g>
);

const Phone = () => (
    <g transform={`translate(${PHONE.x} ${PHONE.y})`}>
        <rect
            className="art-card"
            width={PHONE.width}
            height={PHONE.height}
            rx="24"
        />
        <rect
            className="art-ink"
            x="58"
            y="13"
            width="44"
            height="9"
            rx="4.5"
        />
        <text className="art-text art-text-ink art-text-large" x="20" y="68">
            Bakery
        </text>
        {PASTRIES.map((pastry, index) => (
            <g key={pastry} transform={`translate(20 ${106 + index * 66})`}>
                <text className="art-text art-text-ink" y="22">
                    {pastry}
                </text>
                <g className="art-pop" style={at(1.4 + index * 0.35)}>
                    <circle className="art-accent" cx="104" cy="14" r="17" />
                    <path className="ui-plus" d="M96 14h16M104 6v16" />
                </g>
            </g>
        ))}
    </g>
);

const Voice = () => (
    <g>
        <g className="art-tick" style={at(2.5)}>
            <rect
                className="art-contrast"
                x={VOICE.x}
                y="82"
                width={VOICE.width}
                height="58"
                rx="18"
            />
            <text
                className="art-text ui-text-on-contrast"
                x={VOICE.center}
                y="119"
                textAnchor="middle"
            >
                Any news?
            </text>
        </g>
        <g className="art-result">
            <rect
                className="art-accent"
                x={VOICE.x}
                y="156"
                width={VOICE.width}
                height="58"
                rx="18"
            />
            <text
                className="art-text art-text-ink"
                x={VOICE.center}
                y="193"
                textAnchor="middle"
            >
                2 new posts
            </text>
        </g>
        {[2.3, 2.6, RESULT_SECONDS].map((start) => (
            <circle
                key={start}
                className="art-ring art-ripple"
                style={at(start)}
                cx={VOICE.center}
                cy="318"
                r="46"
            />
        ))}
        <circle className="art-contrast" cx={VOICE.center} cy="318" r="46" />
        <rect
            className="art-accent"
            x={VOICE.center - 10}
            y="290"
            width="20"
            height="36"
            rx="10"
        />
        <path
            className="ui-mic"
            d={`M${VOICE.center - 19} 314a19 19 0 0 0 38 0M${VOICE.center} 333v11`}
        />
    </g>
);

// The three kinds of interface the course covers, named after its demos.
export const CompSci571Art = () => (
    <ArtFrame>
        <Browser />
        <Phone />
        <Voice />
        <Label x={BROWSER.x + BROWSER.width / 2}>Web</Label>
        <Label x={PHONE.x + PHONE.width / 2}>Mobile</Label>
        <Label x={VOICE.center}>Voice</Label>
    </ArtFrame>
);
