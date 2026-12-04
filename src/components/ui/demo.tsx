'use client';

import { SplineScene } from '@/components/ui/splite';
import { Card } from '@/components/ui/card';
import { Spotlight } from '@/components/ui/spotlight';

export function SplineSceneBasic() {
  return (
    <Card className="w-full min-h-[540px] md:min-h-[600px] bg-[#050407] border border-emerald-400/25 rounded-3xl relative overflow-hidden shadow-2xl">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
        size={380}
      />

      <div className="flex flex-col lg:flex-row items-stretch h-full min-h-[540px] md:min-h-[600px]">
        {/* Left content */}
        <div className="w-full lg:w-[48%] p-8 sm:p-12 lg:p-14 relative z-10 flex flex-col justify-center">
          <span className="inline-flex items-center gap-2 self-start px-4 py-1.5 mb-5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest bg-emerald-500/15 text-[#45eb9c] border border-emerald-400/35">
            YOUR VISION. OUR TECHNOLOGY.
          </span>
          <h3 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.35rem] font-extrabold text-white leading-[1.1] tracking-tight">
            Where Business Meets{' '}
            <span className="text-[#45eb9c]">Innovation</span>
          </h3>
          <p className="mt-5 text-white/95 max-w-xl text-base sm:text-lg lg:text-[1.15rem] leading-relaxed font-normal">
            We bring digital experiences, intelligent systems and business operations together through thoughtfully
            engineered solutions that enhance efficiency, adapt to evolving needs and create lasting business value.
          </p>
        </div>

        {/* Right content — Expanded interactive 3D robot */}
        <div className="w-full lg:w-[52%] relative min-h-[380px] sm:min-h-[440px] lg:min-h-[600px] flex items-center justify-center">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="w-full h-full scale-[1.08]"
          />
        </div>
      </div>
    </Card>
  );
}
