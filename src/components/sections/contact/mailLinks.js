import { EMAIL } from "../../../utils/profileLinks";

// The site has no server, so every option opens a draft that the visitor
// sends from their own account.
const MAIL_APPS = [
    {
        name: "Gmail",
        base: "https://mail.google.com/mail/?view=cm&fs=1&",
        keys: { to: "to", subject: "su", body: "body" },
    },
    {
        name: "Outlook",
        base: "https://outlook.live.com/mail/0/deeplink/compose?",
        keys: { to: "to", subject: "subject", body: "body" },
    },
];

export const getMailLinks = ({ subject, body }) => {
    const encoded = {
        to: encodeURIComponent(EMAIL),
        subject: encodeURIComponent(subject),
        body: encodeURIComponent(body),
    };
    const webLinks = MAIL_APPS.map(({ name, base, keys }) => ({
        name,
        url:
            base +
            Object.entries(keys)
                .map(([field, key]) => `${key}=${encoded[field]}`)
                .join("&"),
        isExternal: true,
    }));
    return [
        ...webLinks,
        {
            name: "Email app",
            url: `mailto:${EMAIL}?subject=${encoded.subject}&body=${encoded.body}`,
        },
    ];
};
