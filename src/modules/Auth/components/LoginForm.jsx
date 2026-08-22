import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import { loginSchema } from "../schemas/authSchema";
import { loginApi } from "../api/authApi";
import useAuthStore from "../store/authStore";
import { ROLES } from "../constants/authConstants";

const LoginForm = () => {
  const navigate = useNavigate();

  const login = useAuthStore(
    (state) => state.login
  );

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm({
    resolver: zodResolver(loginSchema),

    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await loginApi(data);

      login(response);

      toast.success("Login successful");

      if (response.role === ROLES.DISTRIBUTOR) {
        navigate(
          "/distributor/dashboard",
          { replace: true }
        );

        return;
      }

      if (response.role === ROLES.WHOLESALER) {
        navigate(
          "/wholesaler/dashboard",
          { replace: true }
        );

        return;
      }

      navigate("/", {
        replace: true,
      });

    } catch (error) {
      console.error("Login failed:", error);

      const message =
        error?.response?.data?.message ||
        "Invalid email or password";

      toast.error(message);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >

      {/* Email */}

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Email
        </label>

        <div className="relative">

          <Mail
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            {...register("email")}
            className="w-full rounded-lg border border-gray-300 px-10 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
          />

        </div>

        {errors.email && (
          <p className="mt-1 text-sm text-red-500">
            {errors.email.message}
          </p>
        )}
      </div>


      {/* Password */}

      <div>

        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Password
        </label>

        <div className="relative">

          <Lock
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            id="password"
            type="password"
            placeholder="Enter your password"
            {...register("password")}
            className="w-full rounded-lg border border-gray-300 px-10 py-3 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
          />

        </div>

        {errors.password && (
          <p className="mt-1 text-sm text-red-500">
            {errors.password.message}
          </p>
        )}

      </div>


      {/* Submit */}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
      >

        {isSubmitting && (
          <Loader2
            size={18}
            className="animate-spin"
          />
        )}

        {isSubmitting
          ? "Signing in..."
          : "Sign In"}

      </button>

    </form>
  );
};

export default LoginForm;