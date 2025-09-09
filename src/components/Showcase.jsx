// src/components/Showcase.jsx
import React from "react";

export default function Showcase(){
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">Selected Work</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-lg bg-gray-50 shadow">
            <h3 className="font-semibold">Project One</h3>
            <p className="mt-2 text-sm text-gray-600">A landing page for an e-commerce brand.</p>
          </div>
          <div className="p-6 rounded-lg bg-gray-50 shadow">
            <h3 className="font-semibold">Project Two</h3>
            <p className="mt-2 text-sm text-gray-600">A dashboard UI for analytics.</p>
          </div>
          <div className="p-6 rounded-lg bg-gray-50 shadow">
            <h3 className="font-semibold">Project Three</h3>
            <p className="mt-2 text-sm text-gray-600">A marketing site with animations.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
