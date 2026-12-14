import { useState } from "react";
import EducationForm from "./EducationForm";
import ExperienceForm from "./ExperienceForm";
import Icon from "./Icon";
import PersonalInfoForm from "./PersonalInfoForm";
import SkillsForm from "./SkillsForm";
import CvPreview from "./CvPreview";
import "../styles/CvBuilder.css";

const initialCv = {
  name: "Alex Morgan",
  role: "Product designer",
  email: "alex.morgan@email.com",
  phone: "+250 788 123 456",
  location: "Kigali, Rwanda",
  website: "alexmorgan.design",
  summary:
    "Thoughtful product designer with 5+ years of experience turning complex problems into clear, useful digital experiences. I love bringing teams together around a shared vision and building products that make a difference.",
  education: [
    {
      school: "University of Rwanda",
      degree: "B.A. Graphic Design",
      dates: "2015 — 2019",
      place: "Kigali, Rwanda",
    },
  ],
  experience: [
    {
      company: "Studio North",
      role: "Senior Product Designer",
      dates: "2022 — Present",
      place: "Remote",
      description:
        "Lead product design across web and mobile, from early discovery through polished handoff. Partner with product and engineering to make complex workflows feel effortless.",
    },
    {
      company: "Brightside Digital",
      role: "Product Designer",
      dates: "2019 — 2022",
      place: "Kigali, Rwanda",
      description:
        "Designed accessible experiences for 8+ client products. Built a reusable design system that helped the team ship faster and more consistently.",
    },
  ],
  skills:
    "Product design, Design systems, Prototyping, User research, Figma, Interaction design",
};

const sections = [
  {
    id: "personal",
    title: "Personal details",
    icon: "user",
    hint: "Your name and contact info",
  },
  {
    id: "education",
    title: "Education",
    icon: "book",
    hint: "Your academic background",
    list: true,
  },
  {
    id: "experience",
    title: "Work experience",
    icon: "briefcase",
    hint: "Your professional journey",
    list: true,
  },
  {
    id: "skills",
    title: "Skills",
    icon: "spark",
    hint: "What you bring to the table",
  },
];

export default function CvBuilder() {
  const [cv, setCv] = useState(initialCv);
  const [open, setOpen] = useState("personal");
  const [saved, setSaved] = useState(true);
  const [toast, setToast] = useState("");

  function update(key, value) {
    setCv((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function updateItem(section, index, key, value) {
    setCv((current) => ({
      ...current,
      [section]: current[section].map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    }));
    setSaved(false);
  }

  function addItem(section) {
    const item =
      section === "education"
        ? { school: "", degree: "", dates: "", place: "" }
        : { company: "", role: "", dates: "", place: "", description: "" };
    setCv((current) => ({
      ...current,
      [section]: [...current[section], item],
    }));
    setOpen(section);
    setSaved(false);
  }

  function removeItem(section, index) {
    update(
      section,
      cv[section].filter((_, itemIndex) => itemIndex !== index),
    );
  }

  function saveSection() {
    setSaved(true);
    setOpen("");
  }

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  function renderForm(id) {
    if (id === "personal")
      return (
        <PersonalInfoForm data={cv} onChange={update} onSave={saveSection} />
      );
    if (id === "education")
      return (
        <EducationForm
          items={cv.education}
          onChange={(index, key, value) =>
            updateItem("education", index, key, value)
          }
          onAdd={() => addItem("education")}
          onRemove={(index) => removeItem("education", index)}
          onSave={saveSection}
        />
      );
    if (id === "experience")
      return (
        <ExperienceForm
          items={cv.experience}
          onChange={(index, key, value) =>
            updateItem("experience", index, key, value)
          }
          onAdd={() => addItem("experience")}
          onRemove={(index) => removeItem("experience", index)}
          onSave={saveSection}
        />
      );
    return (
      <SkillsForm
        value={cv.skills}
        onChange={(value) => update("skills", value)}
        onSave={saveSection}
      />
    );
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="folio home">
          <span className="brand-mark">
            <Icon name="spark" size={19} />
          </span>
          <span>
            folio<span className="brand-period">.</span>
          </span>
        </a>
        <div className="topbar-center">
          <span className="document-icon">
            <Icon name="book" size={16} />
          </span>
          <span>Untitled resume</span>
          <span className={`save-status ${saved ? "is-saved" : ""}`}>
            <i />
            {saved ? "Saved" : "Unsaved changes"}
          </span>
        </div>
        <div className="topbar-actions">
          <button
            className="button button-quiet"
            onClick={() => notify("Preview is ready below")}
          >
            <Icon name="eye" size={16} /> Preview
          </button>
          <button className="button button-dark" onClick={() => window.print()}>
            <Icon name="download" size={16} /> Export PDF
          </button>
          <button className="avatar" aria-label="Profile">
            A
          </button>
        </div>
      </header>
      <div className="workspace" id="top">
        <aside className="editor-panel">
          <div className="editor-heading">
            <div className="eyebrow">
              <span className="eyebrow-dot" /> RESUME BUILDER
            </div>
            <h1>
              Make it <span>you.</span>
            </h1>
            <p>
              A great next step starts with a great story. Let's tell yours.
            </p>
          </div>
          <div className="progress-card">
            <div className="progress-copy">
              <span>Resume completeness</span>
              <b>85%</b>
            </div>
            <div className="progress-track">
              <span />
            </div>
            <div className="progress-foot">
              <Icon name="spark" size={14} /> Looking good! Add a photo to reach
              100%.
            </div>
          </div>
          <div className="section-list">
            {sections.map((section) => (
              <section
                className={`editor-section ${open === section.id ? "section-open" : ""}`}
                key={section.id}
              >
                <button
                  className="section-trigger"
                  onClick={() => setOpen(open === section.id ? "" : section.id)}
                  aria-expanded={open === section.id}
                >
                  <span className="section-icon">
                    <Icon name={section.icon} size={17} />
                  </span>
                  <span className="section-title-wrap">
                    <strong>{section.title}</strong>
                    <small>{section.hint}</small>
                  </span>
                  {section.list ? (
                    <span className="item-count">{cv[section.id].length}</span>
                  ) : (
                    <span className="section-check">
                      <Icon name="check" size={13} />
                    </span>
                  )}
                  <span className="section-chevron">
                    <Icon name="chevron" size={17} />
                  </span>
                </button>
                {open === section.id && (
                  <div className="section-content">
                    {renderForm(section.id)}
                  </div>
                )}
              </section>
            ))}
          </div>
          <button
            className="back-link"
            onClick={() => notify("Your resume is saved on this device")}
          >
            <Icon name="back" size={16} /> Back to all resumes
          </button>
          <div className="editor-foot">
            <span>Made for your next chapter</span>
            <span className="foot-star">✳</span>
          </div>
        </aside>
        <CvPreview cv={cv} />
      </div>
      {toast && (
        <div role="status" className="toast">
          <Icon name="check" size={16} />
          {toast}
        </div>
      )}
    </main>
  );
}
