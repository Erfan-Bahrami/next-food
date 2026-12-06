
import Card from "@/components/panel/card";
import SalesChart from "@/components/panel/SalesChart";
import Users from "@/components/panel/users";

export default function AdminDashboard() {
  return (
    <>
   
      
            <main className="dashboard-content">
              <div className="container-fluid px-3 px-lg-4 py-4">
                <div className="page-heading">
                  <div className="page-heading-copy">
                    <span className="page-icon"><i className="bi bi-speedometer2" aria-hidden="true"></i></span>
                    <div>
                      <p className="eyebrow mb-1">مرور کلی</p>
                      <h1 className="h3 mb-1">پنل ادمین</h1>
                      <p className="text-muted mb-0">عملکرد، فروش، کاربران و پشتیبانی را از طریق یک فضای کاری منظم و یکپارچه رصد کنید.</p>
                    </div>
                  </div>
                  
                </div>

           {/* cards */}       
        <Card/>
           
      
                <section className="row g-3 mt-1">
                  <div className="col-12 col-xl-8">
                    <div className="panel">
                      <div className="panel-header">
                        <div>
                          <h2 className="h5 mb-1 section-title"><i className="bi bi-graph-up-arrow" aria-hidden="true"></i><span>عملکرد فروش</span></h2>
                          <p className="text-muted mb-0">درآمد ماهانه در مقایسه با اهداف عملیاتی.</p>
                        </div>
                        <a className="btn btn-light btn-sm" href="#">مشاهده جزئیات</a>
                      </div>
       <SalesChart/>
                    </div>
                  </div>
                 
      
                  <div className="col-12 col-xl-4">
                    <div className="panel h-100">
                      <div className="panel-header">
                        <div>
                          <h2 className="h5 mb-1 section-title"><i className="bi bi-activity" aria-hidden="true"></i><span>فعالیت تیمی</span></h2>
                          <p className="text-muted mb-0">به‌روزرسانی‌های عملیاتی اخیر.</p>
                        </div>
                      </div>
      
                      <div className="activity-list">
                        <div className="activity-item"><span className="activity-dot bg-primary"></span><div><p className="mb-1 fw-semibold">کمپین جدیدی راه‌اندازی شد</p><p className="text-muted small mb-0">تیم بازاریابی پیشنهاد ماه مه را منتشر کرد..</p></div></div>
                        <div className="activity-item"><span className="activity-dot bg-success"></span><div><p className="mb-1 fw-semibold">دسته پرداخت تسویه شد</p><p className="text-muted small mb-0">۲۴۶ فاکتور با موفقیت پردازش شدند..</p></div></div>
                        <div className="activity-item"><span className="activity-dot bg-warning"></span><div><p className="mb-1 fw-semibold">افزایش تعداد موارد در صف پشتیبانی</p><p className="text-muted small mb-0">میانگین زمان اولین پاسخ ۱۸ دقیقه است..</p></div></div>
                      </div>
                    </div>
                  </div>
                </section>
      
               <Users/>
              </div>
            </main>
      
          
          {/* </div> */}
        {/* </div> */}
      
        {/* <script src="/admin/assets/js/bootstrap.bundle.min.js"></script> */}
        {/* <script src="/admin/assets/js/main.js"></script> */}
    </>
  );
}
