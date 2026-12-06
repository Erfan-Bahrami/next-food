
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterFormData,
} from "@/schema/registerSchema";
import "@/styles/auth.css";
  import api from "@/lib/api";
import { useMutation , useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";


export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
  role: "admin" | "user";
}

const SignUpForm = () => {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

 



 const FetchRegister = async(data:RegisterPayload) => {
    const res = await api.post("/users", data)
    return res.data
}

const RegisterMutation = useMutation({
    mutationFn:FetchRegister,
    onSuccess: () => {
        toast.success("srccuse"),
         reset()
          queryClient.invalidateQueries({
      queryKey: ["users"],
     
    });
    },
    onError: () => {
        toast.error("field")
    }
})

const HandleRegister = (data:RegisterPayload) => {
    RegisterMutation.mutate(data)
}

const onSubmit = (data: RegisterFormData) => {
  const { confirmPassword, ...registerData } = data;

  HandleRegister({
    ...registerData,
    role: "user",
  });
};
  return (
    <div className="auth-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h2>ساخت اکانت جدید</h2>
            <p>اطلاعات خود را وارد کنید</p>
          </div>

          <form
            className="login-form"
            id="registerForm"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
            {/* Full Name */}
            <div className="form-group">
              <div className="input-wrapper">
                <input
                  type="text"
                  id="name"
                  placeholder=" "
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby="nameError"
                  {...register("name")}
                />
                <label htmlFor="name">نام کاربری</label>
                <span className="focus-border"></span>
              </div>

              {errors.name && (
                <span className="error-message" id="nameError">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Email */}
            <div className="form-group">
              <div className="input-wrapper">
                <input
                  type="email"
                  id="email"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder=" "
                  aria-invalid={!!errors.email}
                  aria-describedby="emailError"
                  {...register("email")}
                />
                <label htmlFor="email">آدرس ایمیل</label>
                <span className="focus-border"></span>
              </div>

              {errors.email && (
                <span className="error-message" id="emailError">
                  {errors.email.message}
                </span>
              )}
            </div>

            {/* Password */}
            <div className="form-group">
              <div className="input-wrapper password-wrapper">
                <input
                  type="password"
                  id="password"
                  autoComplete="new-password"
                  placeholder=" "
                  aria-invalid={!!errors.password}
                  aria-describedby="passwordError"
                  {...register("password")}
                />
                <label htmlFor="password">رمز ورود</label>

                <button
                  type="button"
                  className="password-toggle"
                  id="passwordToggle"
                  aria-label="Show password"
                  aria-pressed="false"
                >
                  <span className="eye-icon"></span>
                </button>

                <span className="focus-border"></span>
              </div>

              {errors.password && (
                <span className="error-message" id="passwordError">
                  {errors.password.message}
                </span>
              )}
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <div className="input-wrapper">
                <input
                  type="password"
                  id="confirmPassword"
                  autoComplete="new-password"
                  placeholder=" "
                  aria-invalid={!!errors.confirmPassword}
                  aria-describedby="confirmPasswordError"
                  {...register("confirmPassword")}
                />
                <label htmlFor="confirmPassword">
                  تکرار رمز ورود
                </label>
                <span className="focus-border"></span>
              </div>

              {errors.confirmPassword && (
                <span
                  className="error-message"
                  id="confirmPasswordError"
                >
                  {errors.confirmPassword.message}
                </span>
              )}
            </div>

            <button type="submit" className="login-btn btn">
              <span className="btn-text">ساخت اکانت</span>
              <span className="btn-loader"></span>
            </button>
          </form>

          <nav className="auth-navigation" aria-label="Account">
            <a href="/login">برگشت به صفحه ورود</a>
            <a href="/reset-password">فراموشی رمز عبور</a>
          </nav>

        </div>
      </div>
    </div>
  );
};

export default SignUpForm;
