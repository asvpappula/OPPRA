
import { LOGOS } from './logos';

export default function LogoScroller() {
  return (
    <section className="relative w-full py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10"></div>
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10"></div>
      
      <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
        <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_svg]:max-w-none animate-scroll-animation group-hover:[animation-play-state:paused] scroll-animation">
          {LOGOS.map((logo, index) => (
            <li key={index} className="flex-shrink-0">
              <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)]">
                {logo}
              </div>
            </li>
          ))}
        </ul>
        <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 [&_svg]:max-w-none animate-scroll-animation group-hover:[animation-play-state:paused] scroll-animation" aria-hidden="true">
           {LOGOS.map((logo, index) => (
            <li key={index} className="flex-shrink-0">
              <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 hover:bg-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(0,255,255,0.2)]">
                {logo}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
