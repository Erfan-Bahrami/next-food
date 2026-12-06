"use client"
import React from 'react'
import { useState } from "react";
import type { Products } from '../../type/products'

type Props = {
    product: Products | null,
    onClose: () => void
}
function menupop({product , onClose}: Props) {
     if (!product) return null;
     const [quentity , setQuantity] = useState(1)
     const totalPrice = product.price * quentity
  return (
    <>
   
    <div id="menuPop" className='open'>
      <div className="mpbox">
        <button className="mpclose" id="mpClose" type='button' onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>
        <div className="mpimg">
          <img id="mpImg" src={product.image} alt="" />
        </div>
        <div className="mpbody">
          <div id="mpCat">{product.name}</div>
          <div id="mpTitle">{product.title}</div>
          <div id="mpStars">
            <i className='fas fa-star'></i>
              <i className='fas fa-star'></i>
                <i className='fas fa-star'></i>
                  <i className='fas fa-star'></i>
                    <i className='fas fa-star'></i>
                    <span style={{ color: "#bbb", fontSize: ".78rem" }}> {product.score} ({product.rating} reviews)</span>   
          </div>
          <div id="mpDesc">{product.basketdiscription}</div>
          <div id="mpPrice">${totalPrice}
           {product.discount ? (
  <small
    style={{
      color: "#ccc",
      textDecoration: "line-through",
      marginLeft: "8px",
      fontSize: "1rem",
    }}
  >
    {product.discount}
  </small>
) : (
  ""
)}
          </div>
          <div className="mpmeta" id="mpMeta">
            <div className='mpm'>
                <div className='mpmv'>{product.cal}</div>
                <div className='mpml'>Calories</div>
            </div>
             <div className='mpm'>
                <div className='mpmv'>{product.time}</div>
                <div className='mpml'>Prep Time</div>
             </div>
              <div className='mpm'>
                <div className='mpmv'>{product.point}</div>
                <div className='mpml'>Rating</div>
              </div>
          </div>
          
          <div className="mpqty">
            <button className="mpqbtn" id="mpMinus" onClick={() => setQuantity(prev => Math.max(1 , prev - 1))}>
              -
            </button>
            <span className="mpqnum" id="mpQnum">
             {quentity}
            </span>
            <button className="mpqbtn" id="mpPlus" onClick={() => setQuantity(prev => prev + 1)}>
              +
            </button>
            <span
              style={{ fontSize: ".82rem", color: "#aaa", marginLeft: "9px" }}
            >
              portion
            </span>
          </div>
          <div className="mptags" id="mpTags"></div>
          <button className="mpaddcart" id="mpAddCart">
            <i className="fas fa-shopping-cart"></i>Add to Cart
          </button>
        </div>
      </div>
    </div>
 
    </>
  )
}

export default menupop