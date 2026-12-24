import { useRef } from "react";
import CareerStop from "./components/CareerStop";
import { CareerLineEnd } from "./components/careerScenes";
import { getSortedExperiences } from "./components/timelineData";
import useLineDrawing from "./useLineDrawing";

const JOBS = getSortedExperiences();

const Timeline = () => {
    const sectionRef = useRef(null);
    useLineDrawing(sectionRef);

    return (
        <section id="timeline" className="career" ref={sectionRef}>
            <div className="career-header">
                <h2 className="section-title">Professional Timeline</h2>
                <p className="section-subtitle">
                    My software engineer journey, in one line
                </p>
            </div>
            <ol className="career-stops">
                {JOBS.map((job) => (
                    <CareerStop key={job.timelineKey} job={job} />
                ))}
            </ol>
            <div className="career-stop">
                <CareerLineEnd />
            </div>
        </section>
    );
};

export default Timeline;
