"use client"
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";

type Prop = {
    revioid: string
}
function DeleteRewio({revioid}:Prop) {
const queryClient = useQueryClient();
   const router = useRouter();
    const FetchDelete = async (id:string) => {
        const res = await api.delete(`/review/${id}`)
        return res.data
    }

    const DeleteMutation = useMutation({
        mutationFn: FetchDelete,
          onSuccess: () => {
         toast.success("پیفام حذف شد");
         queryClient.invalidateQueries({
          queryKey:["review"]
         })
      },
       onError: () => {
    toast.error("خطا در حذف پیغام");
  },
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
    <>
    <button
        onClick={() => HandleDelete(revioid)}
        className="badge text-bg-danger border-0"
      >
        حذف
      </button>
    </>
  )
}

export default DeleteRewio