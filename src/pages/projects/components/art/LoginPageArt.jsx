import {
    ArtFrame,
    CheckBadge,
    at,
} from "../../../../components/sections/featuredProjects/components/art/artParts";

const FORM = { x: 230, y: 46, width: 340, height: 408 };
const FIELD = { x: FORM.x + 30, width: FORM.width - 60, height: 58 };
const EMAIL_Y = 144;
const PASSWORD_Y = 218;
const BUTTON_Y = 306;
const PASSWORD_DOTS = [0, 1, 2, 3, 4, 5, 6, 7];

const Field = ({ y }) => (
    <rect
        className="login-field"
        x={FIELD.x}
        y={y}
        width={FIELD.width}
        height={FIELD.height}
        rx="10"
    />
);

const Button = ({ colorClass, textClass, children }) => (
    <>
        <rect
            className={colorClass}
            x={FIELD.x}
            y={BUTTON_Y}
            width={FIELD.width}
            height={FIELD.height}
            rx="10"
        />
        <text
            className={`art-text ${textClass}`}
            x={FORM.x + FORM.width / 2}
            y={BUTTON_Y + 38}
            textAnchor="middle"
        >
            {children}
        </text>
    </>
);

// A sign-in, with the register page waiting behind it.
export const LoginPageArt = () => (
    <ArtFrame>
        <rect
            className="art-accent"
            x={FORM.x}
            y={FORM.y}
            width={FORM.width}
            height={FORM.height}
            rx="20"
            transform="rotate(8 400 250)"
        />
        <rect
            className="art-card"
            x={FORM.x}
            y={FORM.y}
            width={FORM.width}
            height={FORM.height}
            rx="20"
        />
        <text
            className="art-text art-text-title art-text-ink login-title"
            x={FIELD.x}
            y="112"
        >
            Login
        </text>
        <Field y={EMAIL_Y} />
        <text
            className="art-text art-text-ink art-tick"
            style={at(0.5)}
            x={FIELD.x + 18}
            y={EMAIL_Y + 37}
        >
            name@email.com
        </text>
        <Field y={PASSWORD_Y} />
        {PASSWORD_DOTS.map((dot) => (
            <circle
                key={dot}
                className="art-ink art-tick"
                style={at(1.3 + dot * 0.15)}
                cx={FIELD.x + 26 + dot * 20}
                cy={PASSWORD_Y + FIELD.height / 2}
                r="6"
            />
        ))}
        <g className="art-press">
            <Button colorClass="art-ink" textClass="art-text-paper">
                Sign in
            </Button>
            <g className="art-result-fade">
                <Button colorClass="art-accent" textClass="art-text-ink">
                    Welcome back
                </Button>
            </g>
        </g>
        <text
            className="art-text art-text-ink art-text-soft"
            x={FORM.x + FORM.width / 2}
            y="412"
            textAnchor="middle"
        >
            New here? Register
        </text>
    </ArtFrame>
);
