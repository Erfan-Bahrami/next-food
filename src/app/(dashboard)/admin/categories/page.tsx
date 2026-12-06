import React from 'react'
import type { Category } from '../../../../../type/products'
import DeleteCategory from '@/components/panel/DeleteCategory'
import Addcategory from '@/components/panel/AddCategory'
const page = async () => {

  const FetchCategory = async (): Promise<Category[]> => {
    const res = await fetch( `${process.env.JSON_SERVER_URL}/categories`)
    const data: Category[] = await res.json()
    return data
  }
  const category = await FetchCategory()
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
                  <th>نام</th>
                  <th>عناون</th>
                  <th>وضعیت</th>
                  <th>ایجاد</th>
                  <th>حذف</th>
                 
                </tr>
              </thead>

              <tbody>
             
               {
                category.map((cat , index) => (
                     <tr key={cat.id}>
                  <td className="fw-semibold">{index + 1}</td>
                  <td>
                    <div className="table-media">
                    
                      <span>{cat.title}</span>
                    </div>
                  </td>
                  
                  
                  <td>{cat.filter}</td>
                    <td>
                    <span className="badge text-bg-success">فعال</span>
                  </td>
                   <td className="text-end">
                      <Addcategory />
                  </td>
                    <td className="text-end">
                      <DeleteCategory categoryid={cat.id}/>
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