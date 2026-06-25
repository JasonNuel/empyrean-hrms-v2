type Props = {
  status: string;
};

export default function StatusBadge({ status }: Props) {

  const className = status
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <span className={`status-badge ${className}`}>
      {status}
    </span>
  );
}