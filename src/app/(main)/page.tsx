import Image from "next/image";
import styles from "./../page.module.css";
import Link from "next/link";
import type { MainCategory } from "../../../type/products";
import api from "@/lib/api";

export default async function Home() {

  const getCategory = async (): Promise<MainCategory[]> => {
    const res = await api.get<MainCategory[]>("/maincategories")
    return res.data
  }
  const mainCategories = await getCategory()
  return (
    <div className={styles.page}>
      <main className={styles.main}>
      

    <>
      <section id="hero">
        <div className="hs hs1"></div>
        <div className="hs hs2"></div>
        <div className="hbgtxt">FOOD</div>

        <div className="container">
          <div
            className="row align-items-center g-5"
            style={{ minHeight: "88vh" }}
          >
            {/* ستون متن */}
            <div className="col-lg-6">
              <div className="hbadge">
                <div className="hbi">
                  <i className="fas fa-star"></i>
                </div>
                <span>#1 رستوران فست‌فود دارای رتبه‌بندی در اصفهان</span>
              </div>

              <h1 className="htitle">
              فست فود <span className="hl"> خوشمزه </span>
                <br />
                برای همه لحظه ها
              </h1>

              <p className="hdesc">
                طعم‌های جسورانه‌ای را تجربه کنید که با استفاده از مواد اولیه‌ی ممتاز خلق شده‌اند. از برگرهای ترد گرفته تا پیتزاهای اعلا؛ هر لقمه، ماجراجویی‌ای است که ارزشِ لذت بردن را دارد.
              </p>

              <div className="d-flex flex-wrap gap-3 mb-2">
                <Link href={"/menu"} className="btn-red">
                  <i className="fas fa-utensils"></i>جستجو در منو
                </Link>

                {/* دکمه پلی ویدیو */}
                <a
                  href="https://www.youtube.com/watch?v=RXv_uIN6e-Y"
                  className="magnific_popup btn-play popup-youtube"
                >
                  <div className="pico">
                    <i className="fas fa-play"></i>
                  </div>
                  <span>داستان ما را ببینید</span>
                </a>
              </div>

              <div className="hstats d-flex gap-3 flex-wrap mt-4">
                <div className="hstat">
                  <span className="snum">
                    850<em>+</em>
                  </span>
                  <small>رضایت خریداران</small>
                </div>
                <div className="sdiv"></div>
                <div className="hstat">
                  <span className="snum">
                    120<em>+</em>
                  </span>
                  <small>آیتم های منو</small>
                </div>
                <div className="sdiv"></div>
                <div className="hstat">
                  <span className="snum">
                    15<em>+</em>
                  </span>
                  <small>آشپز متخصص</small>
                </div>
                <div className="sdiv"></div>
                <div className="hstat">
                  <span className="snum">
                    12<em>yr</em>
                  </span>
                  <small>تجربه</small>
                </div>
              </div>
            </div>

            {/* ستون تصویر */}
            <div className="col-lg-6">
              <div style={{ position: "relative", textAlign: "center" }}>
                <div className="hcircle">
                  <img src="img/banner-img.jpg" alt="Burger" />
                </div>

                <div className="fcard fc1">
                  <div className="fcoi r">
                    <i className="fas fa-fire"></i>
                  </div>
                  <div>
                    <span className="fcnum">پیشنهاد داغ</span>
                    <span className="fcsm">30% تخفیف امروز </span>
                  </div>
                </div>

                <div className="fcard fc2">
                  <div className="fcoi y">
                    <i className="fas fa-star"></i>
                  </div>
                  <div>
                    <span className="fcnum">4.9/5</span>
                    <span className="fcsm">2k+ نظرات </span>
                  </div>
                </div>

                <div className="fcard fc3">
                  <div className="fcoi g">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div>
                    <span className="fcnum">20 دقیقه</span>
                    <span className="fcsm">ارسال سریع</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* مارکی (Marquee) */}
      
      <div className="mqsec">
        <div className="mqtrack">
          <div className="mqitem">
            <i className="fas fa-circle"></i>مرغ سوخاری ترد
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>برگرهای ممتاز
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>پیتزاهای دست‌ساز
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>رول‌ها و لقمه‌های تازه
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>سیب زمینی سرخ شده ترد شده
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>شیک‌های بستنی
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>ساندویچ‌های گریل‌شده
          </div>
          {/* تکرار برای افکت بی‌نهایت */}
           <div className="mqitem">
            <i className="fas fa-circle"></i>مرغ سوخاری ترد
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>برگرهای ممتاز
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>پیتزاهای دست‌ساز
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>رول‌ها و لقمه‌های تازه
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>سیب زمینی سرخ شده ترد شده
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>شیک‌های بستنی
          </div>
          <div className="mqitem">
            <i className="fas fa-circle"></i>ساندویچ‌های گریل‌شده
          </div>
        </div>
      </div>
    
    <section id="category">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="slbl">آنچه ارائه می‌دهیم</span>
          <h2 className="stitle">
           جستجو در <span>دسته بندی ها</span>
          </h2>
          <div className="sline"></div>
          <p className="sdesc mx-auto" style={{ maxWidth: "480px" }}>
           از برگرهای داغ و اشتهاآور گرفته تا غذاهای متنوع و خاص از سراسر جهان؛ غذای محبوب خود را در منوی ما پیدا کنید.
          </p>
        </div>

        <div className="row g-3 justify-content-center">
          
      {
        mainCategories.map((cat) => (
            <Link
            key={cat.id}
            href={"/menu"}
            className="col-6 col-sm-4 col-md-3 col-lg-2"
            data-aos="zoom-in"
            data-aos-delay="70"
          >
            <div className="catcard" data-filter="burgers">
              <img className="catimg" src={cat.image} alt="" />
              <div className="catnm">{cat.title}</div>
              <div className="catct">{cat.count} items</div>
            </div>
          </Link>
        ))
      }
    
        </div>
      </div>
    </section>
    </>

      </main>
    </div>
  );
}
