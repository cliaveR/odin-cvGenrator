export default function EducationForm({
  section,
  sectionHandler,
  formData,
  setFormData,
}) {
  return (
    <section className="form-panel">
      <span className="step-badge"> This Step 02 : {section}</span>
      <h1 className="form-title">Education informatoion</h1>
      <p className="form-desc">
        Be the change you want to be, put your education that you think will
        make a difference
      </p>
      <div className="field-group">
        <div className="field">
          <label>Education</label>
          <input
            value={formData.education.education}
            onChange={(e) =>
              setFormData("education", "education", e.target.value)
            }
            type="text"
            placeholder="e.g. Julianne Sterling"
          />
        </div>
        <div className="field">
          <label>School Name</label>
          <input
            value={formData.education.schoolName}
            onChange={(e) =>
              setFormData("education", "schoolName", e.target.value)
            }
            type="email"
            placeholder="j.sterling@studio.com"
          />
        </div>
        <div className="field-row">
          <div className="field">
            <label>start-date</label>
            <input
              value={formData.education.startDate}
              onChange={(e) =>
                setFormData("education", "startDate", e.target.value)
              }
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
          <div className="field">
            <label>end-date</label>
            <input
              value={formData.education.endDate}
              onChange={(e) =>
                setFormData("education", "endDate", e.target.value)
              }
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>

        <div className="field">
          <label>Accomplishment</label>
          <input
            value={formData.education.accomplishment}
            onChange={(e) =>
              setFormData("education", "accomplishment", e.target.value)
            }
            type="text"
            placeholder="London, United Kingdom"
          />
        </div>
      </div>
      <div className="form-footer">
        <button
          className="btn-next"
          onClick={() => sectionHandler("Experience")}
        >
          Next: Experience →
        </button>
      </div>
    </section>
  );
}
