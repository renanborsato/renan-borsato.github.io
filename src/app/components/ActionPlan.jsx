import SectionHeading from "./SectionHeading";

export default function ActionPlan() {
  return (
    <section
      id="action-plan"
      aria-labelledby="action-plan-title"
      tabIndex={-1}
      className="section"
    >
      <SectionHeading number="07" title="Action Plan">
        <span id="action-plan-title">
          Action Plan for Ongoing Spiritual and Professional Development
        </span>
      </SectionHeading>
      <p className="section-lead">
        In this Week 6 plan, I will build on my reflection on agency by making
        time to consider how my choices affect others and following through on
        feedback as I prepare for a career in software development.
      </p>

      <div className="resume-row">
        <h3>Spiritual development</h3>
        <div className="skills-list">
          <div>
            <h4>Reflect on one decision each week</h4>
            <p>
              Each week, I will set aside quiet time to read Doctrine and
              Covenants 58:26–28 and consider one recent decision. In my private
              journal, I will record what I chose and why, who it affected and
              how, and one thing I will change the next time I face a similar
              choice. I will track one completed entry per week and keep the
              entries private.
            </p>
          </div>
          <div>
            <h4>Learn the history of a temple I have visited</h4>
            <p>
              By January 31, 2027, I will research the history of the Saratoga
              Springs Utah Temple and write a short reflection connecting what
              I learn to how I will serve others or prepare for future
              responsibilities. I will count this milestone as complete when
              I have saved my source notes and one written reflection.
            </p>
          </div>
        </div>
      </div>

      <div className="resume-row">
        <h3>Professional development</h3>
        <div className="skills-list">
          <div>
            <h4>Verify and polish MovieList</h4>
            <p>
              By December 31, 2026, I will verify the deployed app and record
              what happens when I search for a movie, add a movie to a list,
              and import a guest list into an account. By January 31, 2027, I
              will ask a peer to retest those same three tasks on the deployed
              app. I will document the date, which tasks passed or failed, and
              the next step for each unresolved issue. If peer feedback is
              pending at the deadline, I will record that and add the results
              when the retest is complete.
            </p>
          </div>
          <div>
            <h4>Explain my work and learn from a developer</h4>
            <p>
              By March 31, 2027, ahead of my expected graduation on August 13, 2027, I will
              prepare and practice a two-minute explanation of what I built
              in MovieList, how I responded to peer feedback, and what I will
              improve next. I will speak with one working developer or alumnus
              about preparing for software development work. I will measure
              progress by saving one practice outline and recording the
              conversation date, one takeaway, and one action I will take.
            </p>
          </div>
        </div>
      </div>

      <div className="resume-row">
        <h3>Ongoing review</h3>
        <div className="skills-list">
          <div>
            <h4>Check in at the end of each month</h4>
            <p>
              Starting in December 2026, I will review both sets of goals at the
              end of each month. I will count my weekly reflections and check
              the status of my temple and professional milestones. I will save
              one private summary of what I learned and choose one adjustment
              for the following month.
            </p>
          </div>
          <div>
            <h4>Review my goals after graduation</h4>
            <p>
              Within three months of graduation, I will review which spiritual
              practices I have kept and how the MovieList work and career
              conversation have shaped my next steps. I will write one private
              review and set one spiritual goal and one professional goal for
              the next three months, each with a progress measure and a review
              date.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
