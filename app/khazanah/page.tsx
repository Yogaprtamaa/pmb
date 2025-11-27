"use client";
import { useState, DragEvent } from "react";
import Link from "next/link";
import lucide from "lucide-react";

export default function SubmitKhazanahPage() {
  const [image, setImage] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) setImage(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  return (
    <div className="min-h-screen bg-[#eae8e6] p-6 md:p-12">
      
      {/* BACK BUTTON */}
      <Link 
        href="/" 
        className="text-border flex items-center text-gray-700 mb-6 font-medium"
      >
         Kembali ke Dashboard
      </Link>

      {/* CONTAINER */}
      <div className="max-w-4xl mx-auto bg-[#eae8e6]">
        
        {/* TITLE */}
        <h1 className="text-4xl font-extrabold text-black">Submit Khazanak</h1>
        <p className="text-gray-600 mt-2">
          Kirimkan artikel khazanah kamu untuk di-review oleh admin.
        </p>

        <div className="mt-10 space-y-8">

          {/* Judul */}
          <div>
            <label className="block font-medium mb-1 text-gray-500">Judul Khazanah</label>
            <input
              type="text"
              placeholder="Tulis judul yang menarik"
              className="w-full p-3 border rounded-xl text-gray-500 bg-white focus:ring focus:ring-gray-300 outline-none"
            />
          </div>

          {/* Ringkasan */}
          <div>
            <label className="block font-medium mb-1 text-gray-500">Ringkasan Khazanah</label>
            <textarea
              rows={5}
              placeholder="Tulis ringkasan singkat (maks 200 karakter)"
              className="w-full p-3  text-gray-500 border rounded-xl bg-white focus:ring focus:ring-gray-300 outline-none"
            />
          </div>

          {/* Gambar Cover */}
          <div>
            <label className="text-gray-500 block font-medium mb-2">Gambar Cover</label>

            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`border-2 border-dashed rounded-xl p-10 text-center transition
              ${isDragging ? "border-gray-600 bg-gray-100" : "border-gray-300"}`}
            >
              {image ? (
                <p className="font-medium text-gray-700">
                  {image.name}
                </p>
              ) : (
                <div>
                  <div className="text-4xl mb-3">🖼️</div>
                  <p className="font-medium text-gray-700">
                    Pilih gambar atau drag and drop
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    Gambar cover maksimal 2MB
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Repeat Fields (Jika butuh – mengikuti desain kembar) */}
          <div>
            <label className="block font-medium mb-1 text-gray-500">Judul Khazanah</label>
            <input
              type="text"
              placeholder="Tulis judul yang menarik"
              className="w-full p-3 border rounded-xl text-gray-500 bg-white focus:ring focus:ring-gray-300 outline-none"
            />
          </div>

          <div>
            <label className="block font-medium mb-1 text-gray-500 ">Ringkasan Khazanah</label>
            <textarea
              rows={5}
              placeholder="Tulis ringkasan singkat (maks 200 karakter)"
              className="w-full p-3 border rounded-xl text-gray-500 bg-white focus:ring focus:ring-gray-300 outline-none"
            />
          </div>

        </div>
      </div>
    </div>
  );
}
