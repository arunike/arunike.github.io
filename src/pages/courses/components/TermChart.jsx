import { allTerms } from "../transcript";
import { SUBJECTS } from "./coursesData";

const subjectOrder = SUBJECTS.map(({ id }) => id);

const sortBySubject = (courses) =>
    [...courses].sort(
        (first, second) =>
            subjectOrder.indexOf(second.subject) -
            subjectOrder.indexOf(first.subject)
    );

const shorten = (semester) =>
    semester.replace(/^(\w)\w* \d\d/, (_, season) => `${season}’`);

// One block per course. The list below holds the same content, so screen
// readers skip this.
const TermChart = ({ subject, openId, onPick }) => {
    let order = 0;
    return (
        <div className="term-chart" aria-hidden="true">
            {allTerms.map(({ semester, courses }) => (
                <div key={semester} className="term-column">
                    {sortBySubject(courses).map((course) => (
                        <button
                            key={course.id}
                            type="button"
                            tabIndex={-1}
                            title={`${course.code}, ${course.name}`}
                            data-subject={course.subject}
                            data-dimmed={
                                (subject && subject !== course.subject) ||
                                undefined
                            }
                            data-open={course.id === openId || undefined}
                            style={{ "--i": order++ }}
                            onClick={() => onPick(course)}
                        />
                    ))}
                    <span className="archive-label">{shorten(semester)}</span>
                </div>
            ))}
        </div>
    );
};

export default TermChart;
