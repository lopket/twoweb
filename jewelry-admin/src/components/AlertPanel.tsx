import { motion } from "framer-motion";
import { AlertTriangle, Bell, Clock, ArrowRight } from "lucide-react";

const alerts = [
  { id:"a1", store:"城西万达店", text:"连续3周执行评分低于70分，标准化动作缺失严重，已自动触发督导整改流程", time:"7分钟前", severity:"high" as const },
  { id:"a2", store:"黄金品类", text:"5家门店库存周转率低于行业基准(4.5次/年)，AI建议：启动以旧换新促销活动", time:"25分钟前", severity:"medium" as const },
  { id:"a3", store:"城东旗舰店", text:"滞销品占比达18%，超过15%警戒线，其中翡翠类滞销60天以上库存占比最大", time:"1小时前", severity:"high" as const },
  { id:"a4", store:"城南万象城店", text:"翡翠柜组养护逾期3天未处理，养护日历已自动重置提醒", time:"3小时前", severity:"medium" as const },
  { id:"a5", store:"城北银泰店", text:"陈列巡检评分较上月下降12分(82→70)，柜面灯光色温偏差超标", time:"昨天", severity:"low" as const },
];

const severityStyle: Record<string, string> = {
  high: "border-l-rose-500 bg-rose-50/50", medium: "border-l-amber-500 bg-amber-50/50", low: "border-l-blue-500 bg-blue-50/50",
};
const dotStyle: Record<string, string> = { high: "bg-rose-500", medium: "bg-amber-500", low: "bg-blue-500" };

export default function AlertPanel() {
  return (
    <section id="alerts" className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <span className="text-xs font-semibold tracking-widest text-warm-500 uppercase">预警中心</span>
          <h2 className="text-2xl lg:text-3xl font-bold text-stone-800 mt-1">AI 主动预警与处理建议</h2>
          <p className="text-stone-400 mt-1.5">系统自动识别异常，推送整改方案，问题发现到处理形成闭环</p>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
          {/* Alerts */}
          <div className="space-y-3">
            {alerts.map((a, i) => (
              <motion.div key={a.id} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className={`flex items-start gap-3.5 p-4 rounded-xl border-l-4 ${severityStyle[a.severity]} border border-stone-200 shadow-sm`}>
                <span className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${dotStyle[a.severity]}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-stone-700 leading-relaxed"><span className="font-semibold text-stone-800">{a.store}</span> {a.text}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center gap-1 text-xs text-stone-400"><Clock className="w-3 h-3" />{a.time}</span>
                    <button className="text-xs text-warm-600 hover:text-warm-700 font-medium flex items-center gap-0.5">去处理 <ArrowRight className="w-3 h-3" /></button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Suggestions */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-warm-50 to-cream-50 border border-warm-200">
            <div className="flex items-center gap-2 mb-4"><Bell className="w-5 h-5 text-warm-600" /><h3 className="text-base font-bold text-stone-800">智能建议摘要</h3></div>
            <div className="space-y-4">
              {[ { icon: AlertTriangle, title: "黄金品类促销", desc: "5家门店黄金周转率低于基准，建议启动以旧换新活动，预计可提升周转 25%" },
                  { icon: AlertTriangle, title: "翡翠滞销调拨", desc: "城东旗舰店翡翠手镯滞销72天，AI分析城南万象城店翡翠成交率高35%，建议调拨 6 件" },
                  { icon: AlertTriangle, title: "养护流程优化", desc: "城南翡翠柜组养护逾期，建议增设养护日历自动提醒 + 店长确认机制" },
                ].map((s, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.08 }} className="p-3.5 rounded-xl bg-white/80 border border-warm-200/60">
                  <p className="text-sm font-semibold text-stone-800 mb-0.5">{s.title}</p>
                  <p className="text-xs text-stone-500 leading-relaxed">{s.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
