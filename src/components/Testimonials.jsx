"use client";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Nguyễn Văn A",
    role: "CEO StartupX",
    feedback: "Landing Page này giúp công ty tôi tăng tỷ lệ chuyển đổi lên 200%. Thiết kế hiện đại và dễ sử dụng.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Trần Thị B",
    role: "Marketing Manager",
    feedback: "Tôi có thể tạo trang web chuyên nghiệp chỉ trong vài phút mà không cần code. Rất tuyệt vời!",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "Phạm Văn C",
    role: "Freelancer",
    feedback: "Khách hàng của tôi cực kỳ hài lòng với giao diện. Tôi tiết kiệm được rất nhiều thời gian triển khai.",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Khách hàng nói gì?</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">Những phản hồi thực tế từ người dùng đã trải nghiệm sản phẩm.</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-8 rounded-3xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-lg hover:-translate-y-2 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-full border border-gray-300 dark:border-gray-600"
                />
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{t.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{t.role}</p>
                </div>
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                &quot;{t.feedback}&quot;
              </p>
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
