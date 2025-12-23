"use client";
import { useState, useEffect } from "react";
import { addUser } from "@/helpers/localStorage";
import { useRouter } from "next/navigation";

export default function AddUser() {
  const [form, setForm] = useState({ name: "", email: "", password: "", image: "" });
  const [currentUser, setCurrentUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!loggedInUser || loggedInUser.role !== "admin") {
      alert("Access denied!");
      router.push("/login");
    } else {
      setCurrentUser(loggedInUser);
    }
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    addUser({ ...form, id: Date.now() });
    alert("User added successfully!");
    setForm({ name: "", email: "", password: "", image: "" });
    router.push("/user");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Add New User</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-96">
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="p-2 border rounded" required/>
        <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="p-2 border rounded" required/>
        <input type="password" placeholder="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="p-2 border rounded" required/>
        <input placeholder="Image URL" value={form.image} onChange={e=>setForm({...form,image:e.target.value})} className="p-2 border rounded"/>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">Add User</button>
      </form>
    </div>
  );
}
