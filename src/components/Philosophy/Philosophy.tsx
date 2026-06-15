import { Container } from '../../shared/Container/Container';

export function Philosophy() {
  return (
    <section
      className="relative overflow-hidden py-[clamp(88px,12vw,150px)] pb-[54px]"
      id="approach"
      aria-labelledby="philosophy-title"
    >
      <Container className="relative grid grid-cols-[minmax(0,1fr)_minmax(300px,0.58fr)] items-end gap-[clamp(36px,7vw,86px)] max-[820px]:grid-cols-1">
        <div
          className="pointer-events-none absolute -top-[20%] -right-[14%] h-60 w-[58%] rotate-[-8deg] bg-[radial-gradient(closest-side,rgba(125,147,255,0.18),transparent_74%),linear-gradient(100deg,transparent,rgba(255,255,255,0.78),transparent)] opacity-90 blur-[18px]"
          aria-hidden="true"
        />
        <h2
          id="philosophy-title"
          className="relative m-0 max-w-[800px] text-[clamp(2.2rem,4.7vw,5.2rem)] font-medium leading-[1.08] tracking-normal text-[#151c2c]"
        >
          мы не просто меняем детали — мы возвращаем технику к жизни
        </h2>
        <p className="relative m-0 max-w-[520px] rounded-[28px] border border-white/80 bg-white/40 p-[30px] text-[clamp(1rem,1.35vw,1.1rem)] leading-[1.75] text-[#4e5a70] shadow-[0_28px_90px_rgba(96,118,160,0.18),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-[26px]">
          Каждая плата проходит ручную диагностику инженером: микроскоп, осциллограф,
          трассировка цепей и разговор с тем, кто будет вести ремонт. Мы берёмся за сложные
          случаи, где важны не скорость замены, а точная причина отказа.
        </p>
      </Container>
    </section>
  );
}
