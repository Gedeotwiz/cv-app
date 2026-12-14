import Field from "./Field";
import Icon from "./Icon";
import "../styles/EducationForm.css";

export default function EducationForm({
  items,
  onChange,
  onAdd,
  onRemove,
  onSave,
}) {
  return (
    <div className="education-form">
      {items.map((item, index) => (
        <div className="item-form" key={`edu-${index}`}>
          <div className="item-form-heading">
            <span>Education {String(index + 1).padStart(2, "0")}</span>
            {items.length > 1 && (
              <button
                className="icon-button danger"
                aria-label="Remove education"
                onClick={() => onRemove(index)}
              >
                <Icon name="trash" size={15} />
              </button>
            )}
          </div>
          <div className="form-grid">
            <Field
              label="School / university"
              value={item.school}
              onChange={(v) => onChange(index, "school", v)}
              placeholder="Institution name"
            />
            <Field
              label="Degree / field of study"
              value={item.degree}
              onChange={(v) => onChange(index, "degree", v)}
              placeholder="e.g. B.A. Graphic Design"
            />
            <Field
              label="Dates"
              value={item.dates}
              onChange={(v) => onChange(index, "dates", v)}
              placeholder="2019 — 2023"
            />
            <Field
              label="Location"
              value={item.place}
              onChange={(v) => onChange(index, "place", v)}
              placeholder="City, Country"
            />
          </div>
        </div>
      ))}
      <button className="add-button" onClick={onAdd}>
        <Icon name="plus" size={16} /> Add education
      </button>
      <button className="button button-primary form-save" onClick={onSave}>
        Save education <Icon name="check" size={15} />
      </button>
    </div>
  );
}
