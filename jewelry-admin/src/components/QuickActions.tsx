import { motion } from "framer-motion";
import { ClipboardList, AlertTriangle, ArrowRight, Package, Store, LineChart } from "lucide-react";

const actions = [
  { icon: ClipboardList, label: "待执行任务", desc: "3 项任务逾期，5 项待处理", color: "text-rose-500", bg: "bg-rose-50", href: "#store", count: "8" },
  { icon: AlertTriangle, label: "库存预警", desc: "黄金周转放缓，翡翠滞销 60 天+", color: "text-amber-500", bg: "bg-amber-50", href: "#inventory", count: "4" },
  { icon: Package, label: "待养护品项", desc: "2 项养护已逾期，紧急处理", color: "text-orange-500", bg: "bg-orange-50", href: "#alerts", count: "6" },
  { icon: LineChart, label: "数据复盘", desc: "月度经营数据待分析与提报", color: "text-warm-600", bg: "bg-warm-50", href: "#dashboard", count: "1" },
];

export default function QuickActions() {
  return (
    <section id="quick-actions" className="py-12 lg:py-16 bg-white border-b border-stone-100">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-stone-800">今日待办与处理建议</h2>
          <p className="text-stone-400 mt-1.5">点击事项快速跳转至对应管理模块</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((item, i) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => document.querySelector(item.href)?.scrollIntoView({ behavior: "smooth" })}
              className="group relative text-left p-5 lg:p-6 rounded-2xl bg-white border border-stone-200 hover:border-warm-300 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2.5 rounded-xl ${item.bg}`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <span className="text-xs font-bold text-white bg-warm-500 rounded-full w-5 h-5 flex items-center justify-center">{item.count}</span>
              </div>
              <h3 className="text-sm font-semibold text-stone-800 mb-1">{item.label}</h3>
              <p className="text-xs text-stone-400 leading-relaxed">{item.desc}</p>
              <div className="mt-3 flex items-center gap-1 text-xs text-warm-500 opacity-0 group-hover:opacity-100 transition-opacity">
                去处理 <ArrowRight className="w-3 h-3" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
