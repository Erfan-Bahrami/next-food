"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "@/lib/api";
import { Mutation, useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import  { useState } from "react";
import {
  addUserSchema,
  type AddUserFormData,
} from "@/schema/addUserSchema";

import type { User } from "../../../type/user";

type Props = {
  user: User;
};
import { useRouter } from "next/navigation";
;
export default function EditUser({ user }: Props) {
     const queryClient = useQueryClient();
    const [showModal, setShowModal] = useState(false);
    
       const router = useRouter();
    const {
  register,
  handleSubmit,
  reset,
  formState: { errors },
} = useForm<AddUserFormData>({
  resolver: zodResolver(addUserSchema),
  defaultValues: {
    name: user.name,
    email: user.email,
    password: user.password,
    role: user.role,
  },
});

const FetchEditUser = async (user:User) => {
    const res = await api.patch(`/users/${user.id}`, user)
    return res.data
}

const EditUserMutation = useMutation({
    mutationFn: FetchEditUser,

    onSuccess: () => {
        toast.success("succes")
         queryClient.invalidateQueries({ queryKey: ["users"] });
             router.refresh();
    setShowModal(false);
    },

    onError: () => {
       toast.error("خطا در ویرایش کاربر");
    }
})

const HandleEditUser = (data: AddUserFormData) => {
  EditUserMutation.mutate({
    ...user,
    ...data,
  });
};
 return (
  <>
    {/* دکمه ویرایش */}
    <button
      type="button"
      className="badge btn-primary border-0"
      onClick={() => setShowModal(true)}
    >
      ویرایش
    </button>

    {/* Modal */}
    {showModal && (
      <div
        className="modal fade show d-block"
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">

            <div className="modal-header">
                <button
                type="button"
                className="btn-close"
                onClick={() => setShowModal(false)}
              ></button>
              <h5 className="modal-title">ویرایش کاربر</h5>

              
            </div>

            <div className="modal-body">
              {/* فرم ویرایش را اینجا قرار می‌دهیم */}
              <p>ویرایش اطلاعات {user.name}</p>
              <form onSubmit={handleSubmit(HandleEditUser)}  id="edit-user-form">
  <div className="mb-3">
    <label className="form-label">نام کاربر</label>
    <input
      type="text"
      className="form-control"
      {...register("name")}
    />
    {errors.name && <small className="text-danger">{errors.name.message}</small>}
  </div>

  <div className="mb-3">
    <label className="form-label">ایمیل</label>
    <input
      type="email"
      className="form-control"
      {...register("email")}
    />
    {errors.email && <small className="text-danger">{errors.email.message}</small>}
  </div>

  <div className="mb-3">
    <label className="form-label">رمز عبور</label>
    <input
      type="password"
      className="form-control"
      {...register("password")}
    />
    {errors.password && <small className="text-danger">{errors.password.message}</small>}
  </div>

  <div className="mb-3">
    <label className="form-label">نقش کاربر</label>
    <select className="form-select" {...register("role")}>
      <option value="admin">مدیر</option>
      <option value="user">کاربر عادی</option>
    </select>
    {errors.role && <small className="text-danger">{errors.role.message}</small>}
  </div>
</form>
            </div>

            <div className="modal-footer">
                  <button
                type="submit"
  form="edit-user-form"
  className="btn btn-primary"
  disabled={EditUserMutation.isPending}
              >
               ثبت
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowModal(false)}
              >
                انصراف
              </button>
            </div>

          </div>
        </div>
      </div>
    )}
  </>
);
}