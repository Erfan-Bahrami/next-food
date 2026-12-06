"use client"
import React from 'react'
import { useForm } from "react-hook-form";
import api from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
type Prop = {
    userid: string
}
function DeleteUser({userid}:Prop) {
    const queryClient = useQueryClient();
   const router = useRouter();

    const FetchDeleteUser = async (id:string) => {
        const res = await api.delete(`/users/${id}` )
        return res.data
    }

    const DeleteUserMutation = useMutation({
        mutationFn: FetchDeleteUser,

        onSuccess: () => {
             toast.success("کاربر حذف شد");
             queryClient.invalidateQueries({ queryKey: ["users"] });
             router.refresh();
        },
        onError: () => {
    toast.error("خطا در حذف کاربر");
  },
    })

 const handleDeleteUser = async (id: string) => {
  const result = await Swal.fire({
    title: "آیا مطمئن هستید؟",
    text: "این کاربر برای همیشه حذف خواهد شد!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#6c757d",
    confirmButtonText: "بله، حذف شود",
    cancelButtonText: "انصراف",
  });

  if (result.isConfirmed) {
    DeleteUserMutation.mutate(id);
  }
};
  return (
   <>
    <button onClick={() => handleDeleteUser(userid)} className="badge text-bg-danger border-0">حذف</button>
   </>
  )
}

export default DeleteUser