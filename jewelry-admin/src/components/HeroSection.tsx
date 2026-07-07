import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import UnicornScene from "unicornstudio-react";
import { ArrowDown, Sparkles, ShoppingBag, Shield, BarChart3 } from "lucide-react";

const fadeUp = { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } };

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 1440, h: 900 });

  useEffect(() => {
    const update = () => {
      if (containerRef.current) {
        const r = containerRef.current.getBoundingClientRect();
        setDims({ w: Math.round(r.width), h: Math.round(r.height) });
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <section id="hero" ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* UnicornStudio 3D Background */}
      <div className="absolute inset-0 z-0">
        <UnicornScene
          projectId="9q42pNCOl8hHSfZRi61u"
          width={`${dims.w}px`}
          height={`${dims.h}px`}
          scale={1}
          dpi={1.5}
          sdkUrl="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.2.6/dist/unicornStudio.umd.js"
        />
      </div>

      {/* Warm Blur Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-warm-50/30 via-transparent to-white/40 backdrop-blur-[0.5px]" />

      {/* Content */}
      <div className="relative z-10 max-w-[1700px] mx-auto px-6 lg:px-10 w-full pt-28 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="inline-flex items-center gap-2 px-4 py-1.5 bg-warm-100/80 rounded-full text-warm-700 text-sm font-medium mb-6 border border-warm-200/50 backdrop-blur-sm">
            <Sparkles className="w-4 h-4" />
            珠宝连锁零售 AI 数字化解决方案
          </motion.div>

          {/* Main Title */}
          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-stone-900 leading-[1.1] mb-6"
          >
            让珠宝连锁管理
            <br />
            <span className="bg-gradient-to-r from-warm-600 via-warm-500 to-amber-500 bg-clip-text text-transparent">从此精准可控</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p {...fadeUp} transition={{ duration: 0.6, delay: 0.3 }} className="text-base sm:text-lg text-stone-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            从经营驾驶舱到货品全生命周期管控，用数据驱动替代经验驱动，
            <br className="hidden sm:block" />
            让每一家门店的执行有标准、库存有预警、成长有路径、决策有数据。
          </motion.p>

          {/* CTA Buttons */}
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.45 }} className="flex flex-wrap items-center justify-center gap-4">
            <button onClick={() => document.querySelector("#dashboard")?.scrollIntoView({ behavior: "smooth" })} className="group flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-warm-500 to-warm-600 text-white font-medium rounded-xl shadow-lg shadow-warm-500/25 hover:shadow-xl hover:shadow-warm-500/30 hover:-translate-y-0.5 transition-all duration-200">
              <BarChart3 className="w-5 h-5" />
              进入经营驾驶舱
            </button>
            <button onClick={() => document.querySelector("#inventory")?.scrollIntoView({ behavior: "smooth" })} className="group flex items-center gap-2.5 px-7 py-3.5 bg-white text-stone-700 font-medium rounded-xl border border-stone-200 shadow-sm hover:shadow-md hover:border-warm-200 hover:text-warm-700 hover:-translate-y-0.5 transition-all duration-200">
              <ShoppingBag className="w-5 h-5" />
              管理库存
            </button>
          </motion.div>

          {/* Feature highlights */}
          <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.6 }} className="mt-14 flex flex-wrap justify-center gap-8 text-sm text-stone-400">
            {["主动式预警 · 问题自动发现", "人货场三维运营 · 标准化执行", "数据驾驶舱 · 决策有据可依"].map((text, i) => (
              <span key={i} className="flex items-center gap-1.5"><Shield className="w-4 h-4 text-warm-400" />{text}</span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-stone-300 cursor-pointer z-10"
        onClick={() => document.querySelector("#quick-actions")?.scrollIntoView({ behavior: "smooth" })}
      >
        <ArrowDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
