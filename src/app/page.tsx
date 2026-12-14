
"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
const Apartment3D = dynamic(
  () => import("@/components/Apartment3D"),
  {
    ssr: false,
    loading: () => <p>Loading 3D apartment...</p>,
  }
);
const units = [
  { name: "Serenity", type: "2 BHK", area: "1,050 sq.ft.", price: "₹65 Lakhs", rooms: 2 },
  { name: "Harmony", type: "3 BHK", area: "1,450 sq.ft.", price: "₹89 Lakhs", rooms: 3 },
  { name: "Prestige", type: "3 BHK Premium", area: "1,800 sq.ft.", price: "₹1.15 Cr", rooms: 3 },
];

const hotspots = [
  { name: "Living Room", detail: "Spacious living area with natural light and balcony access." },
  { name: "Master Bedroom", detail: "Comfortable master bedroom with attached bathroom." },
  { name: "Kitchen", detail: "Modern modular kitchen with efficient storage." },
  { name: "Balcony", detail: "Private balcony with an open view." },
];

export default function Home() {
  const [selectedUnit, setSelectedUnit] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#24382f]">
      <nav className="flex items-center justify-between px-6 md:px-12 py-5 bg-white border-b">
        <h1 className="text-2xl font-bold tracking-tight">VistaNest<span className="text-emerald-700">.</span></h1>
        <button onClick={() => setShowForm(true)} className="bg-[#244c3a] text-white px-5 py-3 rounded-full text-sm">
          Book a Visit
        </button>
      </nav>

      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-white rounded-3xl p-5 md:p-8 shadow-sm">
          <div className="mb-5">
            <p className="text-emerald-700 text-sm font-semibold tracking-widest">
              INTERACTIVE 3D EXPERIENCE
            </p>
            <h2 className="text-3xl font-semibold mt-2">
              Walk through your future home.
            </h2>
            <p className="text-gray-500 mt-2">
              Rotate, zoom and select rooms to explore this sample apartment.
            </p>
          </div>

          <Apartment3D />
          <p className="text-xs text-gray-400 mt-4">
            Illustrative 3D model · VistaNest Residences · Sample property
          </p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-16">
        <p className="text-emerald-700 font-semibold text-sm tracking-widest uppercase">A new way to find home</p>
        <h2 className="text-4xl md:text-6xl font-semibold mt-4 leading-tight">
          Discover your next <br /> <span className="text-emerald-700">beautiful home.</span>
        </h2>
        <p className="mt-6 text-gray-600 max-w-xl leading-7">
          Explore thoughtfully designed homes through an interactive property experience.
          Discover every room, compare floor plans and find the home that fits your life.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-[#e5e8df] rounded-3xl p-6 min-h-[340px] flex flex-col justify-between">
            <div>
              <span className="bg-white px-4 py-2 rounded-full text-xs font-semibold">INTERACTIVE PROPERTY TOUR</span>
              <h3 className="text-2xl font-semibold mt-6">Explore your space</h3>
              <p className="text-sm text-gray-600 mt-2">Choose a room to discover its features.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-8">
              {hotspots.map((spot, index) => (
                <button key={spot.name} onClick={() => setSelectedHotspot(index)}
                  className={`rounded-xl p-4 text-left text-sm font-medium ${selectedHotspot === index ? "bg-[#244c3a] text-white" : "bg-white text-[#24382f]"}`}>
                  <span className="block text-xs opacity-70">0{index + 1}</span>
                  {spot.name}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col justify-center">
            <span className="text-emerald-700 text-sm font-semibold">ROOM DISCOVERY</span>
            <h3 className="text-3xl font-semibold mt-4">{hotspots[selectedHotspot].name}</h3>
            <p className="text-gray-600 mt-4 leading-7">{hotspots[selectedHotspot].detail}</p>
            <div className="mt-8 border-t pt-6">
              <p className="text-sm text-gray-500">Your selected property</p>
              <p className="font-semibold mt-1">VistaNest Residences · Sample Property</p>
            </div>
            <button onClick={() => setShowForm(true)} className="mt-7 bg-[#244c3a] text-white rounded-full py-4 font-medium">
              Enquire About This Home →
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-semibold">Find your perfect fit.</h2>
        <p className="text-gray-500 mt-2">Compare our three sample home configurations.</p>

        <div className="grid md:grid-cols-3 gap-5 mt-8">
          {units.map((unit, index) => (
            <button key={unit.name} onClick={() => setSelectedUnit(index)}
              className={`text-left bg-white rounded-2xl p-6 border-2 ${selectedUnit === index ? "border-emerald-700" : "border-transparent"}`}>
              <p className="text-xs text-emerald-700 font-semibold">{unit.type}</p>
              <h3 className="text-xl font-semibold mt-3">{unit.name}</h3>
              <p className="text-gray-500 text-sm mt-3">{unit.area}</p>
              <p className="text-2xl font-semibold mt-5">{unit.price}</p>
              <p className="text-sm text-gray-500 mt-2">{unit.rooms} bedrooms</p>
              <p className="text-emerald-700 text-sm mt-5 font-semibold">
                {selectedUnit === index ? "Selected ✓" : "Compare this unit →"}
              </p>
            </button>
          ))}
        </div>
        <div className="mt-6 bg-[#e5e8df] rounded-2xl p-6">
          <h3 className="font-semibold">Your selected home: {units[selectedUnit].name}</h3>
          <p className="text-sm mt-2">Area: {units[selectedUnit].area} · Price: {units[selectedUnit].price}</p>
        </div>
      </section>

      <footer className="bg-[#203b30] text-white px-6 py-12 text-center">
        <h2 className="text-3xl font-semibold">Your next chapter starts here.</h2>
        <button onClick={() => setShowForm(true)} className="mt-6 bg-white text-[#203b30] px-8 py-4 rounded-full font-semibold">
          Request a Callback
        </button>
        <p className="text-sm text-gray-300 mt-8">© 2026 VistaNest · Concept property · Sample pricing</p>
      </footer>

      {showForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white text-[#24382f] rounded-3xl p-7 w-full max-w-md">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold">Enquire Now</h2>
              <button onClick={() => setShowForm(false)} className="text-2xl">×</button>
            </div>
            {submitted ? (
              <div className="py-10 text-center">
                <h3 className="text-xl font-semibold">Thank you!</h3>
                <p className="mt-2 text-gray-500">Your demo enquiry has been recorded on this page.</p>
                <button onClick={() => {setSubmitted(false); setShowForm(false);}} className="mt-5 bg-[#244c3a] text-white px-6 py-3 rounded-full">Close</button>
              </div>
            ) : (
              <form onSubmit={(e) => {e.preventDefault(); setSubmitted(true);}} className="mt-6 space-y-4">
                <input required placeholder="Your full name" className="w-full border rounded-xl p-3" />
                <input required type="tel" placeholder="Phone number" className="w-full border rounded-xl p-3" />
                <input required type="email" placeholder="Email address" className="w-full border rounded-xl p-3" />
                <select className="w-full border rounded-xl p-3" value={selectedUnit} onChange={(e) => setSelectedUnit(Number(e.target.value))}>
                  {units.map((unit, index) => <option key={unit.name} value={index}>{unit.name} - {unit.type}</option>)}
                </select>
                <button type="submit" className="w-full bg-[#244c3a] text-white rounded-full py-4 font-semibold">Submit Enquiry</button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
