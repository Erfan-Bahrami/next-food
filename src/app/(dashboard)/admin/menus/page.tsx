import React from 'react'
import type { Menu } from '../../../../../type/menu'
import DeleteMenu from '@/components/panel/DeleteMenu'
import Addmenus from '@/components/panel/Addmenus'
const menu = async () => {
  const Fetchmenu = async () => {
    const res = await fetch(` ${process.env.JSON_SERVER_URL}/menus`)
    const data: Menu [] = await res.json()
    return data
  }
  const menu = await Fetchmenu()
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
                <span>جداول پیشرفته</span>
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
                  <th>عنوان</th>
                  <th>آدرس</th>
                  <th>وضعیت</th>
                  <th>ایجاد</th>
                  <th>حذف</th>
                  
                </tr>
              </thead>

              <tbody>
             
           {
            menu.map((menu , index) => (
               <tr key={menu.id}>
                  <td className="fw-semibold">{index + 1}</td>
                  <td>
                    <div className="table-media">
                    
                      <span>{menu.title}</span>
                    </div>
                  </td>
                  <td>{menu.href}</td>
                    <td>
                    <span className="badge text-bg-success">فعال</span>
                  </td>
                   <td className="text-end">
                      <Addmenus />
                  </td>
                    <td className="text-end">
                      <DeleteMenu id={menu.id}/>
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

export default menu