import { BookOpen, Layers, CreditCard, MailCheck, Smartphone } from "lucide-react";

const TRUST_ITEMS = [
  { icon: BookOpen, label: "12,000+ eBooks" },
  { icon: Layers, label: "16+ Categories" },
  { icon: CreditCard, label: "One-Time Payment" },
  { icon: MailCheck, label: "Digital Delivery" },
  { icon: Smartphone, label: "Mobile & Laptop Access" },
];

export function TrustStrip() {
  return (
    <section
      aria-label="Library highlights"
      className="bg-[#FFFFFF] border-b border-[#183B32]/12"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-start lg:justify-center gap-3"
              >
                <Icon
                  className="w-4 h-4 text-[#D7A85B] shrink-0"
                  strokeWidth={1.75}
                />
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#252525] font-medium whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
