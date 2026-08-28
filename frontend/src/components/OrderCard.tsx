import { ChevronRight, List, Trash2 } from "lucide-react";
import type { Order } from "../types";

export default function OrderCard({
  order,
  onSelect,
  onDelete,
  selected = false,
}: {
  order: Order;
  onSelect: () => void;
  onDelete?: () => void;
  selected?: boolean;
}) {
  const totals = order.products.reduce(
    (sum, product) => ({
      usd: sum.usd + product.priceUsd,
      uah: sum.uah + product.priceUah,
    }),
    { usd: 0, uah: 0 },
  );

  return (
    <article
      className={selected ? "order-card order-card--selected" : "order-card"}
      onClick={onSelect}
    >
      <button className="order-card__name" type="button" onClick={onSelect}>
        {order.name}
      </button>
      <div className="order-card__count">
        <span className="icon-circle">
          <List size={22} />
        </span>
        <b>{order.products.length}</b>
        <small>продукт{order.products.length === 1 ? "" : "а"}</small>
      </div>
      <div className="order-card__date">
        <small>{order.createdShort}</small>
        {order.created}
      </div>
      <div className="order-card__price">
        <small>{totals.usd.toLocaleString("ru-RU", { maximumFractionDigits: 2 })} $</small>
        <span>{totals.uah.toLocaleString("ru-RU", { maximumFractionDigits: 2 })} UAH</span>
      </div>
      {onDelete && (
        <button
          className="icon-button order-card__delete"
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onDelete();
          }}
          aria-label={`Удалить ${order.name}`}
          title="Удалить приход"
        >
          <Trash2 size={15} />
        </button>
      )}
      <span className="order-card__hover-arrow" aria-hidden="true">
        <ChevronRight size={22} />
      </span>
    </article>
  );
}
