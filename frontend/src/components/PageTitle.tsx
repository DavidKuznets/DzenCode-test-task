import { Plus } from "lucide-react";

export default function PageTitle({
  title,
  count,
}: {
  title: string;
  count: number;
}) {
  return (
    <div className="page-title">
      <button className="add-button" aria-label="Добавить">
        <Plus />
      </button>
      <h1>
        {title} <span>/ {count}</span>
      </h1>
    </div>
  );
}
