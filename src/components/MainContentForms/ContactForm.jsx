export default function ContactForm({
  section,
  sectionHandler,
  formData,
  setFormData,
}) {
  return (
    <section className="form-panel">
      <span className="step-badge">Step 01 : {section}</span>
      <h1 className="form-title">Basic Information</h1>
      <p className="form-desc">
        Frame your professional identity.{""}
        <span>This information will be used as the editorial header</span> of
        your CV artifact.
      </p>

      <div className="field-group">
        <div className="field">
          <label>Full Name</label>
          <input
            value={formData.contact.fullName}
            onChange={(e) => setFormData("contact", "fullName", e.target.value)}
            type="text"
            placeholder="e.g. Julianne Sterling"
          />
        </div>
        <div className="field-row">
          <div className="field">
            <label>Email Address</label>
            <input
              value={formData.contact.emailAddress}
              onChange={(e) => {
                setFormData("contact", "emailAddress", e.target.value);
              }}
              type="email"
              placeholder="j.sterling@studio.com"
            />
          </div>
          <div className="field">
            <label>Phone Number</label>
            <input
              value={formData.contact.phoneNumber}
              onChange={(e) => {
                setFormData("contact", "phoneNumber", e.target.value);
              }}
              type="tel"
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </div>
        <div className="field">
          <label>Professional Address</label>
          <input
            value={formData.contact.professionalAddress}
            onChange={(e) => {
              setFormData("contact", "professionalAddress", e.target.value);
            }}
            type="text"
            placeholder="London, United Kingdom"
          />
        </div>
      </div>

      <div className="form-footer">
        <button
          className="btn-next"
          value={formData.contact.professionalAddress}
          onClick={() => sectionHandler("Education")}
        >
          Next: Education →
        </button>
      </div>
    </section>
  );
}
