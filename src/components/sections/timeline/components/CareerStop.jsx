import { CareerScene, LineFiller } from "./careerScenes";

const CareerStop = ({ job }) => (
    <li className="career-stop">
        <div className="career-copy" data-copy>
            {/* On phones the scene sits below the text, not beside it. */}
            <LineFiller className="career-filler-copy" />
            <p className="career-meta">
                <span className="career-logo">
                    <img
                        src={job.logo}
                        alt=""
                        loading="lazy"
                        decoding="async"
                    />
                </span>
                <span>
                    {job.duration}
                    <br />
                    {job.location}
                </span>
            </p>
            <h3 className="career-company">{job.company}</h3>
            <p className="career-role">
                {job.role}
                <span>{job.department}</span>
            </p>
            {job.metric && (
                <p className="career-metric">
                    <strong>{job.metric.value}</strong>
                    <span>{job.metric.label}</span>
                </p>
            )}
            <p className="career-summary">{job.summary}</p>
            {job.wins && (
                <ul className="career-wins">
                    {job.wins.map((win) => (
                        <li key={win}>{win}</li>
                    ))}
                </ul>
            )}
            <p className="career-tech">{job.technologies.join(" / ")}</p>
        </div>
        <div className="career-drawing">
            <CareerScene jobId={job.id} />
            <LineFiller className="career-filler-scene" />
        </div>
    </li>
);

export default CareerStop;
