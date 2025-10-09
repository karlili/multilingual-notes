"use client";
import Link from "next/link";

import { User, UserSchema } from "@/domain/User";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { redirect, useRouter } from "next/navigation";
import { authenticateUser } from "@/actions/authentication";
import { navigate } from "@/actions/navigation";

export default function LoginForm({}) {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<User>({
    defaultValues: {},
    resolver: zodResolver(UserSchema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      const result = await authenticateUser(data);
      router.push("/notes");
    } catch (error) {
      console.log(error);
      setError("root", {
        message:
          "An error occurred while creating the user. Try using another email address",
      });
    }
  };

  return (
    <div className="font-sans items-center justify-items-center min-h-screen p-8 gap-16 sm:p-20">
      <div className="m-8 p-8 rounded-md flex flex-col gap-5 w-full max-w-md">
        <h2 className="text-2xl">Login</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-2 pt-2 pb-2">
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
              {isSubmitting ? "Authenticating" : "Login"}
            </button>
            {errors.root && (
              <p className="text-red-500">{errors.root.message}</p>
            )}
          </div>
        </form>
        <div className="flex flex-col gap-2 pt-2 pb-2">
          <p>
            <Link href="/account/new">
              Create an account and start taking notes
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
