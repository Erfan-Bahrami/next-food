import React from 'react'
import Link from "next/link";

function header() {
  return (
   <>

    <div id="topbar">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div className="top-contact d-flex flex-wrap">
            <span>
              <i className="fas fa-phone-alt"></i>09366124617
            </span>
            <span>
              <i className="fas fa-envelope"></i>Erfanbahrami12@gmail.com
            </span>
            <span>
              <i className="fas fa-map-marker-alt"></i>اصفهان - شیراز
            </span>
          </div>

          <div className="d-flex align-items-center gap-3">
            <span className="ttag">
              <i className="fas fa-fire me-1"></i>ارسال رایگان امروز!
            </span>
            <div className="tsoc">
              <Link href="#">
                <i className="fab fa-facebook-f"></i>
                
              </Link>
              <Link href="#">
                <i className="fab fa-instagram"></i>
              </Link>
              <Link href="#">
                <i className="fab fa-tiktok"></i>
              </Link>
              <Link href="#">
                <i className="fab fa-youtube"></i>
                
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>



   </>
  )
}

export default header