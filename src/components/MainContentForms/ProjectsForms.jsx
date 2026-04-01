export default function ProjectsForm({
  section,
  sectionHandler,
  formData,
  setFormData,
}) {
  return (
    <section className="form-panel">
      <span className="step-badge"> This Step 04 : {section}</span>
      <h1 className="form-title">Projects</h1>
      <p className="form-desc">
        Be the change you want to be, put your education that you think will
        make a difference
      </p>

      <div className="field-group">
        <div className="field">
          <label>Projects Title</label>
          <input
            value={formData.projects.projectsTitle}
            onChange={(e) =>
              setFormData("projects", "projectsTitle", e.target.value)
            }
            type="text"
            placeholder="e.g. Julianne Sterling"
          />
        </div>
        <div className="field">
          <label>Project Description</label>
          <input
            value={formData.projects.projectDescription}
            onChange={(e) =>
              setFormData("projects", "projectDescription", e.target.value)
            }
            type="email"
            placeholder="j.sterling@studio.com"
          />
        </div>
        <div className="field-row">
          <div className="field">
            <label>start-date</label>
            <input
              value={formData.projects.startDate}
              onChange={(e) =>
                setFormData("projects", "startDate", e.target.value)
              }
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div className="field">
            <label>end-date</label>

            <input
              value={formData.projects.endDate}
              onChange={(e) =>
                setFormData("projects", "endDate", e.target.value)
              }
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>
      </div>

      <div className="form-footer">
        <button className="btn-next" onClick={() => sectionHandler("Skills")}>
          Next: Skills →
        </button>
      </div>
    </section>
  );
}
