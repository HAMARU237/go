"use client";

import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [name, setName] = useState("Thanachai Phetthrong");
  const [about, setAbout] = useState(
    "นักศึกษาที่สนใจด้านการพัฒนาเว็บไซต์ เกม และ AI"
  );

  const [imageUrl, setImageUrl] = useState("/ga.jpg");

  return (
    <main className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
      <div className="w-full max-w-5xl bg-gray-900 rounded-3xl shadow-2xl overflow-hidden border border-gray-800">

        {/* Header */}
        <div className="h-40 bg-gradient-to-r from-blue-900 to-purple-900"></div>

        <div className="px-8 pb-8">
          {/* Profile */}
          <div className="flex flex-col items-center -mt-20">
            <Image
              src={imageUrl}
              alt="Profile"
              width={170}
              height={170}
              className="rounded-full border-4 border-gray-900 shadow-xl object-cover"
            />

            <h1 className="text-4xl font-bold text-white mt-4">
              {name}
            </h1>

            <p className="text-gray-400 mt-3 text-center max-w-xl">
              {about}
            </p>

            <div className="flex gap-3 mt-4">
              <span className="bg-blue-600 px-3 py-1 rounded-full text-sm text-white">
                Web Developer
              </span>

              <span className="bg-purple-600 px-3 py-1 rounded-full text-sm text-white">
                Game Developer
              </span>

              <span className="bg-green-600 px-3 py-1 rounded-full text-sm text-white">
                AI Enthusiast
              </span>
            </div>
          </div>

          {/* Edit Form */}
          <div className="mt-10 bg-gray-800 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6">
              Edit Profile
            </h2>

            <div className="space-y-5">
              <div>
                <label className="block text-gray-300 mb-2">
                  รูปภาพ
                </label>

                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg p-3"
                  placeholder="/ga.jpg"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  ชื่อ
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-2">
                  คำอธิบายตัวเอง
                </label>

                <textarea
                  rows={4}
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  className="w-full bg-gray-700 text-white border border-gray-600 rounded-lg p-3"
                />
              </div>

              <button
                className="
                  w-full
                  bg-blue-600
                  hover:bg-blue-700
                  text-white
                  font-semibold
                  py-3
                  rounded-lg
                  transition
                "
              >
                Save Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}