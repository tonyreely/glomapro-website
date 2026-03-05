import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';
import { Testimonials } from '@/components/sections/Testimonials';
import { VideoQuote } from '@/components/sections/VideoQuote';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { PortfolioBento } from '@/components/sections/PortfolioBento';
import { Results } from '@/components/sections/Results';
import { WhyBrandsFail } from '@/components/sections/WhyBrandsFail';
import { ProvenSystem } from '@/components/sections/ProvenSystem';
import { ComparisonGrid } from '@/components/sections/ComparisonGrid';
import { Implementation } from '@/components/sections/Implementation';
import { FAQ } from '@/components/sections/FAQ';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/layout/ScrollToTop';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Testimonials />
        <VideoQuote />
        <ClientLogos />
        <PortfolioBento />
        <Results />
        <WhyBrandsFail />
        <ProvenSystem />
        <ComparisonGrid />
        <Implementation />
        <FAQ />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
