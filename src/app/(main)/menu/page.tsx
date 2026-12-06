import api from '@/lib/api'
import { log } from 'console'
import React from 'react'
import { Category, Gallery, Products } from '../../../../type/products'
import Menupageitem from "../../../components/menupageitem"
 import MenuInteractive from "../../../components/menuintractive";
import Countdown from "@/components/countdown";
 import Galleryy from "../../../components/galleryy"
async function page() {

const getProducts = async(): Promise<Products[]> => {
   const res = await fetch(`${process.env.JSON_SERVER_URL}/products` , 
    {
      next: {
        revalidate: 60 ,
      }
    }
   )
   return res.json()
}
const products = await getProducts()

console.log(products)

const getCategory = async(): Promise<Category[]> => {
  const res = await fetch(  `${process.env.JSON_SERVER_URL}/categories`,  {
    next: {
      revalidate: 60 ,
    }
  })
  return res.json()
}

const categorys = await getCategory()
console.log(categorys);

const getgallery = async (): Promise<Gallery[]> => {
  const res = await fetch(`${process.env.JSON_SERVER_URL}/gallery` , {
    next: {
      revalidate: 60,
    }
  })
  return res.json()
}

const gallery = await getgallery()
  return (
   <>
 
    
      {/* بخش منو */}
     <section id="menu">
  <div className="container">

    <div className="text-center mb-5" data-aos="fade-up">
      <span className="slbl">چی درست میکنیم</span>
      <h2 className="stitle">
        منو <span>خوشمزه ما</span>
      </h2>
      <div className="sline"></div>
    </div>

    <MenuInteractive
      categorys={categorys}
      products={products}
    />

    <div className="text-center mt-5">
      <a href="#" className="btn-red">
        <i className="fas fa-th-large"></i> دیدن منو کامل
      </a>
    </div>

  </div>
</section>

      {/* مودال جزئیات منو */}
      <div id="menuPop">
        <div className="mpbox">
          <button className="mpclose" id="mpClose">
            <i className="fas fa-times"></i>
          </button>
          <div className="mpimg">
            <img id="mpImg" />
          </div>
          <div className="mpbody">
            <div id="mpCat"></div>
            <div id="mpTitle"></div>
            <div id="mpStars"></div>
            <div id="mpDesc"></div>
            <div id="mpPrice"></div>
            <div className="mpmeta" id="mpMeta"></div>
            <div className="mpqty">
              <button className="mpqbtn" id="mpMinus">
                -
              </button>
              <span className="mpqnum" id="mpQnum">
                1
              </span>
              <button className="mpqbtn" id="mpPlus">
                +
              </button>
              <span style={{ fontSize: ".82rem", color: "#aaa", marginLeft: "9px" }}>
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

      {/* پیشنهاد ویژه */}
      <section id="special">
        <div className="spbg"></div>
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="row align-items-center g-5">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="sptag">
                <i className="fas fa-bolt me-1"></i>Limited Time Offer
              </div>
              <h2 className="sptitle">
                گرفتن 30%  تخفیف
                <br />
                امضای ما
                <br />
                <span>برگر</span> گوشت
              </h2>
              <p className="spdesc">
                پیشنهاد ویژه آخر هفته ما را از دست ندهید؛ کمبوی برگر اختصاصی و برنده جایزه ما را به همراه سیب‌زمینی سرخ‌کرده‌ی پرملات و یک شیک ممتاز، با قیمتی استثنایی امتحان کنید.
              </p>
             <Countdown/>
              <a href="#menu" className="btn-red">
                <i className="fas fa-shopping-cart"></i>گرفتن پیشنهاد
              </a>
            </div>
            <div className="col-lg-6" data-aos="fade-left">
              <div className="spimgw">
                <div className="spglow"></div>
                <div className="sppbdg">
                  <span className="old">$24.99</span>
                  <span className="np">$17.49</span>
                </div>
                <img src="img/off-img.jpg" alt="Special Burger" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* گالری */}
      <section id="gallery">
        <div className="container">
          <div className="text-center mb-5" data-aos="fade-up">
            <span className="slbl">نمایش خوراکی‌ها</span>
            <h2 className="stitle">
             بیایید ببینیم <span>فست فودمان را</span>
            </h2>
            <div className="sline"></div>
          </div>
         <Galleryy gallery={gallery}/>
        </div>
      </section>

      {/* مودال گالری */}
   
    </>

   
  )
}

export default page