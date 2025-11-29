'use client';

import { Ticket, MessageSquare, BarChart3, Clock, Users, Shield } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Ticket className="w-8 h-8" />,
      title: 'Manajemen Ticket Cerdas',
      description: 'Organisir dan prioritaskan ticket dengan kategorisasi dan routing yang intelligent.'
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: 'Chat Real-time',
      description: 'Berkomunikasi secara langsung dengan tim dan pelanggan melalui chat terintegrasi.'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Analitik & Laporan',
      description: 'Lacak metrik performa dan buat laporan mendalam tentang operasi support Anda.'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Manajemen SLA',
      description: 'Atur dan monitor service level agreement untuk memastikan respons tepat waktu.'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Kolaborasi Tim',
      description: 'Bekerja bersama dengan mulus melalui catatan internal dan assignment ticket.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Keamanan Enterprise',
      description: 'Enkripsi setara bank dan protokol keamanan untuk melindungi data Anda.'
    }
  ];

  return (
    <div id="features" className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Semua yang Anda Butuhkan
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Fitur-fitur canggih untuk membantu Anda memberikan layanan pelanggan yang luar biasa
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-3xl p-12 text-center text-white shadow-2xl">
        <h3 className="text-3xl md:text-4xl font-bold mb-4">
          Siap Transformasi Layanan Support Anda?
        </h3>
        <p className="text-xl mb-8 text-blue-100">
          Bergabunglah dengan ribuan perusahaan yang sudah menggunakan TicketSupport
        </p>
        <button className="px-10 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition shadow-xl font-semibold text-lg">
          Mulai Sekarang - Gratis
        </button>
      </div>
    </div>
  );
}
