"use client";
import { useState, useEffect } from "react";
import { getUsers, deleteUser } from "@/helpers/localStorage";
import { useRouter } from "next/navigation";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!loggedInUser) {
      router.push("/login");
    } else if (loggedInUser.role !== "admin") {
      alert("Access denied!");
      router.push("/profile");
    } else {
      setCurrentUser(loggedInUser);
      setUsers(getUsers());
    }
  }, []);

  function handleDelete(id) {
    deleteUser(id);
    setUsers(getUsers());
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All Users</h1>
      {currentUser?.role === "admin" && (
        <button
          onClick={() => router.push("/user/add")}
          className="bg-green-500 text-white p-2 rounded mb-4"
        >
          Add User
        </button>
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {users.length === 0 && <p>No users added yet.</p>}
        {users.map((u) => (
          <div key={u.id} className="border p-4 rounded shadow">
            <img src={u.image || "/default.png"} alt={u.name} className="w-full h-40 object-cover rounded"/>
            <h2 className="font-bold mt-2">{u.name}</h2>
            <p>{u.email}</p>
            {currentUser?.role === "admin" && (
              <button
                onClick={() => handleDelete(u.id)}
                className="bg-red-500 text-white p-2 mt-2 rounded"
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
