import { useState } from "react";
import { useSelector } from "react-redux";
import PageTitle from "../components/PageTitle";
import OrderCard from "../components/OrderCard";
import OrderDetails from "../components/OrderDetails";
import type { RootState } from "../store";
import { fallbackOrders } from "../store/ordersSlice";
import type { Order } from "../types";

export default function GroupsPage() {
  const orders = useSelector((state: RootState) => state.orders.items);
  const groupOrders = orders.length >= 4 ? orders : fallbackOrders;
  const [selectedId, setSelectedId] = useState(3);
  const selected =
    groupOrders.find((order) => order.id === selectedId) ?? groupOrders[2];

  return (
    <div className="group-page">
      <PageTitle title="Приходы" count={25} />
      <div className="group-layout">
        <div className="group-orders orders-list">
          {groupOrders.map((order: Order) => (
            <OrderCard
              key={order.id}
              order={order}
              selected={order.id === selected?.id}
              onSelect={() => setSelectedId(order.id)}
            />
          ))}
        </div>
        {selected && (
          <OrderDetails
            order={selected}
            className="group-details"
            showClose={false}
          />
        )}
      </div>
    </div>
  );
}
