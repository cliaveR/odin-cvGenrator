import "./style/App.css";
import SideBar from "./components/SideBar";
import MainContent from "./components/MainContent";
import Header from "./components/Header";
import { useRef, useState } from "react";
import PreviewPanel from "./components/PreviewPanel";
import { initialFormData } from "./components/FormSize/initialFormData";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
function App() {
  const [activeSection, setActiveSection] = useState("Contact");
  const [activeTheme, setActiveTheme] = useState("Modern Serif");
  const steps = ["Contact", "Education", "Experience", "Projects", "Skills"];
  const [formData, setFormData] = useState(initialFormData);
  console.log("current section:", activeSection);

  const cvRef = useRef(null);
  let sectionHandler = (nextSection) => {
    let nextSectionIndex = steps.indexOf(nextSection);
    if (nextSectionIndex <= -1) {
      nextSectionIndex = 0;
    }
    setActiveSection(steps[nextSectionIndex]);
    console.log(nextSectionIndex);
  };

  let formDataHandler = (section, field, value) => {
    setFormData({
      ...formData,
      [section]: {
        ...formData[section],
        [field]: value,
      },
    });
  };
  console.log("this is the form data", formData);

  const handleExport = async () => {
    const canvas = await html2canvas(cvRef.current);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(imgData, "PNG", 0, 0, width, height);
    pdf.save("resume.pdf");
  };
  return (
    <div className="main-app">
      <Header onExport={handleExport} />
      <SideBar active={activeSection} onSelect={sectionHandler} />
      <main className="content-area">
        <MainContent
          section={activeSection}
          sectionHandler={sectionHandler}
          formData={formData}
          setFormData={formDataHandler}
        />
        <PreviewPanel
          activeTheme={activeTheme}
          onThemeChange={setActiveTheme}
          formData={formData}
          cvRef={cvRef}
        />
      </main>
    </div>
  );
}

export default App;
