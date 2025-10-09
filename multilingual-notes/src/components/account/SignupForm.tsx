"use client";
import { createUser } from "@/actions/authentication";
import { navigate } from "@/actions/navigation";
import { User, UserSchema } from "@/domain/User";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";

export default function SignupForm() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<User>({
    defaultValues: {},
    resolver: zodResolver(UserSchema),
  });

  const onSubmit: SubmitHandler<User> = async (data: FormData) => {
    try {
      const result = await createUser(data);
      navigate("/");
    } catch (error) {
      setError("root", {
        message:
          "An error occurred while creating the user. Try using another email address",
      });
    }
  };

  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 gap-16 sm:p-20">
      <div className="m-8 p-8 rounded-md flex flex-col gap-5 w-full max-w-md">
        <h2 className="text-2xl">Create Account</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-5 pt-2 pb-2">
            <label htmlFor="email">Email</label>
            <input
              {...register("email")}
              type="email"
              id="email"
              name="email"
              className="border-2 border-gray-300 rounded-md p-2"
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-2 pb-2">
            <label htmlFor="password">Password</label>
            <input
              {...register("password")}
              type="password"
              id="password"
              name="password"
              className="border-2 border-gray-300 rounded-md p-2"
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>
          <div className="flex flex-col gap-2 pt-2 pb-2">
            <button
              disabled={isSubmitting}
              type="submit"
              className="border-2 border-gray-300 bg-gray-800 rounded-md p-2"
            >
              {isSubmitting ? "Creating Account" : "Create Account"}
            </button>
            {errors.root && (
              <p className="text-red-500">{errors.root.message}</p>
            )}
          </div>
        </form>

        <div className="flex flex-col gap-2 pt-2 pb-2">
          <p>
            Already have an account? <Link href="/">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
