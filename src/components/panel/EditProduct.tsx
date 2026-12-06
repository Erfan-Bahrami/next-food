"use client"
import React, { useState } from 'react'
import type { Products } from '../../../type/products'
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "@/lib/api";
import { Mutation, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import {
  addProductSchema,
  type AddProductSchema,
} from "@/schema/addProductSchema";
import { useRouter } from "next/navigation";
import type { Category } from '../../../type/products';
type  Prop = {
    item : Products
}
function EditProduct({item}: Prop) {
    const queryClient = useQueryClient();
    const [openmodal , setOpenModal] = useState(false)
    const router = useRouter();

    const { register , handleSubmit , reset , formState: {errors}} = useForm<AddProductSchema>({
        resolver: zodResolver(addProductSchema),
         defaultValues: {
    name: item.name,
    title: item.title,
    price: item.price,
    property: item.property,
    time: item.time,
    category: item.category,
    description: item.description,
  },
    })
    const Fetchcategory = async ():Promise<Category[]> => {
        const res = await api.get("/categories")
        return res.data
    }
    const {data:category} = useQuery({
        queryKey:["category"],
        queryFn: Fetchcategory,
    })

    const FetchEditItem = async (item:Products) => {
        const res = await api.patch("/products" , item)
        return res.data
    }

    const EditItemMutation = useMutation({
        mutationFn: FetchEditItem,

        onSuccess: () => {
        toast.success("succes")
         queryClient.invalidateQueries({ queryKey: ["product"] });
             router.refresh();
    setOpenModal(false);
    },

     onError: () => {
       toast.error("خطا در ویرایش کاربر");
    }
    })

    const HandleEditProduct = (data:AddProductSchema) => {
        EditItemMutation.mutate({
            ...data,
            ...item,
        })
    }
  return (
   <>
    <button className="badge btn-primary border-0" type="button" onClick={() => setOpenModal(true)}>
                     ویرایش
                    </button>

    {
        openmodal && (
            <>
            <div className="modal-backdrop fade show"></div>


<div
  className="modal fade show d-block"
  tabIndex={-1}
  role="dialog"
  aria-modal="true"
>
  <div className="modal-dialog modal-dialog-centered modal-lg">
    <div className="modal-content border-0 shadow">

      
      <div className="modal-header">
        <div>
          <h5 className="modal-title fw-bold mb-1">
            ویرایش محصول
          </h5>
          <small className="text-muted">
            اطلاعات محصول را ویرایش و به‌روزرسانی کنید
          </small>
        </div>

        <button
          type="button"
          className="btn-close ms-0"
          aria-label="Close"
          onClick={() =>setOpenModal(false)}
        ></button>
      </div>

      <form action="" onSubmit={handleSubmit(HandleEditProduct)}>
        <div className="modal-body p-4">
        <div className="row g-3">

          <div className="col-md-6">
            <label className="form-label fw-semibold">نام محصول</label>
            <input
              type="text"
              className="form-control"
             {...register("name")}
            />
            {errors.name && <small className="text-danger">{errors.name.message}</small>}
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">عنوان محصول</label>
            <input
              type="text"
              className="form-control"
             {...register("title")}
            />
              {errors.title && <small className="text-danger">{errors.title.message}</small>}
          </div>

         <div className="col-md-6">
  <label className="form-label fw-semibold">قیمت (تومان)</label>

  <div className="input-group">
    <input
      type="number"
      className="form-control"
      {...register("price", { valueAsNumber: true })}
    />
    <span className="input-group-text">$</span>
  </div>

  {errors.price && (
    <small className="text-danger">{errors.price.message}</small>
  )}
</div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">زمان آماده‌سازی</label>
            <input
              type="text"
              className="form-control"
              {...register("time")}
            />
             {errors.time && <small className="text-danger">{errors.time.message}</small>}
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">دسته‌بندی</label>
            <select className="form-select" {... register("category")}>
                {/* <option value="">انتخاب دسته‌بندی</option> */}
                {
                    category?.map((cat) => (
                           <option key={cat.id} value={cat.title}>{cat.title}</option> 
                    ))
                }
              {/* <option value="">انتخاب دسته‌بندی</option>
              <option value="pizza">پیتزا</option>
              <option value="burger">برگر</option>
              <option value="drink">نوشیدنی</option> */}
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">ویژگی محصول</label>
            <input
              type="text"
              className="form-control"
              {...register("property")}
            />
               {errors.property && <small className="text-danger">{errors.property.message}</small>}
          </div>

          <div className="col-12">
            <label className="form-label fw-semibold">توضیحات محصول</label>
            <textarea
              className="form-control"
              rows={3}
             {...register("description")}
            ></textarea>
             {errors.description && <small className="text-danger">{errors.description.message}</small>}
          </div>

          
          <div className="col-12">
            <label className="form-label fw-semibold">تصویر فعلی محصول</label>
            <div className="d-flex align-items-center gap-3 p-3 border rounded">
              <img
                src={item.image}
                alt="Product"
                width="85"
                height="85"
                className="rounded object-fit-cover"
                {...register("image")}
              />
              {errors.image && <small className="text-danger">{errors.image.message}</small>}
              <div>
                <small className="text-muted d-block mb-2">
                  برای تغییر تصویر، فایل جدید انتخاب کنید
                </small>
                <input
                  type="file"
                  className="form-control form-control-sm"
                  accept="image/jpeg,image/png,image/webp"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
      </form>

    
      <div className="modal-footer bg-light">
        <button type="button" className="btn btn-light border" onClick={() => setOpenModal(false)}>
          انصراف
        </button>

        <button type="button" className="btn btn-primary px-4">
          <i className="bi bi-check2 me-1"></i>
          ذخیره تغییرات
        </button>
      </div>

    </div>
  </div>
</div>
            </>
        )
    }

   </>
  )
}

export default EditProduct