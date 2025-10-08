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

  const handleLogout = async () => {
    "use server";
    await logout();
  };

  return (
    <div className="flex flex-col ">
      {children}

      <footer>
        {isAuth && (
          <div className="flex gap-2 place-items-end">
            <p className="text-xs">Logged in as {userEmail}</p>
            <p className="text-xs">
              <button onClick={handleLogout}> Logout </button>
            </p>
          </div>
        )}
      </footer>
    </div>
  );
}
