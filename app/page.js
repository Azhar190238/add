"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Modal } from "antd";
import { Confetti } from "../components/magiui/success";
import "antd/dist/reset.css";

const ads = [
  {
    title: "🎉 হারবে সবাই স্বাদের কাছে 💰",
    image: "/4.png",
    url: "/",
    subtitle: "আপনার জেতা উপভোগ করুন 🏆✨",
  },
];

export default function LandingPage() {
  const [ad, setAd] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * ads.length);
    setAd(ads[randomIndex]);

    // Open modal immediately on page load
    setIsModalOpen(true);
  }, []);

  if (!ad)
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        Loading ad...
      </div>
    );

  const handleClose = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 flex flex-col items-center justify-center p-4 relative">
      <p className="text-4xl font-extrabold mb-6 z-10 text-gray-800">
        🚀 Welcome to Our Landing Page!
      </p>

      {/* Main ad card */}
      <div className="ad-container border p-4 bg-white rounded-3xl shadow-xl text-center hover:shadow-2xl transition-shadow duration-300 z-10">
        <a href={ad.url}>
          <Image
            src={ad.image}
            alt={ad.title}
            width={400}
            height={300}
            className="mx-auto mb-2 rounded-xl"
          />
        </a>
        <h3 className="text-2xl font-bold">{ad.title}</h3>
        <p className="text-lg text-gray-600 mt-2">{ad.subtitle}</p>
      </div>

      {/* Background Confetti */}
      <Confetti className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Ant Design Modal */}
      <Modal
        open={isModalOpen}
        onCancel={handleClose}
        footer={null}
        closable={true}
        centered
        width={550}
        bodyStyle={{
          padding: 0,
          position: "relative",
          overflow: "hidden",
          borderRadius: "2rem",
        }}
      >
        {/* Confetti inside modal */}
       

        {/* Animate modal content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="p-6 text-center relative bg-gradient-to-tr from-yellow-50 via-pink-50 to-purple-50"
        >
          {/* Modal Content */}
          <a href={ad.url}>
            <motion.div
              className="relative w-full h-[300px] mb-4"
              whileHover={{ scale: 1.05, rotate: [0, 5, -5, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: "loop" }}
            >
              <Image
                src={ad.image}
                alt={ad.title}
                width={500}
                height={500}
                className="rounded-2xl h-[240px] shadow-2xl"
              />
            </motion.div>
          </a>
 <Confetti className="absolute inset-0 w-full h-full pointer-events-none" />
          <motion.h3
            className="text-3xl font-extrabold text-center text-green-600 animate-bounce"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {ad.title}
          </motion.h3>

          <motion.p
            className="text-lg text-gray-700 mt-2 animate-pulse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {ad.subtitle}
          </motion.p>

          <motion.div
            className="mt-4 text-4xl animate-pulse"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 10 }}
          >
            💰🏆✨🎯
          </motion.div>
        </motion.div>
      </Modal>
    </div>
  );
}
