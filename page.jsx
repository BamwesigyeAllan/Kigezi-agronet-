'use client';

import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  Sprout,
  TrendingUp,
  CloudSun,
  MessageCircle,
  Users,
  ArrowRight,
  Package,
  ShoppingCart,
  MapPin
} from 'lucide-react';

export default function HomePage() {

  const [stats, setStats] = useState({ farmers: 0, users: 0, products: 0 });
  const [market, setMarket] = useState([]);
  const [weather, setWeather] = useState(null);

  const API = "http://localhost:8000/api";

  // ================= USER =================
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
  }, []);

  // ================= STATS =================
  useEffect(() => {
    fetch(`${API}/stats`)
      .then(res => res.json())
      .then(data => setStats(data));
  }, []);

  // ================= WEATHER =================
  useEffect(() => {
    fetch(`${API}/weather`)
      .then(res => res.json())
      .then(data => setWeather(data))
      .catch(() => {
        setWeather({
          temp: "24°C",
          condition: "Partly Cloudy",
          location: "Kabale"
        });
      });
  }, []);


  // ================= MARKET =================
  useEffect(() => {
    let interval;

    const loadMarket = async () => {
      try {
        const res = await fetch(`${API}/market-prices`);
        const data = await res.json();

        const formatted = (Array.isArray(data) ? data : []).map(item => ({
          crop: item.product || item.crop || "Unknown",
          district: item.district || "Unknown",
          retail: item.retail_price || item.retail || item.price || 0,
          wholesale:
            item.wholesale_price ||
            item.wholesale ||
            Math.round((item.price || 0) * 0.85),
        }));

        setMarket(formatted);
      } catch (err) {
        console.error("Market fetch failed:", err);

        setMarket([
          { crop: "Maize", district: "Kabale", retail: 800, wholesale: 600 },
          { crop: "Beans", district: "Kisoro", retail: 2500, wholesale: 2200 },
          { crop: "Rice", district: "Kampala", retail: 4500, wholesale: 4000 },
        ]);
      }
    };

    loadMarket();

    interval = setInterval(() => {
      setMarket(prev =>
        [...prev].sort(() => 0.5 - Math.random()).slice(0, 3)
      );
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Head>
        <title>Kigezi Agronet</title>
      </Head>

      <main className="bg-gray-50 text-gray-900">

        {/* ================= HERO ================= */}
        <section className="relative min-h-screen flex items-center">

          <div className="absolute inset-0">
            <img src="/bg.jpg" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-green-900/70" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 px-6">

            {/* LEFT */}
            <div className="text-white">

              {/* WEATHER */}
              {weather && (
                <div className="mb-6 inline-flex items-center gap-3 bg-white/10 backdrop-blur px-4 py-2 rounded-xl">
                  <CloudSun size={18} />
                  <span className="text-sm">
                    {weather.location} • {weather.temp} • {weather.condition}
                  </span>
                </div>
              )}

              <h1 className="text-5xl font-extrabold leading-tight">
                Uganda’s Digital <span className="text-yellow-300">Agricultural Market</span>
              </h1>

              <p className="mt-5 text-gray-200">
                Real-time commodity prices, direct farmer-to-buyer trade,
                and smart agricultural connections in one platform.
              </p>

              {/* ACTIONS */}
              <div className="mt-8 flex gap-4 flex-wrap">
                <Link href="/register" className="bg-green-600 px-6 py-3 rounded-xl font-semibold hover:bg-green-700">
                  Get Started
                </Link>

                <Link href="/market-prices" className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-black">
                  View Market
                </Link>
              </div>

              <div className="mt-8 flex gap-4 flex-wrap">
                <Link href="/farmers" className="bg-white/10 px-4 py-2 rounded-lg flex items-center gap-2">
                  <ShoppingCart size={16}/> Buy
                </Link>

                <Link href="/farmer-profile" className="bg-white/10 px-4 py-2 rounded-lg flex items-center gap-2">
                  <Package size={16}/> Sell
                </Link>

                <Link href="/chat" className="bg-white/10 px-4 py-2 rounded-lg flex items-center gap-2">
                  <MessageCircle size={16}/> Chat
                </Link>
              </div>
            </div>

            {/* RIGHT MARKET PANEL */}
            <div className="hidden md:flex flex-col gap-4">

              <h3 className="text-white font-semibold mb-2">
                📊 Live Commodity Prices
              </h3>

              {market.map((item, i) => (
                <div key={i} className="bg-white/90 p-4 rounded-xl shadow">

                  <div className="flex justify-between font-semibold">
                    <span>{item.crop}</span>
                    <span className="text-green-600">
                      UGX {item.retail}
                    </span>
                  </div>

                  <div className="text-sm text-gray-600 flex justify-between mt-1">
                    <span>Wholesale: UGX {item.wholesale}</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12}/> {item.district}
                    </span>
                  </div>

                </div>
              ))}

            </div>

          </div>
        </section>

        {/* ================= STATS ================= */}
        <section className="py-16 max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 text-center">

          <div className="bg-white p-6 rounded-2xl shadow">
            <Users className="mx-auto text-green-600 mb-2" />
            <h3 className="text-3xl font-bold">{stats.users}</h3>
            <p className="text-gray-600">Users</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <Sprout className="mx-auto text-green-600 mb-2" />
            <h3 className="text-3xl font-bold">{stats.farmers}</h3>
            <p className="text-gray-600">Farmers</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <Package className="mx-auto text-green-600 mb-2" />
            <h3 className="text-3xl font-bold">{stats.products}</h3>
            <p className="text-gray-600">Products</p>
          </div>

        </section>

        {/* ================= ABOUT PLATFORM ================= */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-8">

            {/* TITLE */}
            <div className="text-center mb-16">
              <h2 className="text-5xl font-extrabold mb-6">
                About Kigezi Agronet
              </h2>

              <p className="text-gray-600 text-xl max-w-4xl mx-auto leading-relaxed">
                A smart agricultural marketplace designed to connect farmers,
                buyers, and transporters through real-time data, communication,
                and trade tools.
              </p>
            </div>

            {/* GRID CONTENT */}
            <div className="grid md:grid-cols-3 gap-8">

              {/* CARD 1 */}
              <div className="bg-gray-50 p-10 rounded-2xl shadow-lg">
                <h3 className="font-bold text-2xl mb-4">
                  🌾 Smart Market Access
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Farmers can view live commodity prices across different districts,
                  helping them decide when and where to sell for maximum profit.
                </p>
              </div>

              {/* CARD 2 */}
              <div className="bg-gray-50 p-10 rounded-2xl shadow-lg">
                <h3 className="font-bold text-2xl mb-4">
                  💬 Direct Trade & Chat
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Our built-in messaging system removes middlemen by allowing
                  direct negotiation between buyers and farmers in real time.
                </p>
              </div>

              {/* CARD 3 */}
              <div className="bg-gray-50 p-10 rounded-2xl shadow-lg">
                <h3 className="font-bold text-2xl mb-4">
                  🚚 Logistics & Delivery
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Integrated logistics support helps coordinate transport,
                  reducing delays and improving delivery efficiency.
                </p>
              </div>

              {/* CARD 4 */}
              <div className="bg-gray-50 p-10 rounded-2xl shadow-lg">
                <h3 className="font-bold text-2xl mb-4">
                  📊 Data-Driven Insights
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  We track market trends and price movements to help farmers
                  make informed decisions using real-time agricultural data.
                </p>
              </div>

              {/* CARD 5 */}
              <div className="bg-gray-50 p-10 rounded-2xl shadow-lg">
                <h3 className="font-bold text-2xl mb-4">
                  🌍 Regional Coverage
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Covers multiple districts across Uganda and East Africa,
                  ensuring farmers access wider markets beyond local buyers.
                </p>
              </div>

              {/* CARD 6 */}
              <div className="bg-gray-50 p-10 rounded-2xl shadow-lg">
                <h3 className="font-bold text-2xl mb-4">
                  🔐 Trusted Platform
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  Built with secure user roles, verified listings, and structured
                  data to ensure safe agricultural trade.
                </p>
              </div>

            </div>

            {/* FOOT NOTE */}
            <div className="text-center mt-16">
              <p className="text-gray-500 text-lg">
                Empowering farmers with technology-driven agriculture intelligence
                and market access.
              </p>
            </div>

          </div>
        </section>

        {/* ================= FEATURED COMMODITIES (UPGRADED) ================= */}
        <section className="py-24 bg-gray-50">

          <h2 className="text-5xl font-extrabold text-center mb-4">
            Featured Commodities
          </h2>

          <p className="text-center text-gray-600 text-xl mb-14">
            Live agricultural products traded across Ugandan markets
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto px-8">

            {[
              {
                name: "Maize",
                district: "Kabale",
                retail: 900,
                wholesale: 700,
                trend: "up"
              },
              {
                name: "Beans",
                district: "Kisoro",
                retail: 2600,
                wholesale: 2300,
                trend: "stable"
              },
              {
                name: "Rice",
                district: "Kampala",
                retail: 4500,
                wholesale: 4100,
                trend: "up"
              },
              {
                name: "Milk",
                district: "Mbarara",
                retail: 1200,
                wholesale: 1000,
                trend: "stable"
              },
              {
                name: "Sweet Potatoes",
                district: "Rukungiri",
                retail: 800,
                wholesale: 600,
                trend: "up"
              },
              {
                name: "Coffee",
                district: "Kisoro",
                retail: 9500,
                wholesale: 8800,
                trend: "up"
              }
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300"
              >

                {/* HEADER */}
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-2xl">
                    {item.name}
                  </h3>

                  <span
                    className={`text-sm px-4 py-2 rounded-full font-medium ${
                      item.trend === "up"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {item.trend === "up" ? "📈 Rising" : "➡ Stable"}
                  </span>
                </div>

                {/* PRICE */}
                <div className="mt-5 text-lg text-gray-700 space-y-3">
                  <p>
                    Retail:
                    <span className="font-bold ml-2">
                      UGX {item.retail}
                    </span>
                  </p>

                  <p>
                    Wholesale:
                    <span className="font-bold ml-2">
                      UGX {item.wholesale}
                    </span>
                  </p>
                </div>

                {/* LOCATION */}
                <div className="mt-5 text-base text-gray-500">
                  📍 {item.district} Market
                </div>

                {/* ACTION */}
                <div className="mt-6 flex justify-between items-center">

                  <span className="text-sm text-gray-500">
                    Updated recently
                  </span>

                  <Link
                    href="/chat"
                    className="text-base bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700 transition"
                  >
                    Chat Seller
                  </Link>

                </div>

              </div>
            ))}

          </div>
        </section>

        {/* ================= CTA ================= */}
        <section className="py-12 text-center bg-green-700 text-white">

          <h2 className="text-2xl font-semibold">
            Join Uganda’s Smart Farming Network
          </h2>

          <Link
            href="/register"
            className="inline-flex items-center gap-2 mt-4 bg-white text-green-800 px-5 py-2 rounded-lg font-semibold"
          >
            Get Started <ArrowRight size={16}/>
          </Link>

        </section>

      </main>
    </>
  );
}