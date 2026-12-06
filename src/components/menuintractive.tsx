"use client";

import { useState } from "react";
import { Category, Products } from "../../type/products";
import Menupageitem from "./menupageitem";
import Menupop from "./menupop";
type Props = {
  categorys: Category[];
  products: Products[];
};

export default function MenuInteractive({ categorys, products }: Props) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct , setSelectedProduct] = useState<Products | null>(null)


  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  return (
    <>
      {/* Filter Buttons */}
      <div className="text-center mb-4" data-aos="fade-up">
        {categorys.map((category) => (
          <Menupageitem
            key={category.id}
            categoty={category}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
          />
        ))}
      </div>

      {/* Product Cards */}
      <div className="row g-4" id="mgrid">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="col-sm-6 col-lg-4 mwrap"
            data-aos="fade-up"
            onClick={() => setSelectedProduct(product)}
          >
            <div className="mcard">
              <div className="mimg">
                <img src={product.image} alt={product.title} />

                <div className="mbdg hot">
                  <i className="fas fa-star"></i> {product.property}
                </div>

                <div className="mhrt">
                  <i className="far fa-heart"></i>
                </div>
              </div>

              <div className="mbody">
                <div className="mcat">{product.name}</div>
                <div className="mtit">{product.title}</div>

                <div className="mdesc">
                  {product.description}
                </div>

                <div className="mfoot">
                  <div>
                    <div className="mprice">
                      ${product.price}
                      {product.discount ? (
                        <small>${product.discount}</small>
                      ) : null}
                    </div>

                    <div className="mstars">
                      <i className="fas fa-star"></i>{" "}
                      <span style={{ color: "#bbb", fontSize: ".7rem" }}>
                        {product.rating}
                      </span>
                    </div>
                  </div>

                  <button className="madd" title="View Details" >
                    <i className="fas fa-plus"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
        ))}
       
      </div>
       <Menupop product={selectedProduct}
      onClose={() => setSelectedProduct(null)}/>
    </>
  );
}