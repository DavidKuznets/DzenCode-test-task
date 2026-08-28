import { useDispatch } from "react-redux";
import { Trash2, X } from "lucide-react";
import type { AppDispatch } from "../store";
import { removeOrder } from "../store/ordersSlice";
import type { Order } from "../types";

export default function DeleteOrderModal({
  order,
  onClose,
}: {
  order: Order;
  onClose: () => void;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const confirmDelete = async () => {
    await dispatch(removeOrder(order.id));
    onClose();
  };
  return (
    <div className="modal-backdrop">
      <section
        className="delete-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-title"
      >
        <button className="modal-close" onClick={onClose} aria-label="Закрыть">
          <X />
        </button>
        <h2 id="delete-title">Вы уверены, что хотите удалить этот приход?</h2>
        <div className="delete-modal__product">
          <span className="status-dot" />
          <img src={order.products[0]?.image} alt="" />
          <div>
            <u>{order.products[0]?.name}</u>
            <small>{order.products[0]?.serial}</small>
          </div>
        </div>
        <footer>
          <button className="button button--ghost" onClick={onClose}>
            Отменить
          </button>
          <button className="button button--danger" onClick={confirmDelete}>
            <Trash2 size={14} /> Удалить
          </button>
        </footer>
      </section>
    </div>
  );
}
