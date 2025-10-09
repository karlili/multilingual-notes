export default async function ProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="p-5 flex flex-col gap-5">
      {/* <h1 className="text-2xl">      <Link href="/notes">All Notes</Link></h1> */}
      {children}
    </div>
  );
}
