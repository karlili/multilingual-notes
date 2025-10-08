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

  return (
    <div className="flex flex-col ">
      {children}

      <footer>
        {isAuth && (
          <div className="flex gap-2 place-items-end">
            <p className="text-xs">Logged in as {userEmail}</p>
            <p className="text-xs"> Logout </p>
          </div>
        )}
      </footer>
    </div>
  );
}
