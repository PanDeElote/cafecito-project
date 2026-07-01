import Input from "../Input";
import "./Search.css";

export default function Search({
  value = "",
  onChange,
  placeholder = "Search...",
  label,
  disabled = false,
  className = "",
}) {
  const handleChange = (event) => {
    onChange?.(event.target.value);
  };

  return (
    <section
      className={`search ${className}`.trim()}
      role="search"
      aria-label={label || "Search"}
    >
      <Input
        type="search"
        label={label}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
      />
    </section>
  );
}