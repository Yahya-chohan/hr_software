"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Profile() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    // Fetching user from localStorage
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      router.push("/login");
    } else {
      setUser(currentUser);
    }
  }, []); // Only run on initial load

  if (!user) return <p>Loading...</p>;

  return (
    <div className="m-5 border-2 p-5  rounded-3xl max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <img
        src={user.image || "/default.png"}
        alt={user.name}
        className="w-64 h-64 object-cover rounded"
      />
      <h2 className="font-bold text-xl mt-2">{user.name}</h2>
      <p>{user.email}</p>
         {user.dateOfBirth && <p className="mt-2">Date of birth:{user.dateOfBirth}</p>}
      {user.bio && <p className="mt-2">User Detail :  {user.bio}</p>} {/* Show Bio if available */}
      <button
        onClick={() => router.push("/profile/editprofile")}
        className=" rounded-[3px] mt-2 w-[120px] bg-blue-500 text-amber-50"
      >
        Edit profile
      </button>
      <p>Role: {user.role}</p>
    </div>
  );
}
