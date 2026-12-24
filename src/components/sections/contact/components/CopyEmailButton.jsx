import { useEffect, useState } from "react";
import { EMAIL } from "../../../../utils/profileLinks";

const COPY_LABELS = {
    idle: "Copy email",
    copied: "Copied",
    failed: "Couldn’t copy",
};
const COPY_RESET_MS = 2000;

const CopyEmailButton = () => {
    const [copyState, setCopyState] = useState("idle");

    useEffect(() => {
        if (copyState === "idle") return;
        const timer = setTimeout(() => setCopyState("idle"), COPY_RESET_MS);
        return () => clearTimeout(timer);
    }, [copyState]);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopyState("copied");
        } catch {
            setCopyState("failed");
        }
    };

    return (
        <button type="button" className="contact-copy" onClick={copyEmail}>
            <span aria-live="polite">{COPY_LABELS[copyState]}</span>
        </button>
    );
};

export default CopyEmailButton;
