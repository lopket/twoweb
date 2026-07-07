import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ClipboardCheck, RefreshCw, Users, Star } from "lucide-react";

const cards = [
  { icon: ClipboardCheck, label: "执行达标率", value: 92.5, suffix: "%", change: "+5.2%", up: true, color: "emerald" },
  { icon: RefreshCw, label: "库存周转率", value: 4.8, suffix: " 次/年", change: "+0.3", up: true, color: "blue" },
  { icon: Users, label: "人效", value: 23.6, suffix: " 万元", change: "+8.2%", up: true, color: "amber" },
  { icon: Star, label: "客户满意度", value: 94.2, suffix: " 分", change: "+1.8", up: true, color: "rose" },
];

function AnimatedNumber({ value, decimals = 1 }: { value: number; decimals?: number }) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<number>(0);
  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      ref.current = value * ease;
      setDisplay(ref.current);
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [value]);
  return <>{display.toFixed(decimals)}</>;
}

export default function KPISection() {
  return (
    <section id="dashboard" className="py-14 lg:py-20 bg-stone-50/50">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10">
          <span className="text-xs font-semibold tracking-widest text-warm-500 uppercase">经营概览</span>
          <h2 className="text-2xl lg:text-3xl font-bold text-stone-800 mt-1">核心指标实时监控</h2>
          <p className="text-stone-400 mt-1.5">数据每小时同步更新，异常自动标记</p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-5 lg:p-6 rounded-2xl bg-white border border-stone-200 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 rounded-xl ${card.color === "emerald" ? "bg-emerald-50 text-emerald-500" : card.color === "blue" ? "bg-blue-50 text-blue-500" : card.color === "amber" ? "bg-warm-50 text-warm-500" : "bg-rose-50 text-rose-500"}`}>
                  <card.icon className="w-4 h-4" />
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${card.up ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}>
                  {card.change}
                </span>
              </div>
              <p className="text-xs text-stone-400 mb-1">{card.label}</p>
              <div className="text-2xl lg:text-3xl font-bold text-stone-800">
                <AnimatedNumber value={card.value} decimals={card.value % 1 === 0 ? 0 : 1} />
                <span className="text-sm font-normal text-stone-400 ml-0.5">{card.suffix}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
