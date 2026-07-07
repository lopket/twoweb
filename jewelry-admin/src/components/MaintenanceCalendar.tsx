import { motion } from "framer-motion";
import { CalendarDays, AlertCircle } from "lucide-react";

const events = [
  { day:"04", month:"已逾期", title:"翡翠柜组 · 月度专业养护", desc:"城南万象城店 · 负责人：刘伟", urgent: true },
  { day:"10", month:"07月", title:"珍珠 · 季度专业清洁与光泽检测", desc:"全部门店珍珠柜组 · 循环养护周期到", urgent: false },
  { day:"12", month:"07月", title:"黄金 · 超声波清洗 + 表面抛光", desc:"城东旗舰店、市中心店", urgent: false },
  { day:"15", month:"07月", title:"钻石 · 镶嵌牢固度 + 火彩检测", desc:"全部门店 · 月度例行质检", urgent: false },
  { day:"18", month:"07月", title:"铂金 · 专业抛光翻新", desc:"城西万达店、城北银泰店", urgent: false },
];

export default function MaintenanceCalendar() {
  return (
    <section className="py-14 lg:py-20 bg-stone-50/50">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {/* Calendar */}
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-6">
              <h3 className="text-xl lg:text-2xl font-bold text-stone-800">养护日历</h3>
              <p className="text-stone-400 mt-1 text-sm">周期性养护任务 · 逾期自动升级</p>
            </motion.div>
            <div className="space-y-2.5">
              {events.map((e, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className={`flex gap-4 p-4 rounded-xl border shadow-sm ${e.urgent ? "bg-rose-50 border-rose-200" : "bg-white border-stone-200"}`}>
                  <div className="text-center w-12 flex-shrink-0"><div className={`text-xl font-bold leading-none ${e.urgent ? "text-rose-500" : "text-stone-700"}`}>{e.day}</div><div className="text-xs text-stone-400 mt-0.5">{e.month}</div></div>
                  <div className="flex-1"><div className={`text-sm font-semibold ${e.urgent ? "text-rose-700" : "text-stone-800"}`}>{e.title}</div><div className="text-xs text-stone-400 mt-0.5">{e.desc}</div></div>
                  {e.urgent && <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />}
                </motion.div>
              ))}
            </div>
          </div>
          {/* Quote / Summary */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="p-6 lg:p-8 rounded-2xl bg-gradient-to-br from-stone-800 to-stone-900 text-white flex flex-col justify-between">
            <div>
              <CalendarDays className="w-8 h-8 text-warm-400 mb-4" />
              <h3 className="text-xl lg:text-2xl font-bold mb-2">养护即经营</h3>
              <p className="text-sm text-stone-300 leading-relaxed">珠宝品类需要精细养护，定期的清洁、抛光、质检不仅能延长货品寿命，更是维持客户信任的关键。系统自动排期、提前提醒、逾期升级，让养护不再被遗忘。</p>
            </div>
            <div className="mt-6 flex items-center gap-3 text-sm">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-emerald-400" />本月已完<span>成 3 项</span></span>
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-rose-400" />逾期 1 项</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
