"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const router = useRouter();

  // Check for token on mount
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [router]);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("content", content);
    if (image) formData.append("image", image);

    const token = localStorage.getItem("token");
    const res = await fetch("/api/posts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    setLoading(false);

    if (!res.ok) {
      alert("Failed to create post");
      return;
    }

    setTitle("");
    setContent("");
    setImage(null);
    alert("Post created successfully");
  };

  // Only render form if authenticated
  if (!isAuthenticated) return null;
  return (
    <div className="min-h-screen flex flex-col items-center py-12 px-4">
      <div className="max-w-2xl w-full">
        <h1 className="text-5xl font-bold text-center mb-4">Create Post</h1>
        <p className=" text-center text-lg mb-12">
          Share your thoughts with the big world
        </p>

        <div className="dark:bg-zinc-900 rounded-2xl p-8 border border-zinc-800">
          <h2 className="text-2xl font-semibold mb-2">Create Blog Article</h2>
          <p className="text-gray-400 mb-6">Create a new blog article</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="super cool title"
                className="w-full dark:bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Content</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="super cool blog content"
                rows={5}
                className="w-full dark:bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Image</label>
              <label className="block w-full dark:bg-zinc-800 border border-zinc-700 rounded-lg px-4 py-3 cursor-pointer hover:bg-zinc-750 transition">
                <span className="text-gray-400">
                  {image ? image.name : "Browse... No file selected."}
                </span>
                <input
                  type="file"
                  onChange={handleImageChange}
                  accept="image/*"
                  className="hidden"
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-lg transition duration-200"
            >
              {loading ? "Uploading..." : "Create Post"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
