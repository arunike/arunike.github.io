// Every path enters at the top of the spine and leaves at the bottom of it, so
// stacked scenes read as one unbroken line. They run 2 units past both edges to
// cover the hairline between them.
const SCENE_WIDTH = 800;
const SCENE_HEIGHT = 640;

const DrawnLine = ({ d }) => (
    <>
        <path className="career-track" d={d} />
        <path className="career-line" d={d} pathLength="1" />
    </>
);

// Appears once the line has drawn past `at`, a share of the whole scene.
const Detail = ({ at, className = "", children }) => (
    <g className={`career-detail ${className}`} data-at={at}>
        {children}
    </g>
);

const Tick = ({ x, y }) => (
    <path className="career-tick" d={`M${x} ${y}l9 10 18-22`} />
);

const LOAN_FIELDS = [
    { label: "Income", y: 226, width: 118 },
    { label: "Amount", y: 306, width: 92 },
    { label: "Term", y: 386, width: 64 },
    { label: "Credit", y: 466, width: 104 },
];

const LoanDocumentScene = () => (
    <>
        <DrawnLine d="M40 -2V260Q40 300 80 300H320V94Q320 70 344 70H590L680 160V546Q680 570 656 570H344Q320 570 320 546V340H80Q40 340 40 380V642" />
        <Detail at={0.42}>
            <path className="career-ink-line" d="M590 70V160H680" />
            <text className="career-label career-label-title" x="362" y="150">
                Loan application
            </text>
        </Detail>
        {LOAN_FIELDS.map(({ label, y, width }, index) => (
            <Detail key={label} at={0.5 + index * 0.09}>
                <text className="career-label" x="362" y={y + 8}>
                    {label}
                </text>
                <rect
                    className="career-bar"
                    x="470"
                    y={y - 6}
                    width={width}
                    height="12"
                    rx="6"
                />
                <Tick x={618} y={y} />
            </Detail>
        ))}
        <Detail at={0.86}>
            <path className="career-scan" d="M306 190H694" />
        </Detail>
    </>
);

const PRICES = [
    { x: 130, y: 460 },
    { x: 200, y: 396 },
    { x: 260, y: 436 },
    { x: 340, y: 306 },
    { x: 400, y: 356 },
    { x: 480, y: 226 },
    { x: 550, y: 286 },
    { x: 630, y: 166 },
    { x: 690, y: 206 },
    { x: 750, y: 100 },
];
const CHART_FLOOR = 540;
const PRICE_LINE = PRICES.map(({ x, y }) => `L${x} ${y}`).join("");
const LATEST_PRICE = PRICES[PRICES.length - 1];
const CANDLES = PRICES.slice(1).map((price, index) => {
    const previous = PRICES[index];
    return {
        x: (previous.x + price.x) / 2,
        top: Math.min(previous.y, price.y),
        height: Math.abs(previous.y - price.y),
        isRising: price.y < previous.y,
    };
});
const CANDLE_WIDTH = 22;
const WICK = 24;

const TradingChartScene = () => (
    <>
        <Detail at={0.1}>
            <path
                className="career-grid"
                d="M130 160H750M130 260H750M130 360H750M130 460H750"
            />
        </Detail>
        <Detail at={0.86} className="career-area">
            <path d={`M130 ${CHART_FLOOR}${PRICE_LINE}V${CHART_FLOOR}Z`} />
        </Detail>
        {CANDLES.map(({ x, top, height, isRising }, index) => (
            <Detail
                key={x}
                at={0.3 + index * 0.035}
                className={isRising ? "career-rise" : "career-fall"}
            >
                <path d={`M${x} ${top - WICK}V${top + height + WICK}`} />
                <rect
                    x={x - CANDLE_WIDTH / 2}
                    y={top}
                    width={CANDLE_WIDTH}
                    height={height}
                    rx="3"
                />
            </Detail>
        ))}
        <DrawnLine
            d={`M40 -2V420Q40 460 80 460H130${PRICE_LINE}V${CHART_FLOOR}H80Q40 ${CHART_FLOOR} 40 ${CHART_FLOOR + 40}V642`}
        />
        <Detail at={0.64}>
            <circle
                className="career-ping"
                cx={LATEST_PRICE.x}
                cy={LATEST_PRICE.y}
                r="14"
            />
            <circle
                className="career-dot"
                cx={LATEST_PRICE.x}
                cy={LATEST_PRICE.y}
                r="10"
            />
            <text
                className="career-label career-label-strong"
                x={LATEST_PRICE.x - 54}
                y={LATEST_PRICE.y - 2}
                textAnchor="end"
            >
                Live
            </text>
        </Detail>
    </>
);

const ReconciledPortfolioScene = () => (
    <>
        <Detail at={0.2}>
            <path
                className="career-trace career-trace-teal"
                d="M110 150C160 150 160 196 210 172S280 116 320 160S370 250 440 250"
            />
            <text className="career-label" x="110" y="128">
                Transactions
            </text>
        </Detail>
        <Detail at={0.26}>
            <path
                className="career-trace career-trace-gold"
                d="M110 372C150 372 170 322 220 342S280 400 320 346S370 250 440 250"
            />
            <text className="career-label" x="110" y="412">
                Performance
            </text>
        </Detail>
        <Detail at={0.16}>
            <text className="career-label" x="110" y="298">
                Holdings
            </text>
        </Detail>
        <DrawnLine d="M40 -2V210Q40 250 80 250H110C150 250 160 215 205 215S255 285 300 285S350 250 400 250H480A120 120 0 0 1 720 250A120 120 0 0 1 480 250A120 120 0 0 0 600 370V500Q600 540 560 540H80Q40 540 40 580V642" />
        {[
            { at: 0.62, name: "teal", dash: "42 100", offset: 0 },
            { at: 0.67, name: "gold", dash: "30 100", offset: -45 },
            { at: 0.72, name: "coral", dash: "19 100", offset: -78 },
        ].map(({ at, name, dash, offset }) => (
            <Detail key={name} at={at}>
                <circle
                    className={`career-slice career-trace-${name}`}
                    cx="600"
                    cy="250"
                    r="84"
                    pathLength="100"
                    strokeDasharray={dash}
                    strokeDashoffset={offset}
                />
            </Detail>
        ))}
        <Detail at={0.78} className="career-big-tick">
            <path className="career-tick" d="M568 252L592 278 636 224" />
        </Detail>
        <Detail at={0.82}>
            <text className="career-label career-label-strong" x="640" y="430">
                Reconciled
            </text>
        </Detail>
    </>
);

const THREATS = [
    { y: 170, edge: 622 },
    { y: 260, edge: 622 },
    { y: 350, edge: 608 },
];

const FirewallScene = () => (
    <>
        <Detail at={0.18}>
            <text className="career-label" x="104" y="242">
                Live telemetry
            </text>
            <path className="career-packets" d="M84 300H330" />
        </Detail>
        <DrawnLine d="M40 -2V240Q40 280 80 280H330V150C390 146 440 126 470 90C500 126 550 146 610 150V290C610 390 550 450 470 490C390 450 336 400 330 320H80Q40 320 40 360V642" />
        <Detail at={0.62}>
            <path
                className="career-ink-line career-pulse"
                d="M372 290H416L438 236 470 352 498 262 514 290H568"
            />
        </Detail>
        {THREATS.map(({ y, edge }, index) => (
            <Detail key={y} at={0.4 + index * 0.05}>
                <path
                    className="career-threat-path"
                    d={`M780 ${y}H${edge + 20}`}
                />
                <path
                    className="career-threat"
                    style={{ "--threat": index }}
                    d={`M${edge + 14} ${y - 10}l20 20m0-20l-20 20`}
                />
            </Detail>
        ))}
        <Detail at={0.8}>
            <text className="career-label career-label-strong" x="560" y="480">
                Threats blocked
            </text>
        </Detail>
    </>
);

// Keeps the line unbroken for a job that has no drawing yet.
const PlainScene = () => <DrawnLine d="M40 -2V642" />;

const SCENES = {
    unfcu: LoanDocumentScene,
    rockitcoin: TradingChartScene,
    "northern-trust": ReconciledPortfolioScene,
    lumen: FirewallScene,
};

export const CareerScene = ({ jobId }) => {
    const Scene = SCENES[jobId] ?? PlainScene;
    return (
        <svg
            className="career-scene"
            viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
            fill="none"
            aria-hidden="true"
            data-segment
        >
            <Scene />
        </svg>
    );
};

// Carries the line past text that is taller than, or stacked above, a scene.
// It stretches in height only, so the line keeps its place and thickness.
export const LineFiller = ({ className }) => (
    <svg
        className={`career-filler ${className}`}
        viewBox={`0 0 ${SCENE_WIDTH} 1`}
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        data-segment
    >
        <DrawnLine d="M40 0V1" />
    </svg>
);

export const CareerLineEnd = () => (
    <svg
        className="career-scene"
        viewBox={`0 0 ${SCENE_WIDTH} 150`}
        fill="none"
        aria-hidden="true"
        data-segment
    >
        <DrawnLine d="M40 -2V76" />
        <Detail at={0.55}>
            <circle className="career-ping" cx="40" cy="96" r="20" />
            <circle className="career-end-ring" cx="40" cy="96" r="20" />
            <text className="career-next" x="90" y="110">
                What’s next
            </text>
        </Detail>
    </svg>
);
