"use client";
import { useState, useEffect } from "react";
import { CldImage } from "next-cloudinary";

export default function BlogLanding() {
  const [blogPosts, setblogPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("/api/blog");
        if (!res.ok) {
          console.error("Failed to fetch Data");
          return;
        }
        const result = await res.json();
        setblogPosts(result);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-10 px-6 text-center">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-400 to-gray-200 bg-clip-text text-transparent px-8 py-4 rounded-lg">
          Our Blog
        </h2>
        <p className="text-xl text-gray-400 mt-4">
          Insights, thoughts, and trends from our team.
        </p>
      </section>

      {/* Blog Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article
              key={post._id}
              className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
            >
              {post.image && (
                <CldImage
                  src={post.image}
                  width={800}
                  height={400}
                  crop="fill"
                  alt={post.title}
                />
              )}

              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">{post.title}</h3>
                <p className="text-gray-400 leading-relaxed">{post.content}</p>
                <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 rounded-lg transition-colors">
                  Read more
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
