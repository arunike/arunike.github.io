import { ArtFrame, CheckBadge, RESULT_SECONDS, at } from "./artParts";

const PHONE = { y: 58, width: 196, height: 384 };
const SENDER_X = 72;
const RECEIVER_X = 532;
const PHOTO = { inset: 22, y: 134, size: 152, border: 7 };
const SEND_SECONDS = 1.4;
const WAVE_RADII = [150, 190, 230, 270, 310];
const WAVE_STAGGER_SECONDS = 0.16;

const Photo = ({ x }) => (
    <g transform={`translate(${x} ${PHOTO.y})`}>
        <rect
            className="art-paper"
            x={-PHOTO.border}
            y={-PHOTO.border}
            width={PHOTO.size + PHOTO.border * 2}
            height={PHOTO.size + PHOTO.border * 2}
            rx="14"
        />
        <rect
            className="art-accent"
            width={PHOTO.size}
            height={PHOTO.size}
            rx="10"
        />
        <circle className="art-paper" cx="108" cy="42" r="16" />
        <path
            className="art-ink"
            d="M0 128 48 72 80 108 104 84 152 132V142A10 10 0 0 1 142 152H10A10 10 0 0 1 0 142Z"
        />
    </g>
);

const Phone = ({ x, title, children }) => (
    <g>
        <rect
            className="art-card"
            x={x}
            y={PHONE.y}
            width={PHONE.width}
            height={PHONE.height}
            rx="28"
        />
        <rect
            className="art-ink"
            x={x + PHONE.width / 2 - 26}
            y={PHONE.y + 14}
            width="52"
            height="10"
            rx="5"
        />
        <text
            className="art-text art-text-ink art-text-large"
            x={x + PHONE.width / 2}
            y={PHONE.y + 58}
            textAnchor="middle"
        >
            {title}
        </text>
        {children}
    </g>
);

const Waves = ({ x, start }) =>
    WAVE_RADII.map((radius, index) => (
        <circle
            key={radius}
            className="phone-wave"
            style={at(start + index * WAVE_STAGGER_SECONDS)}
            cx={x + PHONE.width / 2}
            cy={PHONE.y + PHONE.height / 2}
            r={radius}
            opacity={0.55 - index * 0.09}
        />
    ));

// A photo handed from one phone to another over Wi-Fi.
export const BlueDropArt = () => (
    <ArtFrame>
        <Waves x={SENDER_X} start={SEND_SECONDS} />
        <Waves x={RECEIVER_X} start={RESULT_SECONDS} />
        <Phone x={SENDER_X} title="Photo">
            <Photo x={SENDER_X + PHOTO.inset} />
            <g className="art-pop art-pop-soft" style={at(SEND_SECONDS)}>
                <rect
                    className="art-ink"
                    x={SENDER_X + PHOTO.inset}
                    y="328"
                    width={PHOTO.size}
                    height="52"
                    rx="26"
                />
                <text
                    className="art-text art-text-paper"
                    x={SENDER_X + PHONE.width / 2}
                    y="362"
                    textAnchor="middle"
                >
                    Send
                </text>
            </g>
        </Phone>
        <Phone x={RECEIVER_X} title="Inbox">
            <rect
                className="phone-slot"
                x={RECEIVER_X + PHOTO.inset}
                y={PHOTO.y}
                width={PHOTO.size}
                height={PHOTO.size}
                rx="10"
            />
            <g className="art-result-fade">
                <Photo x={RECEIVER_X + PHOTO.inset} />
                <text
                    className="art-text art-text-ink"
                    x={RECEIVER_X + PHONE.width / 2}
                    y="362"
                    textAnchor="middle"
                >
                    Received
                </text>
            </g>
        </Phone>
        <g className="photo-flight">
            <Photo x={SENDER_X + PHOTO.inset} />
        </g>
        <CheckBadge
            isAccent
            x={RECEIVER_X + PHOTO.inset + PHOTO.size - 4}
            y={PHOTO.y + PHOTO.size - 4}
        />
    </ArtFrame>
);
