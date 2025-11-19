// src/components/homepage/PartnersSlider.tsx
import React from 'react';
import Image from 'next/image';

// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// import required modules
import { Autoplay } from 'swiper/modules';

// Définissez les données des partenaires ici. C'est très facile à mettre à jour.
const partnersData = [
    { name: 'Partenaire 1', logoSrc: '/images/partners/partner-1.gif' },
    { name: 'Partenaire 2', logoSrc: '/images/partners/partner-2.png' },
    { name: 'Partenaire 3', logoSrc: '/images/partners/partner-3.jpg' },
    { name: 'Partenaire 4', logoSrc: '/images/partners/partner-4.png' },
    { name: 'Partenaire 5', logoSrc: '/images/partners/partner-5.png' },
    { name: 'Partenaire 6', logoSrc: '/images/partners/partner-6.png' },
    // Ajoutez autant de partenaires que vous le souhaitez
];

const PartnersSlider = () => {
  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos partenaires</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Ils sont au cœur de l&apos;écosystème du marché des titres publics.</p>
        </div>
        <Swiper
            modules={[Autoplay]}
            loop={true}
            autoplay={{
                delay: 2500,
                disableOnInteraction: false,
            }}
            slidesPerView={2} // Affiche 2 logos sur mobile
            spaceBetween={30}
            // Configuration pour les écrans plus grands (responsive)
            breakpoints={{
                640: { slidesPerView: 3, spaceBetween: 40 },
                768: { slidesPerView: 4, spaceBetween: 50 },
                1024: { slidesPerView: 5, spaceBetween: 60 },
            }}
            className="w-full"
        >
            {partnersData.map((partner, index) => (
                <SwiperSlide key={index} className="flex items-center justify-center">
                    <div className="relative h-20 w-40 transition-all duration-300 ease-in-out">
                         <Image
                            src={partner.logoSrc}
                            alt={`Logo de ${partner.name}`}
                            fill
                            style={{ objectFit: 'contain' }}
                        />
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
      </div>
    </section>
  );
};

export default PartnersSlider;