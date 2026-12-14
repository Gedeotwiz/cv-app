import Field from "./Field";
import Icon from "./Icon";
import "../styles/ExperienceForm.css";

export default function ExperienceForm({
  items,
  onChange,
  onAdd,
  onRemove,
  onSave,
}) {
  return (
    <div className="experience-form">
      {items.map((item, index) => (
        <div className="item-form" key={`exp-${index}`}>
          <div className="item-form-heading">
            <span>Experience {String(index + 1).padStart(2, "0")}</span>
            {items.length > 1 && (
              <button
                className="icon-button danger"
                aria-label="Remove experience"
                onClick={() => onRemove(index)}
              >
                <Icon name="trash" size={15} />
              </button>
            )}
          </div>
          <div className="form-grid">
            <Field
              label="Company"
              value={item.company}
              onChange={(v) => onChange(index, "company", v)}
              placeholder="Company name"
            />
            <Field
              label="Position title"
              value={item.role}
              onChange={(v) => onChange(index, "role", v)}
              placeholder="Your role"
            />
            <Field
              label="Dates"
              value={item.dates}
              onChange={(v) => onChange(index, "dates", v)}
              placeholder="2020 — Present"
            />
            <Field
              label="Location"
              value={item.place}
              onChange={(v) => onChange(index, "place", v)}
              placeholder="City, Country"
            />
            <label className="field field-wide">
              <span>Responsibilities & impact</span>
              <textarea
                value={item.description}
                onChange={(event) =>
                  onChange(index, "description", event.target.value)
                }
                rows="3"
                placeholder="What did you accomplish in this role?"
              />
            </label>
          </div>
        </div>
      ))}
      <button className="add-button" onClick={onAdd}>
        <Icon name="plus" size={16} /> Add experience
      </button>
      <button className="button button-primary form-save" onClick={onSave}>
        Save experience <Icon name="check" size={15} />
      </button>
    </div>
  );
}
