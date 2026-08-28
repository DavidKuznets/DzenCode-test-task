import { useMemo, useState } from "react";
import { ArrowDownUp, Search } from "lucide-react";
import PageTitle from "../components/PageTitle";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

export default function ProductsPage() {
  const products = useSelector((state: RootState) =>
    state.orders.items.flatMap((order) => order.products),
  );
  const [type, setType] = useState("Все типы");
  const [status, setStatus] = useState("Все статусы");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<"name" | "price">("name");
  const filtered = useMemo(
    () => products
      .filter((product) =>
        (type === "Все типы" || product.type === type)
        && (status === "Все статусы" || product.status === status)
        && `${product.name} ${product.serial}`.toLowerCase().includes(query.toLowerCase()),
      )
      .sort((first, second) =>
        sort === "price"
          ? second.priceUsd - first.priceUsd
          : first.name.localeCompare(second.name, "ru"),
      ),
    [products, query, sort, status, type],
  );
  const productTypes = [...new Set(products.map((product) => product.type))];
  return (
    <>
      <PageTitle title="Продукты" count={filtered.length} />
      <div className="filters">
        <label className="products-search">
          <Search size={15} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Поиск по названию или серийному номеру" aria-label="Поиск продуктов" />
        </label>
        <label>
          Тип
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
        <label>
          Статус
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>Все статусы</option>
            <option>Свободен</option>
            <option>В ремонте</option>
          </select>
        </label>
        <button className="products-sort" type="button" onClick={() => setSort((value) => value === "name" ? "price" : "name")}>
          <ArrowDownUp size={15} /> {sort === "name" ? "По названию" : "По цене"}
        </button>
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
        {filtered.length === 0 && <div className="empty-state">По заданным фильтрам продукты не найдены.</div>}
      </div>
    </>
  );
}
