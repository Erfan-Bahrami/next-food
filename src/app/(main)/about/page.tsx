import React from 'react'
import Link from 'next/link'

function page() {
  return (
    <>
    <section >
      <div className="container">
        <div className="row align-items-center g-5">
          {/* ستون تصاویر */}
          <div className="col-lg-5" data-aos="fade-right">
            <div className="astack">
              <div className="aexp">
                <span className="anum">12+</span>
                <small>
                 سال های
                  <br />
                 تجربه
                </small>
              </div>
              <div className="amain">
                <img src="img/about1.jpg" alt="Restaurant" />
              </div>
              <div className="asm">
                <img src="img/about2.jpg" alt="" />
              </div>
            </div>
          </div>

          {/* ستون متن */}
          <div className="col-lg-7" data-aos="fade-left">
            <span className="slbl">داستان ما</span>
            <h2 className="stitle text-start">
              شما را دعوت می‌کنیم بازدید کنید
              
             از  <span>رستوران</span> ما  
            </h2>
            <div className="sline lft"></div>
            <p className="sdesc mb-4">
              عرفان که در سال ۲۰۱۲ تأسیس شد، کار خود را به عنوان یک غذاخوری کوچک و دنج با رویایی بزرگ آغاز کرد: ارائه غذاهایی که مردم را گرد هم می‌آورد. امروز مفتخریم که هر هفته به هزاران مشتری راضی، با همان اشتیاقی خدمت‌رسانی می‌کنیم که از همان ابتدا الهام‌بخش ما بود.
            </p>

            <div className="mb-4">
              <div className="fti">
                <div className="ftico r">
                  <i className="fas fa-leaf"></i>
                </div>
                <div>
                  <h6>مواد اولیه ۱۰۰٪ تازه</h6>
                  <p>
                   ما مواد اولیه را به‌صورت محلی و پایدار تأمین می‌کنیم. تمامی اقلام، روزانه با دست و با دقت انتخاب می‌شوند تا از حداکثر تازگی برخوردار باشند.
                  </p>
                </div>
              </div>

              <div className="fti">
                <div className="ftico y">
                  <i className="fas fa-award"></i>
                </div>
                <div>
                  <h6>دستورپخت‌های برنده جایزه</h6>
                  <p>
                   دستورپخت‌های اختصاصی ما برای ۵ سال پیاپی، برنده جوایز ملی آشپزی شده‌اند.
                  </p>
                </div>
              </div>

              <div className="fti">
                <div className="ftico g">
                  <i className="fas fa-shipping-fast"></i>
                </div>
                <div>
                  <h6>تحویل فوق‌سریع</h6>
                  <p>
                    به‌صورت آنلاین سفارش دهید و غذای گرم و تازه را، با تضمین، در کمتر از ۲۵ دقیقه درب منزل تحویل بگیرید.
                  </p>
                </div>
              </div>
            </div>

            <Link href="/menu" className="btn-red">
              <i className="fas fa-book-open"></i>مشاهده منوی کامل
            </Link>
          </div>
        </div>
      </div>
    </section>

  
    <section id="history">
      <div className="container">
        <div className="text-center mb-5" data-aos="fade-up">
          <span className="slbl">سفر ما </span>
          <h2 className="stitle">
           تاریخچه <span>رستوران</span>
          </h2>
          <div className="sline"></div>
          <p className="sdesc mx-auto" style={{ maxWidth: "480px" }}>
            از آغازهایی فروتنانه تا محبوب‌ترین رستوران شهر؛ هر فصل با اشتیاق نوشته شده است.
          </p>
        </div>

        <div className="timeline" data-aos="fade-up">
          {/* 2012 */}
          <div className="tli">
            <div className="tl-left">
              <div className="tlyear">2012</div>
              <h5>سیر تحول رستوران‌ها</h5>
              <p>
                «ساراب» نخستین غذاخوری ۲۰‌نفره‌ی خود را در «خیابان طعم‌ها» (Flavor Street) افتتاح می‌کند. با پخش شدن آوازه‌ی غذاهای ما، ظرف ۳ ماه، هر شب صف‌های طولانی تا دورِ بلوار کشیده می‌شود.
              </p>
            </div>
            <div className="tl-center">
              <div className="tldot"></div>
            </div>
            <div className="tl-right">
              <div className="tlyear">2012</div>
              <h5>سیر تحول رستوران‌ها</h5>
              <p>
              «ساراب» نخستین غذاخوری ۲۰‌نفره‌ی خود را در «خیابان طعم‌ها» (Flavor Street) افتتاح می‌کند. با پخش شدن آوازه‌ی غذاهای ما، ظرف ۳ ماه، هر شب صف‌های طولانی تا دورِ بلوار کشیده می‌شود.
              </p>
            </div>
          </div>

          {/* 2015 */}
          <div className="tli">
            <div className="tl-left">
              <div className="tlyear">2015</div>
              <h5>غذاخوری مجلل  &amp; مفهوم</h5>
              <p>
            در راستای گسترش چشم‌اندازمان، منوی چشایی اختصاصی خود را معرفی کردیم
                و نخستین سرآشپزِ آموزش‌دیده در رستوران‌های دارای ستاره میشلن را به خدمت گرفتیم؛
                اقدامی که سطح هنر آشپزی ما را به جایگاهی چشمگیر و تازه ارتقا داد.
              </p>
            </div>
            <div className="tl-center">
              <div className="tldot"></div>
            </div>
            <div className="tl-right">
              <div className="tlyear">2015</div>
              <h5>غذاخوری مجلل   &amp; مفهوم </h5>
              <p>
              در راستای گسترش چشم‌اندازمان، منوی چشایی اختصاصی خود را معرفی کردیم
                و نخستین سرآشپزِ آموزش‌دیده در رستوران‌های دارای ستاره میشلن را به خدمت گرفتیم؛
                اقدامی که سطح هنر آشپزی ما را به جایگاهی چشمگیر و تازه ارتقا داد.
              </p>
            </div>
          </div>

          {/* 2019 */}
          <div className="tli">
            <div className="tl-left">
              <div className="tlyear">2019</div>
              <h5>ریشه‌های فست‌فود مدرن</h5>
              <p>
                  خط تولید فست فود مخصوص خود را راه‌اندازی کردیم که کیفیت عالی را با سرعت و راحتی ترکیب می‌کرد. ظرف ۶ ماه، ۳ جایزه معتبر آشپزی در سطح ملی کسب کردیم.
              </p>
            </div>
            <div className="tl-center">
              <div className="tldot"></div>
            </div>
            <div className="tl-right">
              <div className="tlyear">2019</div>
              <h5>ریشه‌های فست‌فود مدرن</h5>
              <p>
              خط تولید فست فود مخصوص خود را راه‌اندازی کردیم که کیفیت عالی را با سرعت و راحتی ترکیب می‌کرد. ظرف ۶ ماه، ۳ جایزه معتبر آشپزی در سطح ملی کسب کردیم.
              </p>
            </div>
          </div>

          {/* 2026 */}
          <div className="tli">
            <div className="tl-left">
              <div className="tlyear">2026</div>
              <h5>National Expansion</h5>
              <p>
                Now operating in 8 cities across the US with an online delivery
                platform handling 10,000+ orders weekly - and growing every
                single day.
              </p>
            </div>
            <div className="tl-center">
              <div className="tldot"></div>
            </div>
            <div className="tl-right">
              <div className="tlyear">2026</div>
              <h5>گسترش ملی</h5>
              <p>
              هم‌اکنون در ۸ شهر سراسر ایالات متحده فعال است و با بهره‌گیری از یک پلتفرم آنلاین تحویل، مدیریت بیش از ۱۰,۰۰۰ سفارش را در هفته بر عهده دارد؛ رقمی که هر روز رو به افزایش است.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    </>
  )
}

export default page