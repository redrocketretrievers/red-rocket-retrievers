"use client";

import React from "react";
import { motion } from "framer-motion";

export default function RedRocketRetrievers() {
  const scrollToContact = () => {
    const section = document.getElementById("contact");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-yellow-500 text-white py-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Red Rocket Retrievers
        </motion.h1>
        <p className="text-xl md:text-2xl mb-6">
          Golden Retriever Stud Service | Branching Acres Farms | Olympia, WA
        </p>
        <button
          onClick={scrollToContact}
          className="rounded-2xl px-6 py-3 text-lg bg-white text-red-600 hover:bg-gray-100 font-semibold"
        >
          Inquire About Stud Service
        </button>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-3xl font-semibold mb-6">About Our Program</h2>
        <p className="text-lg leading-relaxed">
          Red Rocket Retrievers is dedicated to preserving and improving the
          Golden Retriever breed through ethical, health-focused breeding.
          Our studs are raised on our family farm and selected for sound
          structure, stable temperament, and strong genetics.
        </p>
      </section>

      {/* Our Studs Section */}
      <section className="bg-gray-50 py-16 px-6">
        <h2 className="text-3xl font-semibold mb-10 text-center">Our Studs</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Cache */}
          <div className="rounded-2xl shadow-lg bg-white p-6">
            <h3 className="text-2xl font-semibold mb-4">Cache</h3>
            <p className="mb-4">
              AKC Registered | Health Tested | Proven Temperament
            </p>
            <p>
              Cache represents the Golden Retriever standard with strong
              structure, gentle disposition, and excellent family-friendly
              temperament.
            </p>
            <div className="mt-6 p-4 border rounded-xl">
              <h4 className="font-semibold mb-2">Pedigree (Coming Soon)</h4>
              <p>Add pedigree chart, OFA links, and genetic results here.</p>
            </div>
          </div>

          {/* Sampson */}
          <div className="rounded-2xl shadow-lg bg-white p-6">
            <h3 className="text-2xl font-semibold mb-4">Sampson</h3>
            <p className="mb-4">
              AKC Registered | Certification in Progress
            </p>
            <p>
              Sampson is currently completing certifications and health
              clearances. He is being evaluated for structure, temperament,
              and overall breed quality.
            </p>
            <div className="mt-6 p-4 border rounded-xl">
              <h4 className="font-semibold mb-2">Pedigree (Coming Soon)</h4>
              <p>Add pedigree chart, OFA links, and genetic results here.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10 text-center">Photo Gallery</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-40 bg-gray-200 rounded-2xl flex items-center justify-center"
            >
              Add Photo
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Feed Section */}
      <section className="bg-gray-50 py-16 px-6 text-center">
        <h2 className="text-3xl font-semibold mb-6">Follow Us on Instagram</h2>
        <p className="mb-6">
          Embed your Instagram feed below using a widget like LightWidget or
          SnapWidget.
        </p>
        <div className="max-w-4xl mx-auto border rounded-2xl p-6">
          <p>Instagram Feed Embed Code Goes Here</p>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="bg-red-600 text-white py-16 px-6 text-center"
      >
        <h2 className="text-3xl font-semibold mb-6">Contact Us</h2>
        <p className="text-lg mb-10">
          Fill out the form below to inquire about stud availability,
          pedigrees, and breeding contracts.
        </p>

        <form
          action="https://formspree.io/f/mojnlbyl"
          method="POST"
          className="max-w-2xl mx-auto grid gap-6 bg-white text-gray-800 p-8 rounded-2xl shadow-xl"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className="p-3 border rounded-xl"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
              className="p-3 border rounded-xl"
            />
          </div>

          <input
            type="text"
            name="kennel"
            placeholder="Kennel Name (if applicable)"
            className="p-3 border rounded-xl"
          />

          <textarea
            name="message"
            placeholder="Tell us about your female (health testing, pedigree, timing, etc.)"
            rows={5}
            required
            className="p-3 border rounded-xl"
          />

          <button
            type="submit"
            className="bg-red-600 text-white py-3 rounded-2xl font-semibold hover:bg-red-700 transition"
          >
            Submit Inquiry
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Red Rocket Retrievers | Olympia, WA
      </footer>
    </div>
  );
}
