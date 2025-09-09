// src/components/CTA.jsx
import React from "react";

export default function CTA(){
  return (
    <section className="py-16 bg-gradient-to-r from-indigo-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h3 className="text-2xl font-bold">Like what you see?</h3>
        <p className="mt-2 text-gray-600">Let's build something together.</p>
        <div className="mt-6">
          <a href="#" className="bg-indigo-600 text-white px-6 py-3 rounded">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
