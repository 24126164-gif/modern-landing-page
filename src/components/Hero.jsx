"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="pt-32 pb-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white leading-tight">
            Tạo Landing Page hiện đại <br /> chỉ trong vài phút
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Sử dụng công cụ mạnh mẽ để xây dựng website chuyên nghiệp, tối ưu chuyển đổi và dễ dàng tùy chỉnh.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold flex items-center gap-2 hover:bg-indigo-700 transition-all">
              Bắt đầu ngay <ArrowRight size={20} />
            </button>
            <button className="px-6 py-3 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-300 dark:hover:bg-gray-700 transition-all">
              <PlayCircle size={20} /> Xem demo
            </button>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <Image
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000"
            alt="Hero background"
            width={2000}
            height={1200}
            priority
            loading="eager"
            className="rounded-3xl shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
}
