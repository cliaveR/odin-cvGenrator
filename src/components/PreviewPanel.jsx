import "../style/PreviewPanel.css";

const themes = ["Modern Serif", "Bauhaus Neo", "Corporate Minimal"];

function isEmpty(val) {
  return !val || val.trim() === "";
}

export default function PreviewPanel({
  activeTheme,
  onThemeChange,
  formData,
  cvRef,
}) {
  const { contact, education, experience, projects, skills } = formData;

  const hasContactLine =
    !isEmpty(contact.emailAddress) ||
    !isEmpty(contact.phoneNumber) ||
    !isEmpty(contact.professionalAddress);

  return (
    <section className="preview-panel">
      <span className="preview-label">Live Artifact Preview</span>

      <div className="cv-card" ref={cvRef}>
        {/* ── Header ── */}
        <div className="cv-header">
          {isEmpty(contact.fullName) ? (
            <p className="cv-name-placeholder">Your Name</p>
          ) : (
            <h2 className="cv-name">{contact.fullName}</h2>
          )}
          {hasContactLine && (
            <div className="cv-contact-line">
              {!isEmpty(contact.emailAddress) && (
                <span>{contact.emailAddress}</span>
              )}
              {!isEmpty(contact.phoneNumber) && (
                <span>{contact.phoneNumber}</span>
              )}
              {!isEmpty(contact.professionalAddress) && (
                <span>{contact.professionalAddress}</span>
              )}
            </div>
          )}
        </div>

        <div className="cv-divider" />

        {/* ── Education ── */}
        <div className="cv-section">
          <span className="cv-section-label">Education</span>
          <div className="cv-section-body">
            {isEmpty(education.schoolName) && isEmpty(education.education) ? (
              <div className="cv-lines">
                <div className="cv-line long" />
                <div className="cv-line med" />
              </div>
            ) : (
              <>
                <div className="cv-section-title-row">
                  <span className="cv-section-title">
                    {education.schoolName}
                  </span>
                  {(!isEmpty(education.startDate) ||
                    !isEmpty(education.endDate)) && (
                    <span className="cv-section-date">
                      {education.startDate}
                      {education.startDate && education.endDate && " – "}
                      {education.endDate}
                    </span>
                  )}
                </div>
                {!isEmpty(education.education) && (
                  <span className="cv-section-subtitle">
                    {education.education}
                  </span>
                )}
                {!isEmpty(education.accomplishment) && (
                  <span className="cv-section-desc">
                    • {education.accomplishment}
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        <div className="cv-divider" />

        {/* ── Experience ── */}
        <div className="cv-section">
          <span className="cv-section-label">Experience</span>
          <div className="cv-section-body">
            {isEmpty(experience.workTitle) &&
            isEmpty(experience.workDescription) ? (
              <div className="cv-lines">
                <div className="cv-line long" />
                <div className="cv-line short" />
              </div>
            ) : (
              <>
                <div className="cv-section-title-row">
                  <span className="cv-section-title">
                    {experience.workTitle}
                  </span>
                  {(!isEmpty(experience.startDate) ||
                    !isEmpty(experience.endDate)) && (
                    <span className="cv-section-date">
                      {experience.startDate}
                      {experience.startDate && experience.endDate && " – "}
                      {experience.endDate}
                    </span>
                  )}
                </div>
                {!isEmpty(experience.workDescription) && (
                  <span className="cv-section-desc">
                    • {experience.workDescription}
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        <div className="cv-divider" />

        {/* ── Projects ── */}
        <div className="cv-section">
          <span className="cv-section-label">Projects</span>
          <div className="cv-section-body">
            {isEmpty(projects.projectsTitle) &&
            isEmpty(projects.projectDescription) ? (
              <div className="cv-lines">
                <div className="cv-line med" />
                <div className="cv-line short" />
              </div>
            ) : (
              <>
                <div className="cv-section-title-row">
                  <span className="cv-section-title">
                    {projects.projectsTitle}
                  </span>
                  {(!isEmpty(projects.startDate) ||
                    !isEmpty(projects.endDate)) && (
                    <span className="cv-section-date">
                      {projects.startDate}
                      {projects.startDate && projects.endDate && " – "}
                      {projects.endDate}
                    </span>
                  )}
                </div>
                {!isEmpty(projects.projectDescription) && (
                  <span className="cv-section-desc">
                    • {projects.projectDescription}
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        <div className="cv-divider" />

        {/* ── Skills ── */}
        <div className="cv-section">
          <span className="cv-section-label">Skills</span>
          <div className="cv-section-body">
            {isEmpty(skills.skillsTitle) &&
            isEmpty(skills.skillsDescription) ? (
              <div className="cv-lines">
                <div className="cv-line med" />
                <div className="cv-line short" />
              </div>
            ) : (
              <>
                <div className="cv-section-title-row">
                  <span className="cv-section-title">{skills.skillsTitle}</span>
                </div>
                {!isEmpty(skills.skillsDescription) && (
                  <span className="cv-section-desc">
                    • {skills.skillsDescription}
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        <span className="cv-watermark">Curated by EA</span>
      </div>

      <div className="theme-switcher">
        {themes.map((theme) => (
          <button
            key={theme}
            className={`theme-btn ${activeTheme === theme ? "active" : ""}`}
            onClick={() => onThemeChange(theme)}
          >
            {theme}
          </button>
        ))}
      </div>
    </section>
  );
}
