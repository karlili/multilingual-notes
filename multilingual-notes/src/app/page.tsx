import { verifySession } from "@/actions/session";
import LoginForm from "@/components/LoginForm";
import { redirect } from "next/navigation";

export default async function Home() {
  const { isAuth } = await verifySession();

  if (isAuth) redirect("/notes");

  return <LoginForm />;
}
