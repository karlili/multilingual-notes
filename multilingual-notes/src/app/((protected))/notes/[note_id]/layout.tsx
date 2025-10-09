import { logout } from "@/actions/authentication";
import { verifySession } from "@/actions/session";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="p-5 flex flex-col gap-5">
      {children}

      <footer className="mt-2">
        <div className="mt-2">
          <Link href="/notes">All Notes</Link>
        </div>
      </footer>
    </div>
  );
}
