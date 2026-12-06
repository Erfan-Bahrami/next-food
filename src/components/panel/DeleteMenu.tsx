"use client"
import React from 'react'
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

type Prop = {
    id:string
}
function DeleteMenu({id}:Prop) {
    const queryClient = useQueryClient();
   const router = useRouter();
    const FetchDelete = async () => {
        const res = await api.delete(`/menus/${id}`)
        return res.data
    }

    const deleteMutaion = useMutation({
        mutationFn: FetchDelete,
           onSuccess: () => {
         toast.success("پیفام حذف شد");
         queryClient.invalidateQueries({
          queryKey:["menus"]
         })
          router.refresh()
      },
       onError: () => {
    toast.error("خطا در حذف پیغام");
  },
    })

    const DeleteHandler = async (id:string) => {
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
                        deleteMutaion.mutate()
                      }
    }
  return (
    <>
     <button
        onClick={() => DeleteHandler(id)}
        className="badge text-bg-danger border-0"
      >
        حذف
      </button>
    </>
  )
}

export default DeleteMenu