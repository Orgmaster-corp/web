import { useEffect, useState, type ReactElement, type SVGProps } from 'react';
import { navigation } from '../../data/navigation';
import { Button } from '../../shared/Button/Button';
import { Container } from '../../shared/Container/Container';
import logo from '../../assets/orgmaster-logo.png';

type HeaderProps = {
  onRepairRequestOpen: () => void;
};

type SocialLink = {
  label: string;
  href: string;
  Icon: (props: SVGProps<SVGSVGElement>) => ReactElement;
};

function TelegramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M20.2 5.2 3.8 11.5c-1.1.4-1.1 1.1-.2 1.4l4.2 1.3 1.6 5c.2.6.3.8.7.8.3 0 .5-.1.8-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3-14.1c.3-1.2-.5-1.8-1.6-1.3Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
      <path d="m8 14.1 9.7-6.2-7.5 7.4" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
    </svg>
  );
}

function VkIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.1 7.6c.1 4 2.1 8.6 6.9 8.6h.6v-3c1.5.2 2.7 1.3 3.6 3h2.8c-.7-1.9-2-3.3-3.1-3.9 1.1-.8 2.4-2.7 2.9-4.7h-2.6c-.8 2-2 3.7-3.1 3.8V7.6H9.5v6.6c-1.3-.5-2.7-2.8-2.8-6.6H4.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function AvitoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <circle cx="8" cy="8" r="3" fill="currentColor" opacity="0.95" />
      <circle cx="15.5" cy="7.5" r="2.2" fill="currentColor" opacity="0.56" />
      <circle cx="9" cy="15.5" r="2.5" fill="currentColor" opacity="0.72" />
      <circle cx="16" cy="16" r="3.2" fill="currentColor" opacity="0.88" />
    </svg>
  );
}

const socialLinks: SocialLink[] = [
  {
    label: 'Telegram',
    href: 'https://t.me/vlasoff_service',
    Icon: TelegramIcon,
  },
  {
    label: 'VK',
    href: 'https://vk.com/remontplatspb',
    Icon: VkIcon,
  },
  {
    label: 'Avito',
    href: 'https://www.avito.ru/sankt-peterburg/predlozheniya_uslug/remont_elektroniki_mikroshem_plat_payka_4212923725?utm_campaign=native&utm_medium=item_page_ios&utm_source=soc_sharing_seller',
    Icon: AvitoIcon,
  },
];

export function Header({ onRepairRequestOpen }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const openRepairRequest = () => {
    setIsMenuOpen(false);
    onRepairRequestOpen();
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-7 z-10 max-[520px]:top-4">
      <Container className="pointer-events-auto relative flex min-h-[88px] items-center justify-between gap-7 rounded-[28px] border border-white/80 bg-white/45 px-6 shadow-[0_28px_90px_rgba(96,118,160,0.18),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-[28px] max-[520px]:min-h-[68px] max-[520px]:rounded-[22px] max-[520px]:px-4">
        <a
          className="inline-flex items-center gap-2.5 whitespace-nowrap text-[1.02rem] font-extrabold text-[#151c2c] no-underline"
          href="/"
          aria-label="ОргМастер repair lab"
          onClick={() => setIsMenuOpen(false)}
        >
          <img className="h-[38px] w-[38px] object-cover" src={logo} alt="" aria-hidden="true" />
          <span className="inline-flex items-baseline gap-2 text-[#151c2c]">
            ОргМастер
            <small className="text-[0.72rem] font-medium text-[#7b879b] max-[420px]:hidden">repair lab</small>
          </span>
        </a>

        <nav
          className="flex items-center gap-[clamp(18px,3vw,42px)] max-[1120px]:hidden"
          aria-label="Основная навигация"
        >
          {navigation.map((item) => (
            <a
              className="text-[0.8rem] text-[#4e5a70] no-underline transition hover:text-[#6580ff]"
              key={item.href}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3.5">
          <div className="flex items-center gap-2 max-[1120px]:hidden" aria-label="Социальные сети">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/45 text-[#4e5a70] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-[20px] transition hover:-translate-y-0.5 hover:border-[#7d93ff]/50 hover:text-[#6580ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff]"
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
          <Button
            href="#repair-request"
            variant="ghost"
            className="max-[1120px]:hidden"
            onClick={(event) => {
              event.preventDefault();
              openRepairRequest();
            }}
          >
            Связаться с инженером
          </Button>
          <button
            className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border border-white/80 bg-white/58 text-[#151c2c] shadow-[0_12px_34px_rgba(112,137,190,0.16),inset_0_1px_0_rgba(255,255,255,0.96)] transition hover:border-[#7d93ff]/50 hover:text-[#6580ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff] max-[1120px]:grid max-[520px]:h-11 max-[520px]:w-11"
            type="button"
            aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
          >
            <span className="relative h-4 w-5" aria-hidden="true">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition ${
                  isMenuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition ${
                  isMenuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>

        {isMenuOpen && (
          <div
            className="absolute inset-x-0 top-[calc(100%+10px)] hidden rounded-[24px] border border-white/80 bg-white/82 p-3 shadow-[0_24px_70px_rgba(96,118,160,0.2),inset_0_1px_0_rgba(255,255,255,0.96)] backdrop-blur-[24px] max-[1120px]:block"
            id="mobile-navigation"
          >
            <nav className="grid gap-1" aria-label="Мобильная навигация">
              {navigation.map((item) => (
                <a
                  className="rounded-[18px] px-4 py-3 text-[0.92rem] font-bold text-[#4e5a70] no-underline transition hover:bg-white/72 hover:text-[#151c2c]"
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="mt-2 grid grid-cols-3 gap-2" aria-label="Социальные сети">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    className="grid min-h-12 place-items-center rounded-[18px] border border-white/80 bg-white/58 text-[#4e5a70] shadow-[inset_0_1px_0_rgba(255,255,255,0.96)] transition hover:border-[#7d93ff]/45 hover:text-[#6580ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff]"
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
              <button
                className="mt-1 min-h-12 rounded-[18px] border border-[#7d93ff]/20 bg-white/68 px-4 py-3 text-left text-[0.78rem] font-bold uppercase tracking-[0.08em] text-[#151c2c] shadow-[inset_0_1px_0_rgba(255,255,255,0.96)] transition hover:border-[#7d93ff]/45 hover:text-[#6580ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff]"
                type="button"
                onClick={openRepairRequest}
              >
                Связаться с инженером
              </button>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
