"use client";
import Image from "next/image";
import Navbar from "./Layouts/Navbar";
import BannerSwiper from "./Components/Swiper";
import { playFair } from "./Layouts/font";
import icon1 from "../../public/images/icons/icon-1.png";
import icon4 from "../../public/images/icons/icon-4.png";
import icon5 from "../../public/images/icons/icon-5.png";

export default function Home() {
  const para = [
    {
      id: 1,
      icon: icon1,
      title: "Freshness in Every Bite",
      para: "Kavi Bakes creates freshly baked cakes and delightful treats made with premium ingredients and passion.",
    },
    {
      id: 2,
      icon: icon4,
      title: "Creative Custom Cakes",
      para: "We specialize in classic flavors and customized designer cakes crafted to match your ideas.",
    },
    {
      id: 3,
      icon: icon5,
      title: "Quality & Care",
      para: "Every order is prepared fresh with hygiene and delivered with love to make your celebrations special.",
    },
  ];

  return (
    <>
      <Navbar />

      {/* Banner */}
      <section>
        <BannerSwiper />
      </section>

      {/* Welcome Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2
            className={`${playFair.className} text-3xl md:text-4xl font-semibold text-zinc-800`}
          >
            Kavi's Bakes
          </h2>
          <p className="text-zinc-500 mt-2 text-lg">Welcomes You</p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-10 text-center">
          {para.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center p-6 rounded-xl hover:shadow-lg transition duration-300 bg-white"
            >
              <Image
                src={item.icon}
                alt="icon"
                width={60}
                height={60}
                className="mb-4"
              />

              <h4
                className={`${playFair.className} text-lg font-semibold text-zinc-800`}
              >
                {item.title}
              </h4>

              <p className="text-sm text-zinc-600 mt-3 leading-relaxed">
                {item.para}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}