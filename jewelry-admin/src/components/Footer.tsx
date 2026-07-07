import { Diamond, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-stone-900 text-stone-400">
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-warm-400 to-warm-600 flex items-center justify-center"><Diamond className="w-5 h-5 text-white" /></div>
              <span className="text-lg font-bold text-white">珠宝通</span>
            </div>
            <p className="text-sm leading-relaxed max-w-md">珠宝连锁零售数字化管理平台，通过标准化执行引擎、货品全生命周期管控、员工成长体系与数据驾驶舱，帮助珠宝连锁企业实现从经验驱动到数据驱动的管理升级。</p>
            <div className="flex gap-4 mt-6">
              {[Phone, Mail, MapPin].map((Icon, i) => (
                <div key={i} className="w-9 h-9 rounded-lg bg-stone-800 flex items-center justify-center hover:bg-warm-600 hover:text-white transition-colors cursor-pointer"><Icon className="w-4 h-4" /></div>
              ))}
            </div>
          </div>
          <div><h4 className="text-sm font-semibold text-white mb-4">快速导航</h4><div className="space-y-2.5 text-sm">{[["经营概览","#dashboard"],["库存管理","#inventory"],["门店执行","#store"],["预警中心","#alerts"]].map(([l, h]) => (<a key={l} href={h} className="block hover:text-warm-400 transition-colors">{l}</a>))}</div></div>
          <div><h4 className="text-sm font-semibold text-white mb-4">联系我们</h4><div className="space-y-2.5 text-sm"><p>服务热线：400-888-9999</p><p>邮箱：contact@zhubaotong.com</p><p>工作时间：周一至周五 9:00-18:00</p></div></div>
        </div>
        <div className="mt-12 pt-6 border-t border-stone-800 text-xs text-center lg:text-left">© 2026 珠宝通 · 珠宝连锁零售管理系统  |  演示版 v2.1.0</div>
      </div>
    </footer>
  );
}
