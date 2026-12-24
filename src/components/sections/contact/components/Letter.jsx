import { useState } from "react";
import { NEW_TAB } from "../../../../utils/profileLinks";
import { getMailLinks } from "../mailLinks";

const TOPICS = ["Full-time role", "Internship", "Project", "Something else"];
const GREETING = "Hi Richie,";

const Letter = () => {
    const [topic, setTopic] = useState(TOPICS[0]);
    const [message, setMessage] = useState("");
    const mailLinks = getMailLinks({
        subject: `${topic}: hello from your portfolio`,
        body: `${GREETING}\n\n${message}`,
    });

    return (
        <form
            className="letter"
            onSubmit={(event) => event.preventDefault()}
            aria-label="Write to Richie"
        >
            <p className="letter-greeting">{GREETING}</p>
            <fieldset>
                <legend className="contact-label">I’m writing about</legend>
                <div className="letter-topics">
                    {TOPICS.map((name) => (
                        <label key={name}>
                            <input
                                type="radio"
                                name="topic"
                                value={name}
                                checked={name === topic}
                                onChange={() => setTopic(name)}
                            />
                            <span>{name}</span>
                        </label>
                    ))}
                </div>
            </fieldset>
            <textarea
                className="letter-message"
                rows="4"
                aria-label="Your message"
                placeholder="Tell me about the role, the team, or the idea"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
            />
            <div>
                <p className="contact-label">Open as a draft in your email</p>
                <div className="letter-send">
                    {mailLinks.map(({ name, url, isExternal }) => (
                        <a
                            key={name}
                            className="pill-link"
                            href={url}
                            {...(isExternal && NEW_TAB)}
                        >
                            {name}
                        </a>
                    ))}
                </div>
            </div>
        </form>
    );
};

export default Letter;
