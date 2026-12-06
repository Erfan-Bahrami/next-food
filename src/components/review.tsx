"use client"
import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import type { Revoiew } from '../../type/review';
import "swiper/css";
import "swiper/css/pagination";

type Prop = {
    review: Revoiew[]
}
function review({review} : Prop) {
  return (
    <>
     <section id="testimonials">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="slbl">آنچه مردم می‌گویند</span>
          <h2 className="stitle">
           بازخورد   <span>مشتریان ما</span>
          </h2>
          <div className="sline"></div>
        </div>

        <Swiper  className="tesSwiper"
  modules={[Pagination, Autoplay]}
  pagination={{ clickable: true }}
  autoplay={{
    delay: 4000,
    disableOnInteraction: false,
  }}
  loop={true}
  spaceBetween={30}
  slidesPerView={3}
  data-aos="fade-up">
          
            {/* نظر ۱ */}
            {
                review.map((item) => (
                    <SwiperSlide>
              <div key={item.id} className="tescard">
                <div className="tesq">"</div>
                <div className="tess">
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                  <i className="fas fa-star"></i>
                </div>
                <p className="testxt">
                 {item.text}
                </p>
                <div className="tesauth">
                  <img src={item.img} alt="" />
                  <div>
                    <div className="tesnm">{item.name}</div>
                    <div className="tesrl">{item.rule}</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
                ))
            }
            

          {/* <div
            className="swiper-pagination mt-4"
            style={{ position: "static" }}
          ></div> */}
        </Swiper>
      </div>
    </section>
    </>
  )
}

export default review