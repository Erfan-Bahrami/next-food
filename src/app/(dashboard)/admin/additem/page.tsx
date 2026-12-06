"use client";
import Link from 'next/link';
import React from 'react'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addProductSchema,
  type AddProductSchema,
} from "@/schema/addProductSchema";
import api from "@/lib/api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { number } from 'zod';
import type { Category } from '../../../../../type/products';
function page() {
    const queryClient = useQueryClient();
    const {register , handleSubmit , reset , formState:{errors}} = useForm<AddProductSchema>({
        resolver: zodResolver(addProductSchema)
    })

    const FetchAddProduct = async (data: AddProductSchema) => {
        const res = await api.post("/products" , data)
        return res.data
    }

    const AddProductMutation = useMutation({
        mutationFn: FetchAddProduct,

        onSuccess: () => {
      toast.success("کاربر با موفقیت اضافه شد");
    reset();
    queryClient.invalidateQueries({ queryKey: ["products"] });
    },

      onError: () => {
    toast.error("خطا در ثبت کاربر");
  },
    })

    const HandleAddProduct = (data:AddProductSchema) => {
        AddProductMutation.mutate(data)
    }

    const FetchCategory = async ():Promise<Category[]> => {
        const res = await api.get("/categories")
        return res.data
    }
   const {data:category} = useQuery({
    queryKey:["category"],
    queryFn: FetchCategory,
   })
  return (
    <>
    <main className="dashboard-content">
      <div className="container-fluid px-3 px-lg-4 py-4">
        {/* سرصفحه */}
        <div className="page-heading">
          <div className="page-heading-copy">
            <span className="page-icon">
              <i className="bi bi-person-plus" aria-hidden="true"></i>
            </span>
            <div>
              <p className="eyebrow mb-1">مدیریت</p>
              <h1 className="h3 mb-1">محصول جدید</h1>
              <p className="text-muted mb-0">
               ایجاد یک محصول جدید همراه با تعیین جزئیات.
              </p>
            </div>
          </div>
          <div className="heading-actions">
            <Link className="btn btn-outline-secondary btn-sm" href="/admin/products">
              <i className="bi bi-arrow-left" aria-hidden="true"></i> 
              بازگشت به صفحه محصولات
            </Link>
          </div>
        </div>

        <section className="row g-3">
          {/* فرم افزودن کاربر */}
          <div className="col-12 col-xl-8">
            <form  className="panel needs-validation" noValidate onSubmit={handleSubmit(HandleAddProduct)}>
              <div className="panel-header">
                <div>
                  <h2 className="h5 mb-1 section-title">
                    <i className="bi bi-person-plus" aria-hidden="true"></i>
                    <span>اطلاعات محصول جدید</span>
                  </h2>
                  <p className="text-muted mb-0">
                   ایجاد حساب کاربری با فیلد اعتبارسنجی‌شده.
                  </p>
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="firstName">
                    نام
                  </label>
                  <input
                    className="form-control"
                    id="name"
                    type="text"
                    required
                    {...register("name")}/>
                    {errors.name && ( <small className="text-danger">
    {errors.name.message}
  </small>)}

                  <div className="invalid-feedback">
                    First name is required.
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label" htmlFor="lastName">
                   عنوان
                  </label>
                  <input
                    className="form-control"
                    id="title"
                    type="text"
                    required
                    {...register("title")}
                  
                  />
                           {errors.title && ( <small className="text-danger">
    {errors.title.message}
  </small>)}
                  <div className="invalid-feedback">
                    password is required.
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label" htmlFor="email">
                   قیمت
                  </label>
                  <input
                    className="form-control"
                    id="price"
                    type="email"
                    required
                  {...register("price")}
                  />
                                {errors.price && ( <small className="text-danger">
    {errors.price.message}
  </small>)}
                  <div className="invalid-feedback">Enter a valid email.</div>
                </div>

                <div className="col-md-6">
                  <label className="form-label" htmlFor="phone">
                    ویژگی
                  </label>
                  <input
                    className="form-control"
                    id="property"
                    type="tel"
                    required
                    {...register("property")}
                  />
                                             {errors.price && ( <small className="text-danger">
    {errors.price.message}
  </small>)}
                  <div className="invalid-feedback">
                    Phone number is required.
                  </div>
                </div>

                  <div className="col-md-6">
                  <label className="form-label" htmlFor="phone">
                    زمان آماده سازی
                  </label>
                  <input
                    className="form-control"
                    id="tile"
                    type="tel"
                    required
                    {...register("time")}
                  />
                                                         {errors.price && ( <small className="text-danger">
    {errors.price.message}
  </small>)}
                  <div className="invalid-feedback">
                    Phone number is required.
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label" htmlFor="role">
                    نقش
                  </label>
                  <select className="form-select" id="role" required {...register("category")} >
                    <option value="">انتخاب نقش</option>
                    {
                        category?.map((cat) => (
                            <option key={cat.id} >{cat.title}</option>
                   
                        ))
                    }
                   
                  </select>
                                               {errors.category && ( <small className="text-danger">
    {errors.category.message}
  </small>)}
                  <div className="invalid-feedback">Choose a role.</div>
                </div>  

            
                 <div className="col-md-6">
                  <label className="form-label" htmlFor="phone">
                   تصویر
                  </label>
                  <input
                    className="form-control"
                    id="phone"
                    type="file"
                    required
                    {...register("image")}
                  />
                             {errors.image && ( <small className="text-danger">
    {errors.image.message}
  </small>)}
                  <div className="invalid-feedback">
                    Phone number is required.
                  </div>
                </div>
               

                <div className="col-12">
                  <label className="form-label" htmlFor="notes">
                   توضیحات
                  </label>
                  <textarea
                    className="form-control"
                    id="notes"
                    rows={4}
                    placeholder="Optional onboarding notes"
                    {...register("description")}
                  ></textarea>
                </div>
              </div>
                                                {errors.description && ( <small className="text-danger">
    {errors.description.message}
  </small>)}
              <div className="d-flex flex-wrap justify-content-end gap-2 mt-4">
                <a className="btn btn-outline-secondary" href="users.html">
                  لغو
                </a>
                <button className="btn btn-primary" type="submit">
                  <i className="bi bi-person-check" aria-hidden="true"></i>{" "}
                  ایجاد محصول
                </button>
              </div>
            </form>
          </div>

          {/* چک‌لیست دسترسی */}
          <div className="col-12 col-xl-4">
  <div className="panel h-100">
    <h2 className="h5 mb-3 section-title">
      <i className="bi bi-list-check" aria-hidden="true"></i>
      <span>راهنمای ثبت محصول</span>
    </h2>

    <div className="activity-list">
      <div className="activity-item">
        <span className="activity-dot bg-success"></span>
        <div>
          <p className="mb-1 fw-semibold">انتخاب دسته‌بندی</p>
          <p className="text-muted small mb-0">
            محصول را در دسته‌بندی مناسب قرار دهید.
          </p>
        </div>
      </div>

      <div className="activity-item">
        <span className="activity-dot bg-primary"></span>
        <div>
          <p className="mb-1 fw-semibold">ثبت اطلاعات محصول</p>
          <p className="text-muted small mb-0">
            نام، قیمت و توضیحات محصول را با دقت وارد کنید.
          </p>
        </div>
      </div>

      <div className="activity-item">
        <span className="activity-dot bg-warning"></span>
        <div>
          <p className="mb-1 fw-semibold">افزودن تصویر محصول</p>
          <p className="text-muted small mb-0">
            تصویر باکیفیت و مناسبی برای محصول انتخاب کنید.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
        </section>
      </div>
    </main>
    </>
  )
}

export default page