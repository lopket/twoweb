import { motion } from "framer-motion";

const employees = [
  { name:"王敏", role:"城东旗舰店 · 店长", course:"连锁标准化管理高级课程", progress:85, initial:"王", color:"bg-blue-500" },
  { name:"赵强", role:"城西万达店 · 店长", course:"库存管控与动销分析", progress:42, initial:"赵", color:"bg-amber-500" },
  { name:"刘伟", role:"城南万象城店 · 鉴定师", course:"珠宝鉴定与养护认证 (2026-Q2)", progress:100, initial:"刘", color:"bg-emerald-500" },
  { name:"林芳", role:"市中心店 · 店长", course:"客户体验与陈列管理", progress:68, initial:"林", color:"bg-warm-500" },
  { name:"陈艳", role:"城西万达店 · 销售顾问", course:"钻石品类专业知识", progress:30, initial:"陈", color:"bg-rose-400" },
];

export default function EmployeeTraining() {
  return (
    <section className="py-14 lg:py-20 bg-stone-50/50">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <h3 className="text-xl lg:text-2xl font-bold text-stone-800">员工培训进度</h3>
          <p className="text-stone-400 mt-1 text-sm">人 · 能力成长路径可量化</p>
        </motion.div>
        <div className="space-y-3">
          {employees.map((e, i) => (
            <motion.div key={e.name} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-stone-200 hover:border-warm-200 shadow-sm transition-all">
              <div className={`w-10 h-10 rounded-full ${e.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>{e.initial}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-stone-800">{e.name}</p>
                <p className="text-xs text-stone-400">{e.role}</p>
                <p className="text-xs text-stone-400 mt-0.5 truncate">{e.course}</p>
              </div>
              <div className="w-28 lg:w-40">
                <div className="flex items-center justify-between text-xs mb-1"><span className="text-stone-500">进度</span><span className={`font-semibold ${e.progress === 100 ? "text-emerald-600" : e.progress > 60 ? "text-warm-600" : "text-amber-600"}`}>{e.progress}%</span></div>
                <div className="h-2 rounded-full bg-stone-100 overflow-hidden"><div className={`h-full rounded-full transition-all duration-700 ${e.progress === 100 ? "bg-emerald-500" : e.progress > 60 ? "bg-warm-500" : "bg-amber-400"}`} style={{ width: `${e.progress}%` }} /></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
