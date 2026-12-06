import React from 'react'
import type { User } from '../../../type/user'
import type { Products } from '../../../type/products'
import type { Revoiew } from '../../../type/review'
import { log } from 'node:console'
async function card() {
    const Fetchusers = async (): Promise<User> => {
        const res = await fetch( `${process.env.JSON_SERVER_URL}/users` , {
            next: {
                revalidate: 60
            }
        })
        return res.json()
    }
   
    const FetchReview = async ():Promise<Revoiew> => {
        const res = await fetch( `${process.env.JSON_SERVER_URL}/review`, {
            next: {
                revalidate: 60
            }
        })
        return res.json()
    }

    const FetchProduct = async ():Promise<Products[]> => {
        const res = await fetch( `${process.env.JSON_SERVER_URL}/products` , {
            next: {
                revalidate: 60
            }
        })
        return res.json()
    }

 
 const [users , review , product] = await Promise.all([
    Fetchusers(),
    FetchReview(),
    FetchProduct()
   ])
  
const totalPrice = product.reduce(
  (total, item) => total + item.price,
  0
);

  return (
  <>
     <section className="row g-3 mt-1" aria-label="Dashboard metrics">
                  <div className="col-12 col-sm-6 col-xl-3">
                    <article className="metric-card metric-primary">
                      <div className="metric-top">
                        <span className="metric-label">درآمد</span>
                        <span className="metric-icon"><i className="bi bi-currency-dollar" aria-hidden="true"></i></span>
                      </div>
                      <div className="metric-value">${totalPrice}</div>
                      <div className="metric-meta">
                        <span className="text-success">+12.5%</span>
                        <span>از ماه گذشته</span>
                      </div>
                    </article>
                  </div>
      
                  <div className="col-12 col-sm-6 col-xl-3">
                    <article className="metric-card metric-success">
                      <div className="metric-top">
                        <span className="metric-label">محصولات</span>
                        <span className="metric-icon"><i className="bi bi-bag-check" aria-hidden="true"></i></span>
                      </div>
                      <div className="metric-value">{product.length}</div>
                      <div className="metric-meta">
                        <span className="text-success">+8.2%</span>
                        <span>سفارش‌های جدید</span>
                      </div>
                    </article>
                  </div>
      
                  <div className="col-12 col-sm-6 col-xl-3">
                    <article className="metric-card metric-warning">
                      <div className="metric-top">
                        <span className="metric-label">کاربران</span>
                        <span className="metric-icon"><i className="bi bi-people" aria-hidden="true"></i></span>
                      </div>
                      <div className="metric-value">{users.length}</div>
                      <div className="metric-meta">
                        <span className="text-success">+5.1%</span>
                        <span>کاربران فعال</span>
                      </div>
                    </article>
                  </div>
      
                  <div className="col-12 col-sm-6 col-xl-3">
                    <article className="metric-card metric-danger">
                      <div className="metric-top">
                        <span className="metric-label">نظرات</span>
                        <span className="metric-icon"><i className="bi bi-life-preserver" aria-hidden="true"></i></span>
                      </div>
                      <div className="metric-value">{review.length}</div>
                      <div className="metric-meta">
                        <span className="text-danger">۳ مورد فوری</span>
                        <span>نیاز به بررسی دارد</span>
                      </div>
                    </article>
                  </div>
                </section>
  </>
  )
}

export default card