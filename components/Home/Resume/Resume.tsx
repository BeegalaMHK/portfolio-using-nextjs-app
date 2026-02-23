import { education, workExperience } from "@/constant/constant";
import ResumeCard from "./ResumeCard";
const Resume = () => {
  return (
    <section className="pt-20 pb-16">
      <div className="w-[90%] sm:w-[70%] mx-auto space-y-16">
        {/* Work Experience */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            My Work <span className="text-cyan-200">Experience</span>
          </h2>

          <div className="mt-10 space-y-6">
            {workExperience.map((item, index) => (
              <ResumeCard key={index} {...item} />
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            My <span className="text-cyan-200">Education</span>
          </h2>

          <div className="mt-10 space-y-6">
            {education.map((item, index) => (
              <ResumeCard key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
