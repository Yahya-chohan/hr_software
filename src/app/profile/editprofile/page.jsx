"use client"; // Add this at the top of the file

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function EditProfile() {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    dateOfBirth: "",
    image: null,
    bio: "", 
  });
  const router = useRouter();

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (!currentUser) {
      router.push("/login");
    } else {
      setUser(currentUser);
      setFormData({
        name: currentUser.name,
        email: currentUser.email,
        dateOfBirth: currentUser.dateOfBirth || "",
        image: currentUser.image || null,
        bio: currentUser.bio || "", // Added bio to setFormData
      });
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData((prevData) => ({
      ...prevData,
      image: file,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save updated data to localStorage or backend
    const updatedUser = {
      ...user,
      ...formData,
    };

    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    // Redirect to profile page
    router.push("/profile");
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="m-5 border-2 p-5">
      <h1 className="text-2xl font-bold mb-4">Edit Profile</h1>

      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="border p-2 w-full"
          />
        </div>

        <div className="mb-4">
          <label className="block">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="border p-2 w-full"
          />
        </div>

        <div className="mb-4">
          <label className="block">Date of Birth</label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleInputChange}
            className="border p-2 w-full"
          />
        </div>

        <div className="mb-4">
          <label className="block">Profile Picture</label>
          <input
            type="file"
            onChange={handleFileChange}
            className="border p-2 w-full"
          />
        </div>

        {/* New input field for Bio */}
        <div className="mb-4">
          <label className="block">Detail</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleInputChange}
            className="border p-2 w-full"
            rows="4"
            placeholder="Tell us about yourself..."
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white p-2 rounded mt-4"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
}
