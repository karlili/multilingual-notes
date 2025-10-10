import { logout } from "@/actions/authentication";
import { verifySession } from "@/actions/session";
import { redirect } from "next/navigation";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { isAuth, userEmail } = await verifySession();

  if (!isAuth) {
    redirect("/");
  }

  return <div className="flex flex-col ">{children}</div>;
}
