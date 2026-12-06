"use client"
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
type Prop = {
  productid: string
}
export function DeleteProduct({productid}: Prop) {
 const queryClient = useQueryClient();
   const router = useRouter();

    const FetchDeleteProduct = async (id:string) => {
        const res = await api.delete(`/products/${id}`)
        return res.data
    }

    const DeleteMutation = useMutation({
      mutationFn: FetchDeleteProduct,

      onSuccess: () => {
         toast.success("کاربر حذف شد");
         queryClient.invalidateQueries({
          queryKey:["products"]
         })
      },
       onError: () => {
    toast.error("خطا در حذف کاربر");
  },
    })

    const HandleDeleteProducts = async (id:string) => {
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
    <>
      <button
        onClick={() => HandleDeleteProducts(productid)}
        className="badge text-bg-danger border-0"
      >
        حذف
      </button>
    </>
  );
}
