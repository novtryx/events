"use client";

import { useRouter, usePathname } from "next/navigation";
import Navbar from "./Navbar";
import { linksArray } from "@/utils/Arrays";

const NavbarUse = () => {
  const router = useRouter();
  const pathname = usePathname();

  // Hide navbar on login & register
const hiddenRoutes = ["/login", "/register"];

const hideNavbar =
  hiddenRoutes.includes(pathname) ||
  pathname.startsWith("/dashboard");

  
  if (hideNavbar) return null;

  return (
    <div>
      <Navbar
        links={linksArray}
        user={null}
        onLogin={() => router.push("/login")}
      />
    </div>
  );
};

export default NavbarUse;
