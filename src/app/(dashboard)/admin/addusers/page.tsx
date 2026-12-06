"use client";
import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addUserSchema,
  type AddUserFormData,
} from "@/schema/addUserSchema";
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
const AddUserPage = () => {
const queryClient = useQueryClient();
  const {register , handleSubmit , reset , formState:{errors} } = useForm<AddUserFormData>({
    resolver: zodResolver(addUserSchema)
  })

  const  Fetchaddusers = async (data: AddUserFormData) => {
    const res = await api.post("/users" , data)
    return res.data
  }
  const AddUserMutation = useMutation({
    mutationFn: Fetchaddusers,

    onSuccess: () => {
      toast.success("کاربر با موفقیت اضافه شد");
    reset();
    queryClient.invalidateQueries({ queryKey: ["users"] });
    },

      onError: () => {
    toast.error("خطا در ثبت کاربر");
  },
  })

   const onSubmit = (data: AddUserFormData) => {
     AddUserMutation.mutate(data)
  }
  return (
    <main className="dashboard-content">
      <div className="container-fluid px-3 px-lg-4 py-4">
        {/* سرصفحه */}
        <div className="page-heading">
          <div className="page-heading-copy">
            <span className="page-icon">
              <i className="bi bi-person-plus" aria-hidden="true"></i>
            </span>
           <div>
  <p className="eyebrow mb-1">مدیریت کاربران</p>
  <h1 className="h3 mb-1">افزودن کاربر</h1>
  <p className="text-muted mb-0">
    ایجاد حساب کاربری جدید و تعیین سطح دسترسی آن.
  </p>
</div>
   </div>       
        <div className="heading-actions">
  <Link className="btn btn-outline-secondary btn-sm" href="/admin/users">
    <i className="bi bi-arrow-left" aria-hidden="true"></i>
    بازگشت به فهرست کاربران
  </Link>
</div>
        </div>

        <section className="row g-3">
          {/* فرم افزودن کاربر */}
          <div className="col-12 col-xl-8">
            <form  className="panel needs-validation" noValidate onSubmit={handleSubmit(onSubmit)}>
              <div className="panel-header">
                <div>
                  <h2 className="h5 mb-1 section-title">
                    <i className="bi bi-person-plus" aria-hidden="true"></i>
                    <span>اطلاعات کاربر</span>
                  </h2>
                  <p className="text-muted mb-0">
            لطفاً اطلاعات کاربر جدید را با دقت وارد کنید.
          </p>
                </div>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label" htmlFor="firstName">
                    نام و نام خانوادگی
                  </label>
                  <input
                    className="form-control"
                    id="firstName"
                    type="text"
                    required
                    {...register("name")}
                  />
                  {errors.name && (
  <small className="text-danger">
    {errors.name.message}
  </small>
)}
                
                </div>

                <div className="col-md-6">
                  <label className="form-label" htmlFor="lastName">
                   رمز عبور
                  </label>
                  <input
                    className="form-control"
                    id="lastName"
                    type="text"
                    required
                    {...register("password")}
                  />
                                 {errors.password && (
  <small className="text-danger">
    {errors.password.message}
  </small>
)}
                  
                </div>

                <div className="col-md-6">
                  <label className="form-label" htmlFor="email">
                    آدرس ایمیل
                  </label>
                  <input
                    className="form-control"
                    id="email"
                    type="email"
                    required
                    {...register("email")}
                  />
                                 {errors.email && (
  <small className="text-danger">
    {errors.email.message}
  </small>
)}
                 
                </div>

              

                <div className="col-md-6">
                  <label className="form-label" htmlFor="role">
                    نقش
                  </label>
                  <select className="form-select" id="role" required {...register("role")}>
                    <option value="">انتخاب نقش</option>
                    <option>Admin</option>
                    <option>User</option>
                   
                  </select>
                   {errors.role && (
    <small className="text-danger">
      {errors.role.message}
    </small>
  )}
                 
                </div>

                

                <div className="col-12">
                  <label className="form-label" htmlFor="notes">
                    یادداشت‌ها
                  </label>
                  <textarea
                    className="form-control"
                    id="notes"
                    rows={4}
                    placeholder="Optional onboarding notes"
                  ></textarea>
                </div>
              </div>

              <div className="d-flex flex-wrap justify-content-end gap-2 mt-4">
                <a className="btn btn-outline-secondary" href="users.html">
                  انصراف
                </a>
                <button className="btn btn-primary" type="submit">
                  <i className="bi bi-person-check" aria-hidden="true"></i>{" "}
                 ایجاد کاربر
                </button>
              </div>
            </form>
          </div>

          {/* چک‌لیست دسترسی */}
         <div className="col-12 col-xl-4">
  <div className="panel h-100">
    <h2 className="h5 mb-3 section-title">
      <i className="bi bi-list-check" aria-hidden="true"></i>
      <span>راهنمای افزودن عضو</span>
    </h2>

    <div className="activity-list">
      <div className="activity-item">
        <span className="activity-dot bg-success"></span>
        <div>
          <p className="mb-1 fw-semibold">تعیین سطح دسترسی</p>
          <p className="text-muted small mb-0">
            برای هر عضو، متناسب با مسئولیت او نقش مناسبی انتخاب کنید.
          </p>
        </div>
      </div>

      <div className="activity-item">
        <span className="activity-dot bg-primary"></span>
        <div>
          <p className="mb-1 fw-semibold">تعیین گروه کاری</p>
          <p className="text-muted small mb-0">
            اعضا را بر اساس وظایف و مسئولیت‌هایشان دسته‌بندی کنید.
          </p>
        </div>
      </div>

      <div className="activity-item">
        <span className="activity-dot bg-warning"></span>
        <div>
          <p className="mb-1 fw-semibold">ارسال دعوت‌نامه</p>
          <p className="text-muted small mb-0">
            پس از ثبت اطلاعات، دعوت‌نامه فعال‌سازی حساب را برای عضو ارسال کنید.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>
        </section>
      </div>
    </main>
  );
};

export default AddUserPage;