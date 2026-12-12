import Field from "./Field";
import Icon from "./Icon";
import "../styles/PersonalInfoForm.css";

export default function PersonalInfoForm({ data, onChange, onSave }) {
  const fields = [
    ["Full name", "name", "Your name"],
    ["Professional title", "role", "e.g. Product designer"],
    ["Email address", "email", "you@example.com", "email"],
    ["Phone number", "phone", "+250 ..."],
    ["Location", "location", "City, Country"],
    ["Website / portfolio", "website", "yourwebsite.com"],
  ];
  return (
    <div className="form-grid personal-form">
      {fields.map(([label, key, placeholder, type]) => (
        <Field
          key={key}
          label={label}
          value={data[key]}
          type={type}
          placeholder={placeholder}
          onChange={(value) => onChange(key, value)}
        />
      ))}
      <label className="field field-wide">
        <span>Professional summary</span>
        <textarea
          value={data.summary}
          onChange={(event) => onChange("summary", event.target.value)}
          rows="4"
          placeholder="A few lines about what makes you great..."
        />
      </label>
      <button className="button button-primary form-save" onClick={onSave}>
        Save details <Icon name="check" size={15} />
      </button>
    </div>
  );
}
