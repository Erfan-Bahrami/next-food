import React from 'react'
import Link from 'next/link'
function footer() {
  return (
   <>
  
    <footer>
      <div className="container">
        <div className="row g-5">
          {/* ستون اول */}
          <div className="col-lg-4">
            <div className="fnm">
              Eri<span>ke</span>
            </div>
            <p className="fdesc">
             ما بهترین طعم‌های جهان را در قالب تجربه‌ای سریع، صمیمی و مقرون‌به‌صرفه گرد هم می‌آوریم. هر وعده غذایی با عشق تهیه می‌شود.
            </p>
            <div className="fsoc">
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
              <a href="#">
                <i className="fab fa-tiktok"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-sm-6 col-lg-2">
            <div className="ftit">پیوندهای سریع</div>
            <ul className="flinks ps-0">
              <li>
                <Link href="/">
                  <i className="fas fa-chevron-right"></i>خانه
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <i className="fas fa-chevron-right"></i>درباره ی ما
                </Link>
              </li>
              <li>
                <Link href="/menu">
                  <i className="fas fa-chevron-right"></i>منو ما
                </Link>
              </li>
              <li>
                <Link href="/reservation">
                  <i className="fas fa-chevron-right"></i>رزرو
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  <i className="fas fa-chevron-right"></i>بلاگ
                </Link>
              </li>
              <li>
                <Link href="/contact-section">
                  <i className="fas fa-chevron-right"></i>ارتباط با ما
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Menu */}
          <div className="col-sm-6 col-lg-2">
            <div className="ftit">منو ما</div>
            <ul className="flinks ps-0">
              <li>
                <Link href="/menu">
                  <i className="fas fa-chevron-right"></i>برگر ها
                </Link>
              </li>
              <li>
                <Link href="/menu">
                  <i className="fas fa-chevron-right"></i>پیتزا
                </Link>
              </li>
              <li>
                <Link href="/menu">
                  <i className="fas fa-chevron-right"></i>مرغ سوخاری
                </Link>
              </li>
              <li>
                <Link href="#menu">
                  <i className="fas fa-chevron-right"></i>استیک
                </Link>
              </li>
              <li>
                <Link href="/menu">
                  <i className="fas fa-chevron-right"></i>پاستا
                </Link>
              </li>
              <li>
                <Link href="/menu">
                  <i className="fas fa-chevron-right"></i>دسر
                </Link>
              </li>
            </ul>
          </div>

          {/* Get In Touch */}
          <div className="col-lg-4">
            <div className="ftit">تماس با ما</div>

            <div className="fci">
              <div className="fciico">
                <i className="fas fa-map-marker-alt"></i>
              </div>
              <div className="fciinfo">
                <strong>آدرس ها</strong> اصفهان - شیراز
              </div>
            </div>

            <div className="fci">
              <div className="fciico">
                <i className="fas fa-phone-alt"></i>
              </div>
              <div className="fciinfo">
                <strong>شماره تماس</strong>09366124617
              </div>
            </div>

            <div className="fci">
              <div className="fciico">
                <i className="fas fa-envelope"></i>
              </div>
              <div className="fciinfo">
                <strong>ایمیل</strong>Erfanbahrami12@gmail.com
              </div>
            </div>

            <div className="fci">
              <div className="fciico">
                <i className="fas fa-clock"></i>
              </div>
              <div className="fciinfo">
                <strong>ساعات کاری</strong>شنبه تا جمعه - ۹ صپح تا 11 شب
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* نوار پایین */}
      <div className="fbot">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <p>
              &copy; 2026 <span>ٍErfan Restaurant</span>. All Rights Reserved by{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="mx-0 fw-bold text-success"
                href="https://bestwpware.com/"
              >
                Bestwpware
              </a>
              . Made with{" "}
              <span>
                <i className="fas fa-heart"></i>
              </span>
              <br />
              Distributed by{" "}
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="mx-0 fw-bold text-success"
                href="https://themewagon.com"
              >
                Erfan Bahrami
              </a>
            </p>

            <div>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms</a>
              <a href="#">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  
   </>
  )
}

export default footer