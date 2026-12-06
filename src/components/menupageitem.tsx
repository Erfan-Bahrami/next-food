"use client";

import { Category } from "../../type/products";

type Props = {
  categoty: Category;
  activeCategory: string;
  setActiveCategory: (filter: string) => void;
};

export default function Menupageitem({
  categoty,
  activeCategory,
  setActiveCategory,
}: Props) {
  return (
    <button
      className={`filtbtn ${
        activeCategory === categoty.filter ? "active" : ""
      }`}
      onClick={() => setActiveCategory(categoty.filter)}
    >
      {categoty.title}
    </button>
  );
}