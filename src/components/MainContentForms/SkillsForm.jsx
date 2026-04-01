export default function SKillsForm({
  section,
  sectionHandler,
  formData,
  setFormData,
}) {
  return (
    <section className="form-panel">
      <span className="step-badge"> This Step 05 : {section}</span>
      <h1 className="form-title">Skills</h1>
      <p className="form-desc">
        Be the change you want to be, put your education that you think will
        make a difference
      </p>
      {/* skills: {
    skillsTitle: "",
    skillsDescription: "",
    startDate: "",
    endDate: "",
  }, */}
      <div className="field-group">
        <div className="field">
          <label>Skills Title</label>
          <input
            value={formData.skills.skillsTitle}
            onChange={(e) =>
              setFormData("skills", "skillsTitle", e.target.value)
            }
            type="text"
            placeholder="e.g. Julianne Sterling"
          />
        </div>
        <div className="field">
          <label>Skills Description</label>
          <input
            value={formData.skills.skillsDescription}
            onChange={(e) =>
              setFormData("skills", "skillsDescription", e.target.value)
            }
            type="email"
            placeholder="j.sterling@studio.com"
          />
        </div>
        <div className="field-row">
          <div className="field">
            <label>start-date</label>
            <input
              value={formData.skills.startDate}
              onChange={(e) =>
                setFormData("skills", "startDate", e.target.value)
              }
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div className="field">
            <label>end-date</label>
            <input
              value={formData.skills.endDate}
              onChange={(e) => setFormData("skills", "endDate", e.target.value)}
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>
      </div>

      <div className="form-footer">
        <button className="btn-next" onClick={sectionHandler}>
          Next: Education →
        </button>
      </div>
    </section>
  );
}
