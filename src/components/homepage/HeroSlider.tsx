// src/components/homepage/HeroSlider.tsx

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';

const sliderData = [
  {
    image: '/images/hero/hero-1.jpeg',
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
    <div className="w-full h-[60vh] max-h-[700px] relative">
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
                // On garde une luminosité normale car la bande noire fera le contraste
                className=""
              />
              
              {/* Overlay global léger pour uniformiser */}
              <div className="absolute inset-0 bg-black/10" />
              
              {/* Conteneur principal centré */}
              <div className="relative h-full flex items-center justify-center">
                <div className="container mx-auto px-4">
                  
                  {/* LA BANDE NOIRE TRANSPARENTE */}
                  <div className="max-w-7xl mx-auto text-center bg-black/40 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-2xl border border-white/10">
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 drop-shadow-md">
                      {slide.title}
                    </h1>
                    <p className="text-lg md:text-xl text-gray-100 leading-relaxed max-w-3xl mx-auto drop-shadow-sm">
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