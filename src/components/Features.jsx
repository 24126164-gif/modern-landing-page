"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Smartphone } from "lucide-react";

const features = [
  {
    icon: <Zap className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
    title: "Hiệu suất vượt trội",
    description: "Trang web tải nhanh, tối ưu Core Web Vitals để mang lại trải nghiệm mượt mà.",
  },
  {
    icon: <Shield className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
    title: "Bảo mật cao",
    description: "Tích hợp các công nghệ bảo mật hiện đại, đảm bảo an toàn dữ liệu người dùng.",
  },
  {
    icon: <Smartphone className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />,
    title: "Responsive",
    description: "Thiết kế tương thích mọi thiết bị, từ desktop đến mobile.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-gray-900 dark:text-white mb-12"
        >
          Tính năng nổi bật
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white dark:bg-gray-950 rounded-xl shadow-lg p-8 hover:shadow-xl transition-all"
            >
              <div className="flex justify-center mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
