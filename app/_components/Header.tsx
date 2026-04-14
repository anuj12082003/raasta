"use client";
import { Button } from "@/components/ui/button";
import { SignInButton, UserButton, useUser } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const menuOptions = [
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
  { name: "Contact us", path: "/contact-us" },
];

function Header() {
  const {user}=useUser();
  const path=usePathname();
  return (
    <header className="flex justify-between items-center px-6 py-4 border-b">
      
      {/* Logo */}
      <div className="flex items-center gap-2">
        <h2 className="font-bold text-2xl">Raasta</h2>
      </div>

      {/* Menu */}
      <nav className="flex gap-8 items-center">
        {menuOptions.map((menu, index) => (
          <Link key={index} href={menu.path}>
            <h2 className="text-lg hover:scale-105 transition-all hover:text-primary">
              {menu.name}
            </h2>
          </Link>
        ))}
      </nav>

      {/* Button */}
      <div className="flex gap-5 items-center">
      {!user?<SignInButton mode="modal">
        <Button>Get Started</Button>
      </SignInButton> :
      path=='/create-new-trip'?
      <Link href={'/my-trips'}>
      <Button>My Trips</Button>
      </Link>
      :

      <Link href={'/create-new-trip'}>
      <Button>Create New Trip</Button>
      </Link>
      }
      <UserButton />

      </div>
      

    </header>
  );
}

export default Header;


