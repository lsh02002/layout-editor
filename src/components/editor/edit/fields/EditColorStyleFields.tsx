type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onApply: () => void;
  colClassName?: string;
};

function EditColorStyleFields({
  label,
  value,
  onChange,
  onApply,
  colClassName = "col-md-6",
}: Props) {
  return (
    <div className={colClassName}>
      <label className="form-label">{label}</label>

      <div className="input-group input-group-sm">
        <input
          type="color"
          className="form-control form-control-color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : "#000000"}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onApply}
        />

        <input
          type="text"
          className="form-control"
          value={value}
          placeholder="#000000"
          onChange={(event) => onChange(event.target.value)}
          onBlur={onApply}
        />
      </div>
    </div>
  );
}

export default EditColorStyleFields;
