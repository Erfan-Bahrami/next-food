"use client"
import React, { useState } from 'react'
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  addmenusSchema,
  type addmenusFormData,
} from "@/schema/addmenusSchema";
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";



const Addmenus = () => {
  const [openMenus , setOpenMenus] = useState(false)
  const queryClient = useQueryClient();
  const router = useRouter();
    const {register , handleSubmit , reset , formState:{errors}} = useForm<addmenusFormData>({
        resolver: zodResolver(addmenusSchema),
    })
    const FetchAddmenu = async (data: addmenusFormData) => {
        const res = await api.post("/menus" , data)
        return res.data
    }

    const AddmenusMutation = useMutation({
      mutationFn: FetchAddmenu,

       onSuccess: () => {
      toast.success("کاربر با موفقیت اضافه شد");
    reset();
    queryClient.invalidateQueries({ queryKey: ["menus"] });
    router.refresh();
    },

      onError: () => {
    toast.error("خطا در ثبت کاربر");
  },
    })

    const Handleaddmenu = (data:addmenusFormData) => {
      AddmenusMutation.mutate(data)
    }
  return (
   <>
   
        {/* سرصفحه */}
      <button className="badge btn-primary border-0" type="button" onClick={() => setOpenMenus(true)}>
                    ساخت منو
                    </button>

      {
        openMenus && (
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
            ایجاد منو
          </h5>
          <small className="text-muted">
           ساخت منو جدید
          </small>
        </div>

        <button
          type="button"
          className="btn-close ms-0"
          aria-label="Close"
          onClick={() =>setOpenMenus(false)}
        ></button>
      </div>

      <form action="" onSubmit={handleSubmit(Handleaddmenu)}>
        <div className="modal-body p-4">
        <div className="row g-3">

          <div className="col-md-6">
            <label className="form-label fw-semibold">نام محصول</label>
            <input
              type="text"
              className="form-control"
             {...register("title")}
            />
            {errors.title && <small className="text-danger">{errors.title.message}</small>}
          </div>

          <div className="col-md-6">
            <label className="form-label fw-semibold">عنوان محصول</label>
            <input
              type="text"
              className="form-control"
             {...register("href")}
            />
              {errors.href && <small className="text-danger">{errors.href.message}</small>}
          </div>
        </div>
      </div>
          <div className="modal-footer bg-light">
        <button type="button" className="btn btn-light border" onClick={() => setOpenMenus(false)}>
          انصراف
        </button>

        <button  type="submit" className="btn btn-primary px-4">
          <i className="bi bi-check2 me-1"></i>
          ذخیره تغییرات
        </button>
      </div>
      </form>

    
  

    </div>
  </div>
</div>
            </>
        )
    }
    
   </>
  )
}

export default Addmenus