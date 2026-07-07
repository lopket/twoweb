import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";

const stores = [
  { name:"城东旗舰店", score:92, change:3, status:"达标" as const },
  { name:"城西万达店", score:65, change:-8, status:"不达标" as const },
  { name:"城南万象城店", score:78, change:2, status:"临界" as const },
  { name:"城北银泰店", score:70, change:-12, status:"不达标" as const },
  { name:"市中心店", score:88, change:5, status:"达标" as const },
];

const statusColors: Record<string, string> = { "达标": "text-emerald-600 bg-emerald-50", "不达标": "text-rose-600 bg-rose-50", "临界": "text-amber-600 bg-amber-50" };

export default function StoreScores() {
  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <h3 className="text-xl lg:text-2xl font-bold text-stone-800">陈列巡检评分</h3>
          <p className="text-stone-400 mt-1 text-sm">场 · 标准化模板覆盖 5/5</p>
        </motion.div>
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {stores.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }} className="p-5 rounded-2xl bg-white border border-stone-200 hover:border-warm-300 shadow-sm transition-all">
              <p className="text-sm font-medium text-stone-800 mb-1">{s.name}</p>
              <div className="text-3xl font-bold mb-1" style={{ color: s.status === "达标" ? "#059669" : s.status === "不达标" ? "#e11d48" : "#d97706" }}>{s.score}</div>
              <div className="flex items-center justify-between text-xs">
                <span className={`flex items-center gap-0.5 ${s.change >= 0 ? "text-emerald-500" : "text-rose-500"}`}>{s.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}{Math.abs(s.change)}分</span>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColors[s.status]}`}>{s.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
