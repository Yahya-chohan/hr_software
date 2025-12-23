"use client";

import { useState } from "react";
import { getUsers } from "@/helpers/localStorage";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { AuthContext } from "@/contexts/AuthContext";
import Image from "next/image";


export default function Login() { 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const { login } = useContext(AuthContext); // ✅ Use Context

  function handleLogin(e) {
    e.preventDefault();

    const adminEmail = "admin@hr.com";
    const adminPassword = "admin123";

    // Admin login
    if (email === adminEmail && password === adminPassword) {
      const adminUser = { email: adminEmail, role: "admin" };
      login(adminUser); // ✅ Update context + localStorage
      router.push("/user");
      return;
    }

    // Regular users
    const users = getUsers(); // Get all saved users
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      login({ ...user, role: "user" }); // ✅ Update context
      router.push("/profile");
    } else {
      // alert("Invalid Email or Password");
    }
  }

  return (
   
    <div className="p-6 max-w-sm mx-auto border-2 rounded-3xl mt-9 bg-amber-100">

    <Image
  src="/logo.jfif"
  alt="Logo"
  width={120}
  height={120}
  className="mx-auto"
/>
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="p-2 border rounded"
          required
        />
        <button className="bg-blue-500 text-white p-2 rounded">Login</button>
      </form>
    </div>
    
  );
}
