import { BrandLogo } from "@/components/ui/brand-logo";
import { companyProfile, navItems } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8 bg-slate-950/36">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <BrandLogo />
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300/72">
            {companyProfile.description}
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-200/72">
            Навигация
          </div>
          <nav className="mt-5 grid gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300/74 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-200/72">
            Контакты
          </div>
          <div className="mt-5 space-y-3 text-sm text-slate-300/74">
            <a href={`mailto:${companyProfile.email}`} className="block hover:text-white">
              {companyProfile.email}
            </a>
            <div>{companyProfile.location}</div>
            <div>{companyProfile.responseTime}</div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div>
            © {new Date().getFullYear()} {companyProfile.name}. Все права защищены.
          </div>
          <div>AI-автоматизация заявок, звонков и клиентского сервиса</div>
        </div>
      </div>
    </footer>
  );
}
