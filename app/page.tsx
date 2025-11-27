"use client";
import React, { useState, useEffect } from 'react';
import { Search, FileText, Bell, ChevronDown, CheckCircle, XCircle } from 'lucide-react';
import Link from 'next/link';

interface Grade {
  id: number;
  subject: string;
  lecturer: string;
  grade: string;
  credits: number;
  tahun_ajaran: string;
  semester: string;
}

export default function AcademicGradeView() {
  const [selectedYear, setSelectedYear] = useState('Tahun Ajaran');
  const [selectedSemester, setSelectedSemester] = useState('Semester');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [grades, setGrades] = useState<Grade[]>([
    {
      id: 1,
      subject: "Pemrograman Dasar",
      lecturer: "Budi Santoso",
      grade: "A",
      credits: 3,
      tahun_ajaran: "2023/2024",
      semester: "1"
    },
    {
      id: 2,
      subject: "Matematika Dasar",
      lecturer: "Siti Aminah",
      grade: "B+",
      credits: 2,
      tahun_ajaran: "2023/2024",
      semester: "1"
    },
    {
      id: 3,
      subject: "Pengantar Teknologi Informasi",
      lecturer: "Joko Pratama",
      grade: "A-",
      credits: 3,
      tahun_ajaran: "2023/2024",
      semester: "1"
    }
  ]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState<string | null>(null);

return (
    <div className="min-h-screen bg-gray-50">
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
            <button
              onClick={() => {
                document.cookie = 'isAuthenticated=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
                window.location.href = '/login';
              }}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              Logout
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

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Grades List */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Rincian Nilai Akademik
              </h1>
              <p className="text-gray-600 text-sm md:text-base">
                Lihat nilai berdasarkan tahun ajaran & semester
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-500"
                >
                  <option>Tahun Ajaran</option>
                  <option>2023/2024</option>
                  <option>2022/2023</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-700 pointer-events-none" />
              </div>

              <div className="relative flex-1">
                <select
                  value={selectedSemester}
                  onChange={(e) => setSelectedSemester(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-500"
                >
                  <option>Semester</option>
                  <option>Semester 1</option>
                  <option>Semester 2</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-700 pointer-events-none" />
              </div>

              <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors whitespace-nowrap">
                Unduh transkrip
              </button>
            </div>

            {/* Grade Cards */}
              <div className="space-y-4">
                {grades.map((grade, index) => (
                  <div
                    key={grade.id}
                    className="bg-white rounded-lg p-4 md:p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    {/* HEADER – klik untuk buka/tutup */}
                    <div
                      className="flex items-center justify-between cursor-pointer"
                      onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    >
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">{grade.subject}</h3>
                        <p className="text-sm text-gray-600">Dosen: {grade.lecturer}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold text-xl">{grade.grade}</span>
                        </div>

                        <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                          {grade.credits} SKS
                        </div>

                        {/* ARROW */}
                        <ChevronDown
                          className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${
                            openIndex === index ? "rotate-180" : "rotate-0"
                          }`}
                        />
                      </div>
                    </div>

                    {/* DROPDOWN – SMOOTH ANIMATION */}
                    <div
                      className={`transition-all duration-300 overflow-hidden ${
                        openIndex === index ? "max-h-40 opacity-100 mt-4" : "max-h-0 opacity-0"
                      }`}
                    >
                      <div className="p-4 border-t border-gray-200 text-sm text-gray-700">
                        Tahun Ajaran: {grade.tahun_ajaran} | Semester: {grade.semester}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          {/* Right Column - Student Info */}
          <div className="space-y-6">
            {/* Student Card */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="flex items-start gap-4 mb-3">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=yoga"
                  alt="Student"
                  className="w-16 h-16 rounded-full"
                />
                <div className="flex-1">
                  <h2 className="font-bold text-lg text-gray-900 mb-1">
                    Hai, Yoga Pratama
                  </h2>
                  <p className="text-sm text-gray-600 mb-2">
                    Saat ini anda berada di semester 1
                  </p>
                  <Link href="/profile">
                  <button className="text-blue-600 text-sm font-medium hover:underline">
                    Lihat detail
                  </button>
                </Link>
                </div>
              </div>
              <div className="bg-yellow-100 border border-yellow-300 rounded-lg p-3">
                <p className="text-sm text-gray-700 mb-1">
                  Mahasiswa belum melengkapi biodata.
                </p>
                <button className="text-blue-600 text-sm font-medium hover:underline">
                  Lengkapi disini
                </button>
              </div>
            </div>

            {/* Treasury Card */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Khazanah</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Link href="/khazanah">
                  <div className="flex items-center gap-2 text-green-600 cursor-pointer hover:opacity-80">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Terverifikasi</span>
                  </div>
                </Link>
                  <span className="text-2xl font-bold text-gray-900">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-red-600">
                    <XCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Tidak Terveri...</span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">0</span>
                </div>
              </div>
            </div>

            {/* Rubric Card */}
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Rubik</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Link href="/rubik">
                  <div className="flex items-center gap-2 text-green-600 cursor-pointer hover:opacity-80">
                    <CheckCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Terverifikasi</span>
                  </div>
                </Link>
                  <span className="text-2xl font-bold text-gray-900">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-red-600">
                    <XCircle className="w-5 h-5" />
                    <span className="text-sm font-medium">Tidak Terveri...</span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
