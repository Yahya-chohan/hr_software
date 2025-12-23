"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function EmployeePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const role = localStorage.getItem("role");

  if (role !== "employee") {
    router.push("/login");
    return;
  }

  const id = localStorage.getItem("employeeId");
  const employees = JSON.parse(localStorage.getItem("employees") || "[]");
  const emp = employees.find((e) => e.id === id);

  setUser(emp);
  setLoading(false);
}, []);

if (loading) return <p>Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Employee Dashboard</h1>

      <button className="bg-red-500 text-white p-2" onClick={logout}>
        Logout
      </button>

      <h2 className="mt-6 font-bold">Your Profile</h2>
      <div className="border p-3 mt-2">
        <p>Name: {user.name}</p>
        <p>ID: {user.id}</p>
        <p>Password: {user.password}</p>
      </div>
    </div>
  );
}
