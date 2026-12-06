import React from "react";
import Link from "next/link";
import type { Products } from "../../../../../type/products";
import { log } from "node:console";
import { DeleteProduct } from "@/components/panel/DeleteProduct";
import EditProduct from "@/components/panel/EditProduct";
const  TablesPage = async () => {
  const FetchItems = async ():Promise<Products[]> => {
    const res = await fetch(`${process.env.JSON_SERVER_URL}/products`)
    const data : Products[] = await res.json()

    return data
  }
const product = await FetchItems()
console.log(product)

  return (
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
              <h1 className="h3 mb-1">جدول ها</h1>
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
                  <th>محصول</th>
                  <th>نام</th>
                  <th>وضعیت</th>
                  <th>تعداد</th>
                  <th>ویرایش</th>
                  <th>ایجاد</th>
                  <th className="text-end">حذف</th>
                </tr>
                
              </thead>

              <tbody>
              {
                product.map((item , index) => (
                   <tr key={item.id}>
                  <td className="fw-semibold">{index + 1}</td>
                  <td>
                    <div className="table-media">
                      <img
                        className="product-thumb"
                        src={item.image}
                        alt="Wireless Headset"
                      />
                      <span>{item.title}</span>
                    </div>
                  </td>
                  <td>{item.category}</td>
                  <td>
                    <span className="badge text-bg-success">فعال</span>
                  </td>
                  <td>{item.price}</td>
                 
                  <td className="text-end">
                   <EditProduct item={item} />
                  </td>
                    <td className="text-end">
                    <Link href={"/admin/additem"} className="badge text-bg-success border-0" type="button">
                     ایجاد محصول
                    </Link>
                  </td>
                    <td className="text-end">
                       <DeleteProduct productid={item.id}/>
                    {/* <button className="btn btn-light btn-sm" type="button">
                    </button> */}
                    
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
  );
};

export default TablesPage;