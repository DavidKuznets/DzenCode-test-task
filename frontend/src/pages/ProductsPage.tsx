import { useMemo, useState } from "react";
import PageTitle from "../components/PageTitle";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

export default function ProductsPage() {
  const products = useSelector((state: RootState) =>
    state.orders.items.flatMap((order) => order.products),
  );
  const [type, setType] = useState("Все типы");
  const filtered = useMemo(
    () =>
      type === "Все типы"
        ? products
        : products.filter((product) => product.type === type),
    [products, type],
  );
  const productTypes = [...new Set(products.map((product) => product.type))];
  return (
    <>
      <PageTitle title="Продукты" count={filtered.length} />
      <div className="filters">
        <label>
          Тип:{" "}
          <select
            value={type}
            onChange={(event) => setType(event.target.value)}
          >
            <option>Все типы</option>
            {productTypes.map((productType) => (
              <option key={productType}>{productType}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="products-table">
        {filtered.map((product) => (
          <div className="product-table-row" key={product.id}>
            <span
              className={`status-dot ${product.status === "Свободен" ? "status-dot--available" : "status-dot--repair"}`}
            />
            <img src={product.image} alt="" />
            <div className="product-table-row__name">
              <u>{product.name}</u>
              <small>{product.serial}</small>
            </div>
            <span
              className={`product-status ${product.status === "Свободен" ? "product-status--available" : "product-status--repair"}`}
            >
              {product.status}
            </span>
            <span className="product-table-row__warranty">
              <small>c {product.warrantyFrom}</small>
              <b>по {product.warranty}</b>
            </span>
            <span>{product.condition}</span>
            <span>
              {product.priceUsd.toLocaleString("ru-RU")} $<br />
              {product.priceUah.toLocaleString("ru-RU")} UAH
            </span>
            <span className="product-table-row__type">{product.type}</span>
            <u>Приход #{product.orderId}</u>
          </div>
        ))}
      </div>
    </>
  );
}
