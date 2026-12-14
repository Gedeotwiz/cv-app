import Icon from "./Icon";
import "../styles/CvPreview.css";

export default function CvPreview({ cv }) {
  const initials =
    cv.name
      .split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "AM";
  return (
    <section className="preview-area" aria-label="Resume preview">
      <div className="preview-topline">
        <div>
          <span className="live-dot" /> LIVE PREVIEW
        </div>
        <div className="page-indicator">
          A4 <span>·</span> 1 page
        </div>
      </div>
      <article className="resume-paper">
        <div className="paper-accent" />
        <header className="resume-header">
          <div className="resume-monogram">{initials}</div>
          <div className="resume-name-block">
            <p className="resume-kicker">CURRICULUM VITAE</p>
            <h2>{cv.name || "Your name"}</h2>
            <p className="resume-role">{cv.role || "Professional title"}</p>
          </div>
        </header>
        <div className="resume-rule" />
        <div className="contact-line">
          <span>
            <Icon name="mail" size={13} />
            {cv.email || "Email address"}
          </span>
          <span>
            <Icon name="phone" size={13} />
            {cv.phone || "Phone number"}
          </span>
          <span>
            <Icon name="pin" size={13} />
            {cv.location || "Location"}
          </span>
          {cv.website && (
            <span>
              <Icon name="globe" size={13} />
              {cv.website}
            </span>
          )}
        </div>
        <section className="resume-section">
          <h3>Profile</h3>
          <p className="profile-copy">
            {cv.summary || "Your professional summary will appear here."}
          </p>
        </section>
        <section className="resume-section">
          <h3>Experience</h3>
          <div className="timeline">
            {cv.experience
              .filter((item) => item.company || item.role)
              .map((item, index) => (
                <div className="timeline-item" key={`pv-exp-${index}`}>
                  <div className="timeline-marker" />
                  <div className="timeline-top">
                    <div>
                      <h4>{item.role || "Position title"}</h4>
                      <p className="organization">
                        {item.company || "Company"}
                        <span> · {item.place}</span>
                      </p>
                    </div>
                    <span className="date-label">{item.dates}</span>
                  </div>
                  <p className="experience-copy">{item.description}</p>
                </div>
              ))}
          </div>
        </section>
        <section className="resume-section">
          <h3>Education</h3>
          <div className="timeline">
            {cv.education
              .filter((item) => item.school || item.degree)
              .map((item, index) => (
                <div className="timeline-item" key={`pv-edu-${index}`}>
                  <div className="timeline-marker" />
                  <div className="timeline-top">
                    <div>
                      <h4>{item.degree || "Degree / field of study"}</h4>
                      <p className="organization">
                        {item.school || "School / university"}
                        <span> · {item.place}</span>
                      </p>
                    </div>
                    <span className="date-label">{item.dates}</span>
                  </div>
                </div>
              ))}
          </div>
        </section>
        <section className="resume-section skills-section">
          <h3>Expertise</h3>
          <div className="skill-tags">
            {cv.skills
              .split(",")
              .map((skill) => skill.trim())
              .filter(Boolean)
              .map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
          </div>
        </section>
        <footer className="paper-footer">
          <span>{cv.name.toUpperCase() || "YOUR NAME"}</span>
          <span>01</span>
        </footer>
      </article>
      <div className="preview-caption">
        Your changes appear here instantly <span>✳</span>
      </div>
    </section>
  );
}
