
"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginSchema,
  type LoginFormData,
} from "@/schema/loginSchema";

import "@/styles/auth.css";
import Link from "next/link";
import api from "@/lib/api";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

export type LoginPayload = {
  email: string;
  password: string;
};
const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });


const FetchLogin = async (data: LoginFormData) => {
  const res = await api.get("/users");

  console.log("Form Data:", data);
  console.log("Users:", res.data);

  const user = res.data.find(
    (user: { email: string; password: string }) => {
      const emailMatch =
        user.email.trim().toLowerCase() ===
        data.email.trim().toLowerCase();

      const passwordMatch = user.password === data.password;

      console.log({
        emailMatch,
        passwordMatch,
      });

      return emailMatch && passwordMatch;
    }
  );

  console.log("Found User:", user);

  return user;
};

const LoginMutation = useMutation({
  mutationFn: FetchLogin,

 onSuccess: (user) => {
  if (user) {
    localStorage.setItem(
  "user",
  JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  })
);
    reset();
    toast.success("Login Successful");
    router.push("/");
  } else {
    toast.error("Email or password is incorrect");
  }
},

  onError: () => {
    toast.error("Login Failed");
  },
});

  
 const onSubmit = (data:LoginFormData) => {
   LoginMutation.mutate(data)
 }
  return (
    <div className="auth-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h2>خوش آمدید</h2>
            <p>ورود به حساب کاربری</p>
          </div>

          <form
            className="login-form"
            id="loginForm"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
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
                  type={showPassword ? "text" : "password"}
                  id="password"
                  autoComplete="current-password"
                  placeholder=" "
                  aria-invalid={!!errors.password}
                  aria-describedby="passwordError"
                  {...register("password")}
                />

                <label htmlFor="password">رمز عبور</label>

                <button
                  type="button"
                  className="password-toggle"
                  id="passwordToggle"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                  aria-pressed={showPassword}
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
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

            {/* Remember & Forgot Password */}
            <div className="form-options">
              <label className="remember-wrapper">
                <input
                  type="checkbox"
                  id="remember"
                  name="remember"
                />

                <span className="checkbox-label">
                  <span className="checkmark"></span>
                  مرا به یاد داشته باش
                </span>
              </label>

              <Link
                href="/reset-password"
                className="forgot-password"
              >
                فراموشی رمز عبور؟
              </Link>
            </div>

            {/* Submit */}
            <button type="submit" className="login-btn btn">
              <span className="btn-text">ورود به حساب</span>
              <span className="btn-loader"></span>
            </button>
          </form>

          <div className="divider">
            <span>یا ادامه با</span>
          </div>

          <div className="social-login">
            <button
              type="button"
              className="social-btn google-btn"
              data-action="social"
              data-provider="Google"
            >
              <span className="social-icon google-icon"></span>
              Google
            </button>

            <button
              type="button"
              className="social-btn github-btn"
              data-action="social"
              data-provider="GitHub"
            >
              <span className="social-icon github-icon"></span>
              GitHub
            </button>
          </div>

          <div className="signup-link">
            <p>
              حساب ندارید؟{" "}
              <Link href="/register" data-action="signup">
                ثبت نام
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
