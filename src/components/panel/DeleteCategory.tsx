"use client"
import React from 'react'
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import type { Category } from '../../../type/products';
type Prop = {
    categoryid: string
}
function DeleteCategory({categoryid} : Prop) {
const queryClient = useQueryClient();
   const router = useRouter();
    const FetchDelete = async (id: string) => {
        const res = await api.delete(`/categories/${id}`)
        return res.data
    }

    const DeleteMutation = useMutation({
        mutationFn: FetchDelete,

         onSuccess: () => {
         toast.success("دسته بندی حذف شد");
         queryClient.invalidateQueries({
          queryKey:["category"]
         })
      },
       onError: () => {
    toast.error("خطا در حذف دسته بندی");
    }
})

const HandleDelete = async (id:string) => {
    const resutl = await Swal.fire({
                    title: "آیا مطمئن هستید؟",
                text: "این کاربر برای همیشه حذف خواهد شد!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                cancelButtonColor: "#6c757d",
                confirmButtonText: "بله، حذف شود",
                cancelButtonText: "انصراف",
                  })
                  if(resutl.isConfirmed) {
                    DeleteMutation.mutate(id)
                  }
}
  return (
    <button
        onClick={() => HandleDelete(categoryid)}
        className="badge text-bg-danger border-0"
      >
        حذف
      </button>
  )
}

export default DeleteCategory