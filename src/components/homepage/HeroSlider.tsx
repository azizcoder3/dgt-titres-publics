// src/components/homepage/HeroSlider.tsx

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';

const sliderData = [
  {
    image: '/images/hero/hero-1.png',
    title: 'Bienvenue sur le portail des Titres Publics du Congo',
    subtitle: 'La plateforme de référence pour les émissions de la Direction Générale du Trésor.',
  },
  {
    image: '/images/hero/hero-2.jpg',
    title: 'Participez au financement de l\'économie nationale',
    subtitle: 'Découvrez comment devenir un acteur de la croissance du pays.',
  },
  {
    image: '/images/hero/hero-3.png',
    title: 'Transparence et Performance',
    subtitle: 'Accédez à toutes les données et statistiques du marché en temps réel.',
  },
];

const HeroSlider = () => {
  return (
    <div className="w-full h-[50vh] max-h-[700px] relative">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        navigation={true}
        className="w-full h-full"
      >
        {sliderData.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="w-full h-full relative">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                style={{ objectFit: 'cover' }}
                priority={index === 0}
                className="brightness-90"
              />
              
              {/* Overlay gradient moderne */}
              <div className="absolute inset-0 bg-linear-to-r from-slate-900/60 to-slate-900/30" />
              
              <div className="relative h-full flex items-center justify-start">
                <div className="container mx-auto px-6 sm:px-12 py-16">
                  <div className="max-w-2xl space-y-6">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-xl text-gray-200 leading-relaxed max-w-2xl">
                      {slide.subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroSlider;