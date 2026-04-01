import "../style/MainContent.css";
import ContactForm from "./MainContentForms/ContactForm";
import EducationForm from "./MainContentForms/EducationForms";
import ExprerienceForm from "./MainContentForms/ExperienceForm";
import ProjectsForm from "./MainContentForms/ProjectsForms";
import SKillsForm from "./MainContentForms/SkillsForm";
export default function MainContent({
  section,
  sectionHandler,
  formData,
  setFormData,
}) {
  switch (section) {
    case "Education":
      return (
        <EducationForm
          section={section}
          sectionHandler={sectionHandler}
          formData={formData}
          setFormData={setFormData}
        />
      );
      break;
    case "Experience":
      return (
        <ExprerienceForm
          section={section}
          sectionHandler={sectionHandler}
          formData={formData}
          setFormData={setFormData}
        />
      );
      break;
    case "Projects":
      return (
        <ProjectsForm
          section={section}
          sectionHandler={sectionHandler}
          formData={formData}
          setFormData={setFormData}
        />
      );
      break;
    case "Skills":
      return (
        <SKillsForm
          section={section}
          sectionHandler={sectionHandler}
          formData={formData}
          setFormData={setFormData}
        />
      );
      break;
    default:
      return (
        <ContactForm
          section={section}
          sectionHandler={sectionHandler}
          formData={formData}
          setFormData={setFormData}
        />
      );

      break;
  }
}
