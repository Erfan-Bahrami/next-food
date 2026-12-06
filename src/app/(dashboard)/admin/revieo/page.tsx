import React from 'react'
import type { Revoiew } from '../../../../../type/review'
import DeleteRewio from '@/components/panel/DeleteRewio'
const page = async () => {
  const FetchRewio = async ():Promise<Revoiew[]> => {
    const res = await fetch(` ${process.env.JSON_SERVER_URL}/review`)
    const data : Revoiew[] =  await res.json()
    return data
  }
  const revio = await FetchRewio()
  return (
    <>
    <main className="dashboard-content">
      <div className="container-fluid px-3 px-lg-4 py-4">
        {/* سرصفحه */}
        <div className="page-heading">
          <div className="page-heading-copy">
            <span className="page-icon">
              <i className="bi bi-table" aria-hidden="true"></i>
            </span>
            <div>
              <p className="eyebrow mb-1">اطلاعات</p>
              <h1 className="h3 mb-1">جداول</h1>
              <p className="text-muted mb-0">
               برای سوابق عملیاتی، از جداول واکنش‌گرا و قابل‌جستجو استفاده کنید.
              </p>
            </div>
          </div>
        </div>

        {/* جدول پیشرفته */}
        <section className="panel">
          <div className="panel-header">
            <div>
              <h2 className="h5 mb-1 section-title">
                <i className="bi bi-table" aria-hidden="true"></i>
                <span>جدول پیشرفته</span>
              </h2>
              <p className="text-muted mb-0">
               جدول واکنش‌گرا و قابل‌جستجو برای سفارش‌ها و داده‌های مشتریان.
              </p>
            </div>
           
          </div>

          <div className="table-responsive">
            <table
              className="table align-middle mb-0"
              id="ordersTable"
              data-searchable-table
            >
              <thead>
                <tr>
                  <th>شماره</th>
                  <th>نام</th>
                  <th>متن</th>
                  <th>نقش</th>
                  <th>حذف</th>
                 
                </tr>
              </thead>

              <tbody>
             
               {
                revio.map((item , index) => (
                     <tr key={item.id}>
                  <td className="fw-semibold">{index + 1}</td>
                  <td>
                    <div className="table-media">
                    
                      <span>{item.name}</span>
                    </div>
                  </td>
                  <td>{item.text}</td>
                  
                  <td>{item.rule}</td>

                    <td className="text-end">
                      <DeleteRewio revioid={item.id}/>
                  </td>
                </tr>
                ))
               }

            
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
    </>
  )
}

export default page