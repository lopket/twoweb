import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Diamond, Menu, X, Phone } from "lucide-react";

const navItems = [
  { label: "经营概览", href: "#dashboard" },
  { label: "库存管理", href: "#inventory" },
  { label: "门店执行", href: "#store" },
  { label: "预警中心", href: "#alerts" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 backdrop-blur-lg shadow-sm border-b border-warm-100"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1700px] mx-auto px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between">
        <a href="#hero" onClick={() => scrollTo("#hero")} className="flex items-center gap-2.5 group cursor-pointer">
          <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-xl bg-gradient-to-br from-warm-400 to-warm-600 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
            <Diamond className="w-5 h-5 lg:w-5.5 lg:h-5.5 text-white" strokeWidth={2} />
          </div>
          <span className="text-lg lg:text-xl font-bold tracking-tight text-stone-800">珠宝通</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              className="text-sm font-medium text-stone-600 hover:text-warm-600 transition-colors duration-200"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#footer")}
            className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-warm-500 to-warm-600 text-white text-sm font-medium rounded-lg hover:from-warm-600 hover:to-warm-700 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <Phone className="w-4 h-4" />
            联系我们
          </button>
        </div>

        <button className="lg:hidden p-2 text-stone-600" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-warm-100 overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="text-left text-sm font-medium text-stone-600 hover:text-warm-600 py-2 transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo("#footer")}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-warm-500 to-warm-600 text-white text-sm font-medium rounded-lg"
              >
                <Phone className="w-4 h-4" />
                联系我们
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
