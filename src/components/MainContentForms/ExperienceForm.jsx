export default function ExprerienceForm({
  section,
  sectionHandler,
  formData,
  setFormData,
}) {
  return (
    <section className="form-panel">
      <span className="step-badge"> This Step 03 : {section}</span>
      <h1 className="form-title">Work Experience</h1>
      <p className="form-desc">
        Be the change you want to be, put your education that you think will
        make a difference
      </p>

      <div className="field-group">
        <div className="field">
          <label>Work Title</label>
          <input
            value={formData.experience.workTitle}
            onChange={(e) =>
              setFormData("experience", "workTitle", e.target.value)
            }
            type="text"
            placeholder="e.g. Julianne Sterling"
          />
        </div>
        <div className="field">
          <label>Work Description</label>
          <input
            value={formData.contact.education}
            onChange={(e) =>
              setFormData("experience", "workDescription", e.target.value)
            }
            type="email"
            placeholder="j.sterling@studio.com"
          />
        </div>
        <div className="field-row">
          <div className="field">
            <label>start-date</label>
            <input
              value={formData.contact.education}
              onChange={(e) =>
                setFormData("experience", "startDate", e.target.value)
              }
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div className="field">
            <label>end-date</label>
            <input
              value={formData.contact.education}
              onChange={(e) =>
                setFormData("experience", "endDate", e.target.value)
              }
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>
      </div>

      <div className="form-footer">
        <button className="btn-next" onClick={() => sectionHandler("Projects")}>
          Next: Projects →
        </button>
      </div>
    </section>
  );
}
