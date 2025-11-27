"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Search } from "lucide-react";
import { FileText, Bell } from "lucide-react";
import Link from "next/link";


export default function StatusSemesterPage() {
    const router = useRouter();
  return (
    <div className="min-h-screen bg-gray-100 ">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3L2 9v6c0 5.55 3.84 10.74 10 12 6.16-1.26 10-6.45 10-12V9l-10-6z"/>
              </svg>
            </div>
            <span className="font-bold text-xl text-gray-400">PMB</span>
          </div>

          <div className="flex-1 max-w-md mx-4 hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by report, student, etc"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400" 
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <FileText className="w-6 h-6 text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Bell className="w-6 h-6 text-gray-600" />
            </button>
            <div className="flex items-center gap-2 ml-2">
              <span className="text-sm text-gray-600 hidden sm:block">
                Ipsum<br/>Lorem
              </span>
              <Link href="/detprofile">
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold cursor-pointer hover:opacity-90 transition">
                IL
              </div>
            </Link>
            </div>
          </div>
        </div>
      </header>

<div className="max-w-7xl mx-auto">
<div className="mt-6 px-4 md:px-0 max-w-7xl mx-auto">
   <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-gray-700 px-4 py-2 mb-4 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>
  <h1 className="text-2xl text-gray-700 font-bold">Status Semester</h1>
  <p className="text-gray-500 text-sm">Data per Semester Mahasiswa</p>
</div>

      {/* Content Layout */}
      <div className="grid grid-cols-3 gap-6 mt-6">
        {/* Personal Information */}
        <div className="col-span-2 bg-white p-6 rounded-xl shadow-black">
          <h2 className="text-lg text-gray-600 font-semibold mb-4">Personal Information</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between border-b pb-2 text-gray-600">
              <span>NISN Number</span><span className="font-semibold text-gray-600">5200400</span>
            </div>
            <div className="flex justify-between border-b pb-2  text-gray-600">
              <span>Nama</span><span className="font-semibold">Yoga Pratama</span>
            </div>
            <div className="flex justify-between border-b pb-2  text-gray-600">
              <span>Program Studi</span><span className="font-semibold">Teknik Informatika</span>
            </div>
            <div className="flex justify-between border-b pb-2  text-gray-600">
              <span>Status Mahasiswa</span><span className="font-semibold">Aktif</span>
            </div>
            <div className="flex justify-between  text-gray-600">
              <span>Tahun Ajaran</span><span className="font-semibold">2025/1</span>
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
            <div className="w-16 h-16 bg-yellow-200 rounded-full" />
            <div>
              <p className="font-semibold text-sm  text-gray-700">Hai, Yoga Pratama</p>
              <p className="text-gray-500 text-xs">Saat ini anda berada di semester 1</p>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow text-sm space-y-2">
            <div className="flex justify-between border-b pb-2  text-gray-600">
              <span>Semester</span><span className="font-semibold">Satu</span>
            </div>
            <div className="flex justify-between border-b pb-2  text-gray-600">
              <span>Dosen Pembimbing</span><span className="font-semibold">Dr. John Deo</span>
            </div>
            <div className="flex justify-between border-b pb-2  text-gray-600">
              <span>SKS Lulus</span><span className="font-semibold">0/0.00</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Total SKS/IPK</span><span className="font-semibold">0/0.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="mt-8 bg-white p-6 rounded-xl shadow">
        <table className="w-full text-sm  text-gray-600">
          <thead>
            <tr className="border-b text-left  text-gray-600">
              <th className="p-2">No</th>
              <th>Periode</th>
              <th>Status</th>
              <th>Student ID</th>
              <th>SKS</th>
              <th>Enrollment Date</th>
              <th>Created</th>
              <th>Student</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {[1, 2, 3, 4].map((n) => (
              <tr key={n} className="border-b">
                <td className="p-2">{n}</td>
                <td>2025</td>
                <td>
                  <span className={`px-3 py-1 rounded-full text-white ${n === 1 ? "bg-red-500" : "bg-green-500"}`}>
                    {n === 1 ? "Nonaktif" : "Aktif"}
                  </span>
                </td>
                <td>394221D9-00{n}</td>
                <td>18</td>
                <td>{n === 3 ? "—" : n === 1 ? "Apr 20" : "Apr 21"}</td>
                <td>Mar 21, 3:0{n} AM</td>
                <td>student{n}@mail.com</td>
                <td>Lorem Ipsum</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    </div>
  );
}
