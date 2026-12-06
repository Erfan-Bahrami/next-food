import api from '@/lib/api'
import React from 'react'
import type { Chef } from '../../../../type/chef'
import Link from 'next/link'
async function page() {

  const GetChef = async (): Promise<Chef[]> => {
    const res = await fetch( `${process.env.JSON_SERVER_URL}/chef` , {
      next: {
        revalidate: 60,
      }
    })
    return res.json()
  }
  const chef = await GetChef()
  return (
    <>
   
    <section id="chefs">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="slbl">تیم آشپزی</span>
          <h2 className="stitle">
           با <span>سرآشپزهای</span> متخصص ما آشنا شوید 
          </h2>
          <div className="sline"></div>
        </div>

        <div className="row g-4">
          {/* سرآشپز ۱ */}
          {
            chef.map((chef) => (
              <div
              key={chef.id}
            className="col-sm-6 col-lg-3"
            data-aos="fade-up"
            data-aos-delay="0"
          >
            <div className="chcard">
              <div className="chimg">
                <img src={chef.img} alt="" />
                <div className="chsoc">
                  <a href="#">
                    <i className="fab fa-instagram"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-facebook-f"></i>
                  </a>
                  <a href="#">
                    <i className="fab fa-twitter"></i>
                  </a>
                </div>
              </div>
              <div className="chbody">
                <div className="chnm">{chef.name}</div>
                <div className="chrole">{chef.job}</div>
                <div className="chexp">{chef.exprience} سال تجربه</div>
              </div>
            </div>
          </div>
            ))
          }

        </div>
      </div>
    </section>

   
    <section id="hours">
      <div className="hrsbg"></div>
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="slbl" style={{ color: "#a5d6bc" }}>
            Opening Hours
          </span>
          <h2 className="stitle" style={{ color: "#fff" }}>
           ما باز هستیم <span style={{ color: "var(--secondary)" }}>برای شما</span>
          </h2>
          <div className="sline"></div>
        </div>

        <div className="row g-4 align-items-start">
          {/* کارت ساعات کاری */}
          <div className="col-lg-5" data-aos="fade-right">
            <div className="hrscard">
              <div className="hrsrow">
                <span className="hrsday">
                  <i
                    className="fas fa-calendar-day me-2"
                    style={{ color: "var(--secondary)" }}
                  ></i>
                  دوشنبه - سه‌شنبه
                </span>
                <div className="d-flex align-items-center gap-2">
                  <div className="hdot off"></div>
                  <span className="hrstime" style={{ color: "#ff6b6b" }}>
                    بسته است
                  </span>
                </div>
              </div>

              <div className="hrsrow">
                <span className="hrsday">
                  <i
                    className="fas fa-calendar-day me-2"
                    style={{ color: "var(--secondary)" }}
                  ></i>
                 چهارشنبه - پنج‌شنبه
                </span>
                <div className="d-flex align-items-center gap-2">
                  <div className="hdot on"></div>
                  <span className="hrstime">09:00 AM - 10:00 PM</span>
                </div>
              </div>

              <div className="hrsrow">
                <span className="hrsday">
                  <i
                    className="fas fa-calendar-day me-2"
                    style={{ color: "var(--secondary)" }}
                  ></i>
                  جمعه
                </span>
                <div className="d-flex align-items-center gap-2">
                  <div className="hdot on"></div>
                  <span className="hrstime">09:00 AM - 11:00 PM</span>
                </div>
              </div>

              <div className="hrsrow">
                <span className="hrsday">
                  <i
                    className="fas fa-calendar-day me-2"
                    style={{ color: "var(--secondary)" }}
                  ></i>
                 شنبه
                </span>
                <div className="d-flex align-items-center gap-2">
                  <div className="hdot on"></div>
                  <span className="hrstime">10:00 AM - 11:30 PM</span>
                </div>
              </div>

              <div className="hrsrow">
                <span className="hrsday">
                  <i
                    className="fas fa-calendar-day me-2"
                    style={{ color: "var(--secondary)" }}
                  ></i>
                  یکشنبه
                </span>
                <div className="d-flex align-items-center gap-2">
                  <div className="hdot on"></div>
                  <span className="hrstime">11:00 AM - 09:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* کارت سفارش آنلاین */}
          <div className="col-lg-3" data-aos="zoom-in">
            <div className="hrscta">
              <i
                className="fas fa-truck-fast fa-2x mb-3"
                style={{ color: "rgba(255,255,255,.8)" }}
              ></i>
              <h4>سفارش آنلاین</h4>
              <p>غذای گرم را در ۲۵ دقیقه تحویل بگیرید</p>
              <Link href="/menu" className="btnw">
               الان سفارش دهید
              </Link>
            </div>
          </div>

          {/* کارت آدرس */}
          <div className="col-lg-4" data-aos="fade-left">
            <div className="hrscard">
              <h5
                style={{
                  color: "#fff",
                  marginBottom: "18px",
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: ".95rem",
                  fontWeight: 700,
                }}
              >
                <i
                  className="fas fa-map-marker-alt me-2 "
                  style={{ color: "var(--secondary)" } }
                ></i> 
                ما را پیدا کنید
              </h5>

              <div className="hrsrow">
                <span className="hrsday">
                  <i
                    className="fas fa-location-dot me-2"
                    style={{ color: "var(--secondary)" }}
                  ></i>
                 آدرس ها
                </span>
                <span className="hrstime" style={{ fontSize: ".8rem" }}>
                 اصفهان - شیراز
                </span>
              </div>

              <div className="hrsrow">
                <span className="hrsday">
                  <i
                    className="fas fa-phone me-2"
                    style={{ color: "var(--secondary)" }}
                  ></i>
                تلفن
                </span>
                <span className="hrstime" style={{ fontSize: ".8rem" }}>
                09366124617
                </span>
              </div>

              <div className="hrsrow">
                <span className="hrsday">
                  <i
                    className="fas fa-envelope me-2"
                    style={{ color: "var(--secondary)" }}
                  ></i>
                 ایمیل
                </span>
                <span className="hrstime" style={{ fontSize: ".8rem" }}>
                  ٍErfanbahrami12@gmail.com
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    </>
  )
}

export default page