"use client"; 
import React from 'react';
import { Search, FileText, Bell, Mail, Phone, GraduationCap, Calendar, CreditCard } from 'lucide-react';
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";


export default function DetProfile() {
   const router = useRouter();
  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3L2 9v6c0 5.55 3.84 10.74 10 12 6.16-1.26 10-6.45 10-12V9l-10-6z"/>
              </svg>
            </div>
            <span className="text-gray-500 font-bold text-xl">PMB</span>
          </div>

          <div className="flex-1 max-w-md mx-4 hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by report, student, etc"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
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
              <span className="text-sm text-gray-600 hidden sm:block text-right">
                <div className="font-medium">Ipsum</div>
                <div className="text-xs">Lorem</div>
              </span>
              <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                IL
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        {/* Page Header */}
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 text-gray-700 px-4 py-2 mb-4 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 md:mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              My Profile
            </h1>
            <p className="text-gray-600">View Your Profile Details</p>
          </div>
          <button className="mt-4 sm:mt-0 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium">
            Edit Profile
          </button>
        </div>

        {/* Profile Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Card - Profile Picture & Basic Info */}
          <div className="bg-white rounded-xl shadow-sm p-6 lg:p-8">
            <div className="flex flex-col items-center">
              {/* Profile Picture */}
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-blue-500 overflow-hidden mb-4">
                <img
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=john"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name */}
              <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">
                John Due
              </h2>

              {/* Email */}
              <div className="flex items-center gap-2 text-gray-600 mb-6">
                <Mail className="w-4 h-4" />
                <span className="text-sm">JohnDue@student.ac.id</span>
              </div>

              {/* Academic Info */}
              <div className="w-full space-y-4 pt-4 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-500 mb-1">Tahun Ajaran</p>
                    <p className="font-semibold text-gray-900">Semester 1</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-500 mb-1">Jurusan</p>
                    <p className="font-semibold text-gray-900">Teknik Informatika</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card - Personal Information */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6 md:p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Personal Information
            </h3>

            <div className="space-y-6">
              {/* NIM */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between py-4 border-b border-gray-200 gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-5 h-5 text-gray-600" />
                  </div>
                  <span className="text-gray-600 font-medium">NIM</span>
                </div>
                <span className="font-semibold text-gray-900 text-base sm:text-lg ml-13 sm:ml-0">5200400</span>
              </div>

              {/* Phone Number */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between py-4 border-b border-gray-200 gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-gray-600" />
                  </div>
                  <span className="text-gray-600 font-medium">Phone Number</span>
                </div>
                <span className="font-semibold text-gray-900 text-base sm:text-lg ml-13 sm:ml-0">081292005000</span>
              </div>

              {/* Education */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between py-4 border-b border-gray-200 gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-gray-600" />
                  </div>
                  <span className="text-gray-600 font-medium">Education</span>
                </div>
                <span className="font-semibold text-gray-900 text-base sm:text-lg ml-13 sm:ml-0">Belum Lulus</span>
              </div>

              {/* Joined at */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between py-4 border-b border-gray-200 gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5 text-gray-600" />
                  </div>
                  <span className="text-gray-600 font-medium">Joined at</span>
                </div>
                <span className="font-semibold text-gray-900 text-base sm:text-lg ml-13 sm:ml-0">22/05/2025</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}