"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import api from "@/lib/api";
import { messageSchema, type MessageFormData } from "@/schema/messageSchema";

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MessageFormData>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const messageMutation = useMutation({
    mutationFn: async (data: MessageFormData) => {
      const res = await api.post("/messages", {
        ...data,
        createdAt: new Date().toISOString(),
      });

      return res.data;
    },
    onSuccess: () => {
      toast.success("پیام شما با موفقیت ارسال شد");
      reset();
    },
    onError: () => {
      toast.error("ارسال پیام با خطا مواجه شد");
    },
  });

  const onSubmit = (data: MessageFormData) => {
    messageMutation.mutate(data);
  };

  
return (
  <>
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="row g-3">
        <div className="col-sm-6">
          <label className="flbl">نام *</label>
          <input
            type="text"
            className="fctrl"
            placeholder="Eran"
            {...register("name")}
          />
          {errors.name && (
            <small className="text-danger">{errors.name.message}</small>
          )}
        </div>

        <div className="col-sm-6">
          <label className="flbl">آدرس ایمیل *</label>
          <input
            type="email"
            className="fctrl"
            placeholder="you@email.com"
            {...register("email")}
          />
          {errors.email && (
            <small className="text-danger">{errors.email.message}</small>
          )}
        </div>

        <div className="col-sm-6">
          <label className="flbl">شماره تماس</label>
          <input
            type="tel"
            className="fctrl"
            placeholder="+98"
            {...register("phone")}
          />
        </div>

        <div className="col-sm-6">
          <label className="flbl">موضوع *</label>
          <select className="fctrl" {...register("subject")}>
            <option value="">انتخاب موضوع</option>
            <option value="general">پرسش کلی</option>
            <option value="catering">تهیه و تدارک غذا</option>
            <option value="feedback">بازخورد</option>
            <option value="partnership">مشارکت</option>
            <option value="press">رسانه &amp; مطبوعات</option>
          </select>
          {errors.subject && (
            <small className="text-danger">{errors.subject.message}</small>
          )}
        </div>

        <div className="col-12">
          <label className="flbl">پیام *</label>
          <textarea
            className="fctrl"
            rows={5}
            placeholder="Write your message here..."
            {...register("message")}
          />
          {errors.message && (
            <small className="text-danger">{errors.message.message}</small>
          )}
        </div>

        <div className="col-12">
          <button
            type="submit"
            className="btn-red"
            id="ctcBtn"
            disabled={messageMutation.isPending}
          >
            <i className="fas fa-paper-plane"></i>
            {messageMutation.isPending ? "در حال ارسال..." : "ارسال پیام"}
          </button>
        </div>
      </div>
    </form>

    {messageMutation.isSuccess && (
      <div className="sucmsg" id="ctcOk">
        <i className="fas fa-check-circle"></i>
        <p>پیام ارسال شد! در عرض ۲ ساعت پاسخ می‌دهیم</p>
      </div>
    )}
  </>
);

}