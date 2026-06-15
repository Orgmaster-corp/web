import { navigation } from '../../data/navigation';
import { contacts } from '../../data/company';
import { Container } from '../../shared/Container/Container';

export function Footer() {
  return (
    <footer className="pb-9" id="about">
      <Container className="grid grid-cols-[1fr_auto_1fr] items-center gap-7 rounded-[28px] border border-white/80 bg-white/40 px-7 py-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.86)] backdrop-blur-[22px] max-[900px]:flex max-[900px]:flex-wrap max-[900px]:justify-start">
        <a className="font-bold text-[#4e5a70] no-underline" href="/" aria-label="ОргМастер repair lab">
          <span className="text-[#151c2c]">ОргМастер</span> repair lab
        </a>

        <address className="flex gap-[22px] not-italic max-[900px]:flex-wrap">
          <a className="text-[0.9rem] text-[#7b879b] no-underline transition hover:text-[#6580ff]" href={contacts.phoneHref}>
            {contacts.phone}
          </a>
          <a className="text-[0.9rem] text-[#7b879b] no-underline transition hover:text-[#6580ff]" href={contacts.emailHref}>
            {contacts.email}
          </a>
        </address>

        <nav className="flex justify-end gap-[18px] max-[900px]:flex-wrap max-[900px]:justify-start" aria-label="Навигация в подвале">
          {navigation.map((item) => (
            <a
              className="text-[0.9rem] text-[#7b879b] no-underline transition hover:text-[#6580ff]"
              key={item.href}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </Container>
    </footer>
  );
}
