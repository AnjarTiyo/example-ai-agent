'use client';

import { useState } from 'react';

export default function Hero() {
  return (
    <div className="container mx-auto px-4 py-16">
      <nav className="flex justify-between items-center mb-16">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">T</span>
          </div>
          <span className="text-2xl font-bold text-gray-800">TicketSupport</span>
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#features" className="text-gray-600 hover:text-blue-600 transition">Fitur</a>
          <a href="#pricing" className="text-gray-600 hover:text-blue-600 transition">Harga</a>
          <a href="#about" className="text-gray-600 hover:text-blue-600 transition">Tentang</a>
        </div>
        <div className="flex space-x-4">
          <button className="px-4 py-2 text-blue-600 hover:text-blue-700 transition">
            Masuk
          </button>
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg">
            Mulai Gratis
          </button>
        </div>
      </nav>

      <div className="flex flex-col md:flex-row items-center justify-between mt-20">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Kelola
            <span className="text-blue-600"> Ticket Support</span>
            <br />
            Dengan Mudah
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Sederhanakan layanan pelanggan Anda dengan sistem ticketing kami yang canggih. 
            Lacak, prioritaskan, dan selesaikan masalah lebih cepat dari sebelumnya.
          </p>
          <div className="flex space-x-4">
            <button className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-xl font-semibold">
              Coba Gratis Sekarang
            </button>
            <button className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition font-semibold">
              Lihat Demo
            </button>
          </div>
          <div className="flex space-x-8 mt-8">
            <div>
              <p className="text-3xl font-bold text-gray-900">10K+</p>
              <p className="text-gray-600">Pengguna Aktif</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">99.9%</p>
              <p className="text-gray-600">Uptime</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-gray-900">24/7</p>
              <p className="text-gray-600">Dukungan</p>
            </div>
          </div>
        </div>
        
        <div className="md:w-1/2 flex justify-center">
          <div className="relative">
            <div className="w-96 h-96 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl shadow-2xl transform rotate-3">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white rounded-2xl p-8 shadow-xl w-80 transform -rotate-3">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-800">Ticket Baru</h3>
                    <span className="px-3 py-1 bg-green-100 text-green-600 rounded-full text-sm font-semibold">
                      Terbuka
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-200 rounded w-full"></div>
                    <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-blue-200 rounded-full"></div>
                        <div className="h-2 bg-gray-200 rounded w-24"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
