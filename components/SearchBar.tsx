type SearchBarProps = {
  placeholder?: string;
};

export default function SearchBar({
  placeholder = "Search..."
}: SearchBarProps) {
  return (
    <input
      className="search-input"
      placeholder={placeholder}
    />
  );
}