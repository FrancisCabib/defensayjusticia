import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { CredentialsSection } from '@/components/sections/CredentialsSection';
import { TeamSection } from '@/components/sections/TeamSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { PressSection } from '@/components/sections/PressSection';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { CTAForm } from '@/components/sections/CTAForm';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { SectionDivider } from '@/components/ui/motion/SectionDivider';

export default async function Home() {
  return (
    <>
      <Header />
      <main>
        {/* 1. Hero */}
        <HeroSection />
        {/* 2. Servicios */}
        <ServicesGrid />
        {/* white → navy */}
        <div className="bg-white">
          <SectionDivider />
        </div>
        {/* 3. Credenciales (navy) */}
        <CredentialsSection />
        {/* navy → white */}
        <div className="bg-slate-900">
          <SectionDivider dark />
        </div>
        {/* 4. Equipo */}
        <TeamSection />
        {/* white → cloud */}
        <div className="bg-white">
          <SectionDivider variant="line" />
        </div>
        {/* 4.5 Proceso — cómo trabajamos contigo */}
        <ProcessTimeline />
        {/* 5. Testimonios */}
        <TestimonialsSection />
        {/* cloud → white */}
        <div className="bg-cloud">
          <SectionDivider variant="line" />
        </div>
        {/* 6. Prensa */}
        <PressSection />
        {/* white → cloud */}
        <div className="bg-white">
          <SectionDivider variant="line" />
        </div>
        {/* 7. Blog */}
        <BlogPreview />
        {/* cloud → navy */}
        <div className="bg-cloud">
          <SectionDivider />
        </div>
        {/* 8. CTA final / Formulario (navy) */}
        <CTAForm />
      </main>
      <Footer />
    </>
  );
}
