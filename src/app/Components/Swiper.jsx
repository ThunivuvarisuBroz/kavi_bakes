"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";

import "swiper/css";
import "swiper/css/navigation";

import b1 from "../../../public/images/banner/img-1.png";
import b2 from "../../../public/images/banner/img-2.png";
import b3 from "../../../public/images/banner/img-3.png";
import b4 from "../../../public/images/banner/img-4.png";

function BannerSwiper() {
  const images = [b1, b2, b3, b4];

  return (
    <Swiper
      slidesPerView={1}
      navigation
      loop={true}
      loopAdditionalSlides={4}
      observer
      observeParents
      autoplay={{
        delay: 3000,
        disableOnInteraction: false,
      }}
      modules={[Navigation,Autoplay]}
      className="center-banner"
    >
      {images.map((item, index) => (
        <SwiperSlide key={index}>
          <div className="slide-wrapper">
            <Image
              src={item}
              alt={`banner ${index + 1}`}
              priority={index === 0}
              className="banner-img"
            />
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export default BannerSwiper;
