import { useState } from "react";
import { useDispatch } from "react-redux";
import { Plus, Trash2, X } from "lucide-react";
import type { AppDispatch } from "../store";
import { addProduct, removeProduct } from "../store/ordersSlice";
import type { Order } from "../types";

export default function OrderDetails({
  order,
  onClose,
  className = "",
  showClose = true,
}: {
  order: Order;
  onClose?: () => void;
  className?: string;
  showClose?: boolean;
}) {
  const dispatch = useDispatch<AppDispatch>();

  const [isAdding, setIsAdding] = useState(false);
  const [productName, setProductName] = useState("");
  const [serial, setSerial] = useState("");

  const handleAddProduct = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const template = order.products[0];

    if (!template) return;

    dispatch(
      addProduct({
        orderId: order.id,
        product: {
          ...template,
          id: Date.now(),
          name: productName.trim(),
          serial: serial.trim(),
        },
      }),
    );

    setProductName("");
    setSerial("");
    setIsAdding(false);
  };

  return (
    <section
      className={`details ${className}`.trim()}
      aria-label="Детали прихода"
    >
      {/* Header */}
      <div className="details-header">
        <div className="details-header__content">
          <span className="details-header__label">Приход</span>
          <h2>{order.name}</h2>
        </div>

        {showClose && onClose && (
          <button
            className="modal-close"
            onClick={onClose}
            type="button"
            aria-label="Закрыть"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Add product */}
      <div className="details-actions">
        <button
          className={`add-product ${isAdding ? "add-product--active" : ""}`}
          onClick={() => setIsAdding((value) => !value)}
          type="button"
        >
          <Plus size={17} />
          <span>Добавить продукт</span>
        </button>
      </div>

      {/* Add product form */}
      {isAdding && (
        <form className="add-product-form" onSubmit={handleAddProduct}>
          <div className="form-field">
            <label htmlFor="product-name">Название продукта</label>
            <input
              id="product-name"
              value={productName}
              onChange={(event) => setProductName(event.target.value)}
              placeholder="Например, iPhone 15"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="product-serial">Серийный номер</label>
            <input
              id="product-serial"
              value={serial}
              onChange={(event) => setSerial(event.target.value)}
              placeholder="Введите серийный номер"
              required
            />
          </div>

          <button className="button button--add" type="submit">
            Сохранить
          </button>
        </form>
      )}

      {/* Products */}
      <div className="details-products">
        <div className="details-products__header">
          <span>Продукты</span>
          <span className="products-count">{order.products.length}</span>
        </div>

        <div className="products-list">
          {order.products.slice(0, 6).map((product) => {
            const isAvailable = product.status === "Свободен";

            return (
              <div className="product-row" key={product.id}>
                <div
                  className={`status-dot ${
                    isAvailable ? "status-dot--available" : "status-dot--repair"
                  }`}
                />

                <div className="product-image">
                  <img src={product.image} alt="" />
                </div>

                <div className="product-info">
                  <span className="product-name">{product.name}</span>
                  <span className="product-serial">{product.serial}</span>
                </div>

                <span
                  className={`product-status ${
                    isAvailable
                      ? "product-status--available"
                      : "product-status--repair"
                  }`}
                >
                  {product.status}
                </span>

                <button
                  className="icon-button"
                  onClick={() =>
                    dispatch(
                      removeProduct({
                        orderId: order.id,
                        productId: product.id,
                      }),
                    )
                  }
                  type="button"
                  aria-label={`Удалить ${product.name}`}
                  title="Удалить продукт"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
