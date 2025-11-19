// src/pages/_app.tsx
import '@/styles/globals.css';
import '@/styles/fullcalendar-custom.css'; // Ajoutez cette ligne
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import type { AppProps } from 'next/app';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
// import PreFooterCta from '@/components/PreFooterCta';
// import ContactCta from '@/components/faq/ContactCta';


export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="grow">
        <Component {...pageProps} />
      </main>
       {/* <PreFooterCta /> */}
       {/* <ContactCta /> */}
      <Footer />
    </div>
  );
}