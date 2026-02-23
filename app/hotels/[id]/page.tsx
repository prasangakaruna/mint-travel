"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Star,
  MapPin,
  Share2,
  Heart,
  ChevronRight,
  UtensilsCrossed,
  Wifi,
  Dumbbell,
  Snowflake,
  BedDouble,
  Eye,
  Maximize,
  CheckCircle,
  ChevronDown,
  ShieldCheck,
  Flower2,
  BellRing,
} from "lucide-react";

const galleryImages = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=85",
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
  "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80",
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80",
];

const amenities = [
  { icon: UtensilsCrossed, title: "Free Breakfast", desc: "Buffet & À la carte" },
  { icon: Flower2, title: "Full-service Spa", desc: "Treatments & Sauna" },
  { icon: Dumbbell, title: "Fitness Center", desc: "24/7 Access" },
  { icon: Wifi, title: "High-speed Wi-Fi", desc: "Free in all areas" },
  { icon: BellRing, title: "24/7 Concierge", desc: "Multi-lingual staff" },
  { icon: Snowflake, title: "Air Conditioning", desc: "Climate control" },
];

const rooms = [
  {
    name: "Deluxe King Room",
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=600&q=80",
    guests: "2 Guests",
    size: "45 m²",
    bed: "1 King Bed",
    view: "River view",
    price: 495,
    note: "Includes taxes and fees",
    badge: null,
    breakfast: false,
  },
  {
    name: "Executive River Suite",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80",
    guests: "3 Guests",
    size: "72 m²",
    bed: "1 King + 1 Sofa Bed",
    view: null,
    price: 820,
    note: "Flexible cancellation",
    badge: "Best Seller",
    breakfast: true,
  },
];

const reviews = [
  {
    initials: "JD",
    name: "James D.",
    date: "Stayed Oct 2023 • Verified Guest",
    score: "10/10",
    text: '"The service at The Savoy is unparalleled. From the butler service to the stunning views of the Thames, every moment was perfection. Highly recommended for special occasions."',
  },
  {
    initials: "SC",
    name: "Sarah C.",
    date: "Stayed Sep 2023 • Verified Guest",
    score: "9/10",
    text: '"An iconic London experience. The historic decor is beautiful and the afternoon tea is a must-do. Bed was extremely comfortable."',
  },
];

export default function HotelDetailPage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [saved, setSaved] = useState(false);

  const tabs = ["Overview", "Rooms", "Amenities", "Reviews"];

  return (
    <main className="min-h-screen bg-white">
      <Navbar solid />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-sm text-hotel-muted mb-6">
        <Link href="/hotels" className="hover:underline">Home</Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/hotels" className="hover:underline">London</Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-hotel-text font-medium">The Savoy</span>
      </nav>

      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex text-hotel">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-hotel-muted">Luxury Collection</span>
          </div>
          <h1 className="text-4xl font-black text-hotel-text mb-2 tracking-tight">The Savoy</h1>
          <div className="flex items-center gap-1 text-hotel-muted">
            <MapPin className="w-4 h-4 text-hotel" />
            <span className="text-sm">Strand, London WC2R 0EZ, United Kingdom</span>
            <a className="text-hotel font-bold text-sm ml-2 hover:underline" href="#">View on map</a>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border-2 border-hotel-border rounded-lg text-sm font-bold text-hotel-text hover:bg-white transition-colors">
            <Share2 className="w-4 h-4" /> Share
          </button>
          <button
            onClick={() => setSaved(!saved)}
            className="flex items-center gap-2 px-4 py-2 border-2 border-hotel-border rounded-lg text-sm font-bold text-hotel-text hover:bg-white transition-colors"
          >
            <Heart className={`w-4 h-4 ${saved ? "text-red-500 fill-red-500" : ""}`} /> Save
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-3 h-[500px] mb-12 rounded-xl overflow-hidden">
        <div className="md:col-span-2 md:row-span-2 relative group cursor-pointer overflow-hidden">
          <Image src={galleryImages[0]} alt="Hotel Facade" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="50vw" />
        </div>
        {galleryImages.slice(1, 5).map((img, i) => (
          <div key={i} className="relative group cursor-pointer overflow-hidden">
            <Image src={img} alt={`Gallery ${i + 2}`} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="25vw" />
            {i === 3 && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-bold text-lg group-hover:bg-black/20 transition-colors">
                +24 Photos
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-12">
          {/* Tabs */}
          <div className="border-b border-hotel-border">
            <div className="flex gap-8">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-bold border-b-2 transition-colors ${
                    activeTab === tab
                      ? "border-hotel text-hotel-text"
                      : "border-transparent text-hotel-muted hover:text-hotel-text"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Overview */}
          <section>
            <h2 className="text-2xl font-black text-hotel-text mb-4">About this property</h2>
            <p className="text-hotel-muted leading-relaxed mb-6">
              The Savoy is the only luxury hotel on the River Thames at the heart of London&apos;s West End. From the moment you step through our iconic entrance, you are enveloped in a world of historical glamour and contemporary refinement. Each room reflects the hotel&apos;s legacy, offering breathtaking views of the city skyline or the river.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {amenities.map((a) => (
                <div key={a.title} className="flex items-center gap-3 p-4 bg-white rounded-xl border border-hotel-border">
                  <a.icon className="w-5 h-5 text-hotel shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-hotel-text">{a.title}</p>
                    <p className="text-xs text-hotel-muted">{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Rooms */}
          <section>
            <div className="flex justify-between items-end mb-6">
              <h2 className="text-2xl font-black text-hotel-text">Available Room Types</h2>
              <span className="text-sm font-bold text-hotel cursor-pointer hover:underline">View all options</span>
            </div>
            <div className="space-y-4">
              {rooms.map((room) => (
                <div key={room.name} className="flex flex-col md:flex-row bg-white rounded-xl border border-hotel-border overflow-hidden group">
                  <div className="w-full md:w-64 h-48 relative overflow-hidden shrink-0">
                    <Image src={room.image} alt={room.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="256px" />
                    {room.badge && (
                      <div className="absolute top-2 left-2 bg-hotel text-white text-[10px] font-black uppercase px-2 py-1 rounded">
                        {room.badge}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-bold text-hotel-text">{room.name}</h3>
                        <span className="text-xs font-bold text-hotel-muted uppercase">{room.guests}</span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mb-4">
                        <div className="flex items-center gap-1 text-hotel-muted text-sm">
                          <Maximize className="w-3.5 h-3.5" /> {room.size}
                        </div>
                        <div className="flex items-center gap-1 text-hotel-muted text-sm">
                          <BedDouble className="w-3.5 h-3.5" /> {room.bed}
                        </div>
                        {room.view && (
                          <div className="flex items-center gap-1 text-hotel-muted text-sm">
                            <Eye className="w-3.5 h-3.5" /> {room.view}
                          </div>
                        )}
                        {room.breakfast && (
                          <div className="flex items-center gap-1 text-hotel text-sm font-bold">
                            <CheckCircle className="w-3.5 h-3.5" /> Breakfast included
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div>
                        <p className="text-2xl font-black text-hotel-text">
                          ${room.price} <span className="text-sm font-medium text-hotel-muted">/ night</span>
                        </p>
                        <p className="text-xs text-hotel-muted">{room.note}</p>
                      </div>
                      <Link
                        href="/hotels/checkout"
                        className="px-6 py-2.5 bg-hotel/10 text-hotel font-bold rounded-lg hover:bg-hotel hover:text-white transition-all text-sm"
                      >
                        Select Room
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Reviews */}
          <section>
            <h2 className="text-2xl font-black text-hotel-text mb-6">Guest Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center bg-white p-8 rounded-xl border border-hotel-border mb-8">
              <div className="text-center md:border-r border-hotel-border">
                <div className="text-5xl font-black text-hotel mb-1">9.2</div>
                <p className="text-lg font-bold text-hotel-text">Superb</p>
                <p className="text-xs text-hotel-muted">Based on 2,481 reviews</p>
              </div>
              <div className="md:col-span-2 space-y-3">
                {[
                  { label: "Cleanliness", score: 9.6, width: "96%" },
                  { label: "Service", score: 9.4, width: "94%" },
                  { label: "Location", score: 9.8, width: "98%" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-3">
                    <span className="text-sm font-medium text-hotel-muted w-24">{item.label}</span>
                    <div className="flex-1 h-2 bg-hotel-light rounded-full overflow-hidden">
                      <div className="bg-hotel h-full rounded-full" style={{ width: item.width }} />
                    </div>
                    <span className="text-sm font-bold text-hotel-text w-8">{item.score}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.name} className="p-6 bg-white rounded-xl border border-hotel-border">
                  <div className="flex justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-hotel/20 flex items-center justify-center text-hotel font-bold text-sm">
                        {review.initials}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-hotel-text">{review.name}</p>
                        <p className="text-xs text-hotel-muted">{review.date}</p>
                      </div>
                    </div>
                    <div className="bg-hotel/10 text-hotel px-2.5 py-1 rounded text-sm font-bold h-fit">
                      {review.score}
                    </div>
                  </div>
                  <p className="text-sm text-hotel-muted italic">{review.text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Booking Widget */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-4">
            <div className="bg-white rounded-xl shadow-xl shadow-hotel/5 border border-hotel/10 p-6">
              <div className="flex justify-between items-end mb-6">
                <div>
                  <span className="text-sm text-hotel-muted block">Starts from</span>
                  <p className="text-3xl font-black text-hotel-text">
                    $495 <span className="text-base font-normal text-hotel-muted">/night</span>
                  </p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-hotel justify-end">
                    <Star className="w-4 h-4 fill-hotel text-hotel" />
                    <span className="text-sm font-bold">9.2</span>
                  </div>
                  <span className="text-xs text-hotel-muted underline cursor-pointer">2,481 reviews</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="grid grid-cols-2 gap-0 border border-hotel-border rounded-lg overflow-hidden">
                  <div className="p-3 border-r border-hotel-border bg-hotel-bg/30">
                    <p className="text-[10px] font-black uppercase text-hotel-muted mb-1">Check-In</p>
                    <p className="text-sm font-bold text-hotel-text">Oct 24, 2023</p>
                  </div>
                  <div className="p-3 bg-hotel-bg/30">
                    <p className="text-[10px] font-black uppercase text-hotel-muted mb-1">Check-Out</p>
                    <p className="text-sm font-bold text-hotel-text">Oct 27, 2023</p>
                  </div>
                </div>
                <div className="p-3 border border-hotel-border rounded-lg bg-hotel-bg/30">
                  <p className="text-[10px] font-black uppercase text-hotel-muted mb-1">Guests & Rooms</p>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-bold text-hotel-text">2 Adults, 1 Room</p>
                    <ChevronDown className="w-4 h-4 text-hotel-muted" />
                  </div>
                </div>
              </div>

              <Link
                href="/hotels/checkout"
                className="w-full bg-hotel text-white py-4 rounded-xl font-black text-lg shadow-lg shadow-hotel/20 hover:scale-[1.02] active:scale-[0.98] transition-all block text-center mb-4"
              >
                Reserve Now
              </Link>
              <p className="text-center text-xs text-hotel-muted">You won&apos;t be charged yet</p>

              <div className="mt-8 pt-6 border-t border-hotel-border space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-hotel-muted">$495 x 3 nights</span>
                  <span className="font-bold text-hotel-text">$1,485</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-hotel-muted">Taxes & Fees</span>
                  <span className="font-bold text-hotel-text">$142</span>
                </div>
                <div className="flex justify-between text-lg font-black border-t border-hotel-border pt-4">
                  <span className="text-hotel-text">Total</span>
                  <span className="text-hotel">$1,627</span>
                </div>
              </div>
            </div>

            {/* Price Match */}
            <div className="bg-hotel/5 rounded-xl p-4 border border-hotel/20 flex gap-4 items-start">
              <ShieldCheck className="w-6 h-6 text-hotel shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-hotel-text">Price Match Guarantee</p>
                <p className="text-xs text-hotel-muted">Find it cheaper elsewhere? We&apos;ll match the price and give you 10% back.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
      <Footer />
    </main>
  );
}
