import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, Trash2, TrendingUp, AlertTriangle, Search, X } from "lucide-react";

interface Item {
  id: string; category: string; qty: number; unitValue: number; status: string;
}
const initialItems: Item[] = [
  { id: "1", category: "钻石", qty: 326, unitValue: 3.93, status: "正常" },
  { id: "2", category: "黄金", qty: 852, unitValue: 1.15, status: "注意：周转慢" },
  { id: "3", category: "翡翠", qty: 415, unitValue: 1.25, status: "预警：滞销60天+" },
  { id: "4", category: "铂金", qty: 268, unitValue: 0.78, status: "正常" },
  { id: "5", category: "珍珠", qty: 472, unitValue: 0.36, status: "注意：库存偏高" },
  { id: "6", category: "彩宝", qty: 514, unitValue: 0.25, status: "正常" },
];

function formatMoney(v: number) { return v.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

export default function InventoryManager() {
  const [items, setItems] = useState<Item[]>(initialItems);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newQty, setNewQty] = useState(1);
  const [newVal, setNewVal] = useState(1);

  const updateQty = (id: string, delta: number) => {
    setItems((prev) => prev.map((it) => it.id === id ? { ...it, qty: Math.max(0, it.qty + delta) } : it));
  };

  const removeItem = (id: string) => { setItems((prev) => prev.filter((it) => it.id !== id)); };

  const addItem = () => {
    if (!newName.trim()) return;
    const id = String(Date.now());
    setItems((prev) => [...prev, { id, category: newName.trim(), qty: newQty, unitValue: newVal, status: "新增" }]);
    setNewName(""); setNewQty(1); setNewVal(1); setShowAdd(false);
  };

  const totalValue = items.reduce((acc, it) => acc + it.qty * it.unitValue, 0);
  const totalQty = items.reduce((acc, it) => acc + it.qty, 0);
  const slowItems = items.filter((it) => it.status.includes("预警") || it.status.includes("注意"));
  const slowPct = ((slowItems.reduce((a, i) => a + i.qty, 0) / totalQty) * 100).toFixed(1);

  return (
    <section id="inventory" className="py-14 lg:py-20 bg-white">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col lg:flex-row lg:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-semibold tracking-widest text-warm-500 uppercase">库存管理</span>
            <h2 className="text-2xl lg:text-3xl font-bold text-stone-800 mt-1">货品全生命周期管控</h2>
            <p className="text-stone-400 mt-1">点击 +/- 调整数量，实时计算库存价值</p>
          </div>
          <div className="flex items-center gap-4 mt-4 lg:mt-0">
            <div className="text-sm text-stone-500">总价值: <span className="font-bold text-warm-600 text-lg">{formatMoney(totalValue)}</span> 万元</div>
            <div className="text-sm text-stone-500">滞销占比: <span className={`font-bold ${Number(slowPct) > 12 ? "text-rose-500" : "text-stone-600"}`}>{slowPct}%</span></div>
          </div>
        </motion.div>

        {/* Summary Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200"><span className="text-xs text-stone-400">品类总数</span><div className="text-lg font-bold text-stone-800 mt-0.5">{items.length}</div></div>
          <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200"><span className="text-xs text-stone-400">库存总量</span><div className="text-lg font-bold text-stone-800 mt-0.5">{totalQty.toLocaleString()} 件</div></div>
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200"><span className="text-xs text-rose-500">预警品类</span><div className="text-lg font-bold text-rose-600 mt-0.5">{slowItems.length}</div></div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => setShowAdd(true)} className="p-3.5 rounded-xl bg-gradient-to-r from-warm-500 to-warm-600 text-white flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-shadow">
            <Plus className="w-4 h-4" /><span className="text-sm font-medium">新增品类</span>
          </motion.button>
        </div>

        {/* Inventory Table */}
        <AnimatePresence mode="popLayout">
          <div className="rounded-2xl border border-stone-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-stone-50 text-stone-500 text-xs font-semibold">
                  <th className="text-left py-3.5 px-5">品类</th>
                  <th className="text-right py-3.5 px-5">件数</th>
                  <th className="text-right py-3.5 px-5">单价(万元)</th>
                  <th className="text-right py-3.5 px-5">总价值(万元)</th>
                  <th className="text-center py-3.5 px-5">状态</th>
                  <th className="text-right py-3.5 px-5">操作</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, i) => (
                  <motion.tr
                    key={item.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ delay: i * 0.03 }}
                    className="border-t border-stone-100 hover:bg-stone-50/80 transition-colors"
                  >
                    <td className="py-4 px-5 font-medium text-stone-800">{item.category}</td>
                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-2 bg-stone-50 rounded-lg px-2 py-1">
                        <button onClick={() => updateQty(item.id, -1)} className="p-0.5 rounded hover:bg-stone-200 text-stone-400 hover:text-stone-600 transition-colors"><Minus className="w-3.5 h-3.5" /></button>
                        <span className="w-12 text-center font-semibold text-stone-800 tabular-nums">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-0.5 rounded hover:bg-stone-200 text-stone-400 hover:text-stone-600 transition-colors"><Plus className="w-3.5 h-3.5" /></button>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-right text-stone-500">{formatMoney(item.unitValue)}</td>
                    <td className="py-4 px-5 text-right font-semibold text-stone-800">{formatMoney(item.qty * item.unitValue)}</td>
                    <td className="py-4 px-5 text-center">
                      <span className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full ${
                        item.status === "正常" ? "bg-emerald-50 text-emerald-600" : item.status.includes("预警") ? "bg-rose-50 text-rose-600 animate-pulse" : "bg-amber-50 text-amber-600"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right">
                      <button onClick={() => removeItem(item.id)} className="p-1.5 rounded-lg hover:bg-rose-50 text-stone-300 hover:text-rose-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </AnimatePresence>

        {/* Add Modal */}
        <AnimatePresence>
          {showAdd && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm" onClick={() => setShowAdd(false)}>
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4" onClick={(e) => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-5"><h3 className="text-lg font-bold text-stone-800">新增库存品类</h3><button onClick={() => setShowAdd(false)}><X className="w-5 h-5 text-stone-400" /></button></div>
                <div className="space-y-4">
                  <div><label className="text-xs text-stone-500 mb-1 block">品类名称</label><input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="如：铂金对戒" className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-warm-300" /></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="text-xs text-stone-500 mb-1 block">件数</label><input type="number" min={1} value={newQty} onChange={(e) => setNewQty(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-warm-300" /></div>
                    <div><label className="text-xs text-stone-500 mb-1 block">单价(万元)</label><input type="number" min={0.1} step={0.1} value={newVal} onChange={(e) => setNewVal(Number(e.target.value))} className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-warm-300" /></div>
                  </div>
                  <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} onClick={addItem} className="w-full py-2.5 rounded-xl bg-gradient-to-r from-warm-500 to-warm-600 text-white font-medium shadow-sm">
                    确认添加
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
