import React from 'react'
import ContactForm from "@/components/ContactForm";
function page() {
  return (
   <>
   
    <section id="contact-section">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="slbl">Get In Touch</span>
          <h2 className="stitle">
            ارتباط <span>باما</span>
          </h2>
          <div className="sline"></div>
          <p className="sdesc mx-auto" style={{ maxWidth: "480px" }}>
            آیا سوال یا بازخوردی دارید، یا می‌خواهید برای یک رویداد ویژه برنامه‌ریزی کنید؟ مشتاقیم نظرات شما را بشنویم.
          </p>
        </div>

        <div className="row g-4">
          {/* کارت اطلاعات تماس */}
          <div className="col-lg-4" data-aos="fade-right">
            <div className="ctdark">
              <h4>بیایید صحبت کنیم</h4>
              <p className="ctsub">
                ما معمولاً در ساعات کاری، ظرف ۲ ساعت پاسخ می‌دهیم.
              </p>

              <div className="ctitem">
                <div className="cticon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="ctinfo">
                  <strong>آدرس</strong>
                  <span>
                    اصفهان
                    <br />
                    شیراز
                  </span>
                </div>
              </div>

              <div className="ctitem">
                <div className="cticon">
                  <i className="fas fa-phone-alt"></i>
                </div>
                <div className="ctinfo">
                  <strong>تلفن</strong>
                  <span>09366124617</span>
                </div>
              </div>

              <div className="ctitem">
                <div className="cticon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="ctinfo">
                  <strong>Email</strong>
                  <span>ErfanBahrami12@gmail.com</span>
                </div>
              </div>

              <div className="ctitem">
                <div className="cticon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="ctinfo">
                  <strong>ساعات کاری</strong>
                  <span>شنبه تا جمعه - 9 صپح الی 11 شب</span>
                </div>
              </div>

              <div className="ctsocrow">
                <a href="#">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>

          {/* فرم تماس */}
          <div className="col-lg-8" data-aos="fade-left">
            <div className="fcard">
              {/* <div className="row g-3">
                <div className="col-sm-6">
                  <label className="flbl">نام *</label>
                  <input
                    type="text"
                    className="fctrl"
                    placeholder="Eran"
                  />
                </div>
                <div className="col-sm-6">
                  <label className="flbl">آدرس ایمیل *</label>
                  <input
                    type="email"
                    className="fctrl"
                    placeholder="you@email.com"
                  />
                </div>
                <div className="col-sm-6">
                  <label className="flbl">شماره تماس</label>
                  <input
                    type="tel"
                    className="fctrl"
                    placeholder="+98"
                  />
                </div>
                <div className="col-sm-6">
                  <label className="flbl">موضوع *</label>
                  <select className="fctrl">
                    <option>پرسش کلی </option>
                    <option> تهیه و تدارک غذا</option>
                    <option>بازخورد</option>
                    <option>مشارکت</option>
                    <option>رسانه &amp; مطبوعات</option>
                  </select>
                </div>
                <div className="col-12">
                  <label className="flbl">پیام *</label>
                  <textarea
                    className="fctrl"
                    rows={5}
                    placeholder="Write your message here..."
                  ></textarea>
                </div>
                <div className="col-12">
                  <button className="btn-red" id="ctcBtn">
                    <i className="fas fa-paper-plane"></i>ارسال پیام
                  </button>
                </div>
              </div>

              <div className="sucmsg" id="ctcOk">
                <i className="fas fa-check-circle"></i>
                <p>پیام ارسال شد ! در عرض 2 ساعت پاسخ میدهیم</p>
              </div> */}
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  
   </>
  )
}

export default page