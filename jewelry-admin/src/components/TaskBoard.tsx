import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, AlertCircle, User, Package, LayoutGrid } from "lucide-react";

interface Task {
  id: string; title: string; store: string; assignee: string; dimension: string; dueDate: string; status: string; score?: number;
}
const initialTasks: Task[] = [
  { id:"t1", title:"晨会执行标准宣导", store:"城东旗舰店", assignee:"王敏", dimension:"人", dueDate:"今日", status:"已完成", score:95 },
  { id:"t2", title:"当日重点货品盘点", store:"城东旗舰店", assignee:"李明", dimension:"货", dueDate:"今日", status:"已完成", score:100 },
  { id:"t3", title:"柜面陈列标准检查", store:"城东旗舰店", assignee:"张莉", dimension:"场", dueDate:"今日", status:"已完成", score:88 },
  { id:"t4", title:"滞销品调拨建议提报", store:"城西万达店", assignee:"赵强", dimension:"货", dueDate:"明日", status:"待处理" },
  { id:"t5", title:"员工销售技巧培训考核", store:"城西万达店", assignee:"陈艳", dimension:"人", dueDate:"2026-07-09", status:"进行中" },
  { id:"t6", title:"翡翠柜组月度养护", store:"城南万象城店", assignee:"刘伟", dimension:"货", dueDate:"2026-07-04", status:"已逾期" },
  { id:"t7", title:"门店环境巡检评分", store:"城南万象城店", assignee:"周婷", dimension:"场", dueDate:"2026-07-08", status:"进行中" },
  { id:"t8", title:"黄金柜台灯光校准", store:"城北银泰店", assignee:"吴刚", dimension:"场", dueDate:"2026-07-06", status:"已逾期" },
  { id:"t9", title:"新员工带教计划提交", store:"市中心店", assignee:"林芳", dimension:"人", dueDate:"2026-07-10", status:"待处理" },
  { id:"t10", title:"月度经营数据复盘", store:"市中心店", assignee:"林芳", dimension:"人", dueDate:"2026-07-12", status:"待处理" },
];

const dimMeta: Record<string, { icon: any; color: string; bg: string }> = {
  "人": { icon: User, color: "text-blue-600", bg: "bg-blue-50" },
  "货": { icon: Package, color: "text-amber-600", bg: "bg-amber-50" },
  "场": { icon: LayoutGrid, color: "text-warm-600", bg: "bg-warm-50" },
};

const statusStyle: Record<string, string> = {
  "已完成": "bg-emerald-50 text-emerald-600", "进行中": "bg-blue-50 text-blue-600",
  "待处理": "bg-amber-50 text-amber-600", "已逾期": "bg-rose-50 text-rose-600",
};

export default function TaskBoard() {
  const [tasks] = useState(initialTasks);
  const [filter, setFilter] = useState("all");
  const filtered = filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  return (
    <section id="store" className="py-14 lg:py-20 bg-stone-50/50">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8">
          <span className="text-xs font-semibold tracking-widest text-warm-500 uppercase">门店执行</span>
          <h2 className="text-2xl lg:text-3xl font-bold text-stone-800 mt-1">周期任务执行清单</h2>
          <p className="text-stone-400 mt-1.5">人 · 货 · 场 三维覆盖，任务自动派发，状态实时追踪</p>
        </motion.div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {[{ key: "all", label: "全部" }, { key: "已完成", label: "已完成" }, { key: "进行中", label: "进行中" }, { key: "待处理", label: "待处理" }, { key: "已逾期", label: "已逾期" }].map((f) => (
            <button key={f.key} onClick={() => setFilter(f.key)} className={`px-4 py-1.5 text-xs font-medium rounded-full transition-colors ${filter === f.key ? "bg-warm-500 text-white" : "bg-white text-stone-500 border border-stone-200 hover:border-warm-300 hover:text-warm-600"}`}>
              {f.label}
              {f.key !== "all" && <span className="ml-1.5 opacity-60">({tasks.filter((t) => t.status === f.key).length})</span>}
            </button>
          ))}
        </div>

        {/* Task table */}
        <div className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-stone-50 text-stone-500 text-xs font-semibold">
                <th className="text-left py-3.5 px-5">任务名称</th>
                <th className="text-left py-3.5 px-5">门店</th>
                <th className="text-left py-3.5 px-5">负责人</th>
                <th className="text-center py-3.5 px-5">维度</th>
                <th className="text-left py-3.5 px-5">截止日期</th>
                <th className="text-center py-3.5 px-5">状态</th>
                <th className="text-right py-3.5 px-5">评分</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((task, i) => {
                const dim = dimMeta[task.dimension] || dimMeta["人"];
                const DimIcon = dim.icon;
                return (
                  <motion.tr key={task.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-t border-stone-100 hover:bg-stone-50/80 transition-colors">
                    <td className="py-3.5 px-5 font-medium text-stone-800">{task.title}</td>
                    <td className="py-3.5 px-5 text-stone-500">{task.store}</td>
                    <td className="py-3.5 px-5 text-stone-500">{task.assignee}</td>
                    <td className="py-3.5 px-5 text-center"><span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${dim.bg} ${dim.color}`}><DimIcon className="w-3 h-3" />{task.dimension}</span></td>
                    <td className="py-3.5 px-5 text-stone-500">{task.dueDate}</td>
                    <td className="py-3.5 px-5 text-center"><span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${statusStyle[task.status] || "bg-stone-100 text-stone-500"}`}>
                      {task.status === "已完成" ? <CheckCircle2 className="w-3 h-3" /> : task.status === "进行中" ? <Clock className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                      {task.status}
                    </span></td>
                    <td className="py-3.5 px-5 text-right font-semibold">{task.score ?? <span className="text-stone-300">-</span>}</td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
