import Link from "next/link";

export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="p-5 flex flex-col gap-5">
      <div className="">
        <Link href="/notes"> &lt; All Notes</Link>
      </div>
      {children}
    </div>
  );
}
