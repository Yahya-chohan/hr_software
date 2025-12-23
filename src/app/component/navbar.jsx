"use client";

import Link from "next/link";
import { useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/contexts/AuthContext";
import Image from "next/image";

export default function Navbar() {
  const router = useRouter();
  const { currentUser, logout } = useContext(AuthContext);

  return (
    <nav className="flex gap-6 p-4 bg-gray-100 shadow">
       <Image
        src="/logo.jfif"
        alt="Logo"
        width={100}
        height={100}
        className=""
      />
      {currentUser?.role === "admin" && (
        <>
          <Link href="/user">Users</Link>
          <Link href="/user/add">Add User</Link>
        </>
      )}

      {currentUser && <Link href="/profile">Profile</Link>}

      {currentUser ? (
        <button
          onClick={() => {
            logout();
            router.push("/login");
          }}
          className="text-red-500 hover:text-red-700"
        >
          Logout
        </button>

      ) :
     
       (
         
        <Link href="/login" className="text-2xl font-bold mb-4 text-blue-900 m-5">Login</Link>
      )}  

    </nav>
  );
}
