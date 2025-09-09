import React from "react";
import { motion } from "framer-motion";

export default function Hero(){
  return (
    <section className="pt-20">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center min-h-[70vh]">
        {/* left text */}
        <div>
          <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.7}} className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            We build <span className="text-indigo-600">beautiful</span> and <span className="text-indigo-500">usable</span> digital products.
          </motion.h1>

          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.2}} className="mt-6 text-gray-600 max-w-xl">
            We craft pixel-perfect websites, interfaces and experiences that convert users into customers. Responsive, accessible and fast.
          </motion.p>

          <motion.div className="mt-8 flex gap-4">
            <motion.a href="#" className="bg-indigo-600 text-white px-5 py-3 rounded shadow hover:bg-indigo-500" whileHover={{ scale: 1.03 }}>
              View our work
            </motion.a>
            <motion.a href="#" className="px-5 py-3 rounded border border-gray-200 text-gray-700" whileHover={{ scale: 1.03 }}>
              Learn more
            </motion.a>
          </motion.div>
        </div>

        {/* right image / mockup */}
        <motion.div initial={{scale:0.9, opacity:0}} animate={{scale:1, opacity:1}} transition={{delay:0.3}} className="flex justify-center">
          <div className="w-full max-w-md bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 shadow-2xl">
            <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=80" alt="mock" loading="lazy" className="rounded-lg shadow-lg" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
