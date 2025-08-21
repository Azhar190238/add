"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const ads = [
  {
    title: "হারবে সবাই স্বাদের কাছে",
    image: "/fc97a140-55a4-4032-a643-c39ba2ec2d3e.png", 
    url: "/ad/1",
  },
];

export default function LandingPage() {
  const [ad, setAd] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * ads.length);
    setAd(ads[randomIndex]);
    setShowModal(true);
  }, []);

  if (!ad) return <div className="min-h-screen bg-white flex items-center justify-center">Loading ad...</div>;

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-6">Landing Page</h1>

      {/* Main ad card */}
      <div className="ad-container border p-4 bg-white rounded shadow-md text-center hover:shadow-xl transition-shadow duration-300">
        <Link href={ad.url}>
          <Image
            src={ad.image}
            alt={ad.title}
            width={400}
            height={300}
            className="mx-auto mb-2 rounded-lg"
          />
        </Link>
        <h3 className="text-xl font-semibold">{ad.title}</h3>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white rounded-2xl p-6 max-w-lg w-full relative shadow-2xl"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.7, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold text-2xl"
                onClick={() => setShowModal(false)}
              >
                &times;
              </button>

              {/* Ad Content */}
              <Link href={ad.url}>
                <motion.div whileHover={{ scale: 1.05 }} className="relative w-full h-[300px] mb-4">
                  <Image
                    src={ad.image}
                    alt={ad.title}
                    fill
                    className="rounded-lg object-contain shadow-lg"
                  />
                </motion.div>
              </Link>

              <motion.h3
                className="text-2xl font-bold text-center"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {ad.title}
              </motion.h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
