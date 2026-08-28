import { useState } from "react";
import { useSelector } from "react-redux";
import PageTitle from "../components/PageTitle";
import OrderCard from "../components/OrderCard";
import OrderDetails from "../components/OrderDetails";
import DeleteOrderModal from "../components/DeleteOrderModal";
import type { RootState } from "../store";
import type { Order } from "../types";

export default function OrdersPage() {
  const orders = useSelector((state: RootState) => state.orders.items);
  const [selected, setSelected] = useState<Order | null>(null);
  const [deleting, setDeleting] = useState<Order | null>(null);
  return (
    <>
      <div className={selected ? "orders-page orders-page--with-details" : "orders-page"}>
        <PageTitle title="Приходы" count={orders.length} />
        <div className="orders-list">
          {orders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onSelect={() => setSelected(order)}
              onDelete={() => setDeleting(order)}
              selected={selected?.id === order.id}
            />
          ))}
        </div>
        {selected && (
          <OrderDetails order={selected} onClose={() => setSelected(null)} />
        )}
      </div>
      {deleting && (
        <DeleteOrderModal order={deleting} onClose={() => setDeleting(null)} />
      )}
    </>
  );
}
