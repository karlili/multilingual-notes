"use client";

import { logout } from "@/actions/authentication";
import { Button } from "@/components/ui/button";

export default function LogoutButton() {
  const handleLogout = async () => {
    await logout();
  };

  return (
    <Button size="sm" variant="outline" onClick={handleLogout}>
      Logout
    </Button>
  );
}
