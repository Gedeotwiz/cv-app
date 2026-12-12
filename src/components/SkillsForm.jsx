import Icon from "./Icon";
import "../styles/SkillsForm.css";

export default function SkillsForm({ value, onChange, onSave }) {
  return (
    <div className="form-grid skills-form">
      <label className="field field-wide">
        <span>Skills</span>
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          rows="4"
          placeholder="Add skills separated by commas"
        />
      </label>
      <p className="field-help">
        Separate each skill with a comma. They'll appear as tags on your resume.
      </p>
      <button className="button button-primary form-save" onClick={onSave}>
        Save skills <Icon name="check" size={15} />
      </button>
    </div>
  );
}
