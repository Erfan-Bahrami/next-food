import React from 'react'
import Users from "@/components/panel/users";
import Link from 'next/link';
function page() {
  return (
  <>

    <main className="dashboard-content">
      <div className="container-fluid px-3 px-lg-4 py-4">
        {/* سرصفحه */}
        <div className="page-heading">
          <div className="page-heading-copy">
            <span className="page-icon">
              <i className="bi bi-people" aria-hidden="true"></i>
            </span>
            <div>
              <p className="eyebrow mb-1">مدیریت</p>
              <h1 className="h3 mb-1">کاربران</h1>
              <p className="text-muted mb-0">
               حساب‌ها، نقش‌ها، وضعیت حساب‌ها و مالکیت تیم‌ها را بررسی کنید.
              </p>
            </div>
          </div>
          <div className="heading-actions">
          
            <Link className="btn btn-primary btn-sm" href="/admin/addusers">
              <i className="bi bi-person-plus" aria-hidden="true"></i>افزودن کاربران
            </Link>
          </div>
        </div>

        {/* کارت‌های خلاصه */}
        <section className="row g-3 mt-1" aria-label="User summary">
          <div className="col-12 col-sm-6 col-xl-3">
            <article className="metric-card metric-primary">
              <div className="metric-top">
                <span className="metric-label">همه ی کاربران</span>
                <span className="metric-icon">
                  <i className="bi bi-people" aria-hidden="true"></i>
                </span>
              </div>
              <div className="metric-value">2</div>
              <div className="metric-meta">
                <span className="text-success">+5.1%</span>
                <span>این ماه</span>
              </div>
            </article>
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <article className="metric-card metric-success">
              <div className="metric-top">
                <span className="metric-label">فعال</span>
                <span className="metric-icon">
                  <i className="bi bi-check2-circle" aria-hidden="true"></i>
                </span>
              </div>
              <div className="metric-value">1</div>
              <div className="metric-meta">
                <span className="text-success">91%</span>
                <span>اکانت فعال</span>
              </div>
            </article>
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <article className="metric-card metric-warning">
              <div className="metric-top">
                <span className="metric-label">در انتظار</span>
                <span className="metric-icon">
                  <i className="bi bi-hourglass-split" aria-hidden="true"></i>
                </span>
              </div>
              <div className="metric-value">2</div>
              <div className="metric-meta">
                <span className="text-warning">12</span>
                <span>نیاز به تأیید</span>
              </div>
            </article>
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <article className="metric-card metric-danger">
              <div className="metric-top">
                <span className="metric-label">بن شده</span>
                <span className="metric-icon">
                  <i className="bi bi-slash-circle" aria-hidden="true"></i>
                </span>
              </div>
              <div className="metric-value">3</div>
              <div className="metric-meta">
                <span className="text-danger">4</span>
                <span>امروز نشان‌گذاری شد</span>
              </div>
            </article>
          </div>
        </section>

        {/* جدول کاربران */}
       <Users/>
      </div>
    </main>
 
  </>
  )
}

export default page