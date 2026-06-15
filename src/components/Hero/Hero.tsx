import { Button } from '../../shared/Button/Button';
import { Container } from '../../shared/Container/Container';
import heroBoard from '../../assets/hero-board.png';
import { CircuitBoardIcon, CrosshairIcon, ShieldCheckIcon, ShieldIcon, ZapIcon } from '../../../public/assets/icons';

export function Hero() {
  const advantages = [
    { icon: <ZapIcon />, title: 'Диагностика', text: 'от 1 дня' },
    { icon: <CrosshairIcon />, title: 'Точное', text: 'оборудование' },
    { icon: <CircuitBoardIcon />, title: 'Компонентный', text: 'ремонт' },
    { icon: <ShieldCheckIcon />, title: 'Без лишних', text: 'переплат' },
  ];

  return (
    <section
      className="relative isolate min-h-[980px] overflow-hidden pb-[58px] pt-[178px] after:absolute after:inset-0 after:-z-10 after:bg-[linear-gradient(90deg,rgba(245,248,255,0.98)_0%,rgba(245,248,255,0.76)_38%,rgba(245,248,255,0.18)_100%),radial-gradient(circle_at_76%_34%,rgba(255,255,255,0.72),transparent_5%),radial-gradient(circle_at_8%_14%,rgba(255,229,240,0.55),transparent_24%)] max-[980px]:min-h-[1080px] max-[640px]:min-h-[1120px] max-[640px]:pt-[118px]"
      id="services"
      aria-labelledby="hero-title"
    >
      <div
        className="absolute inset-0 -z-20 "
        aria-hidden="true"
      >
        <img
          className="absolute right-[10vw] top-[50px] h-auto w-[min(50vw,660px)] object-contain object-center brightness-[0.86] contrast-[1.22] saturate-[0.9] drop-shadow-[0_54px_95px_rgba(82,116,160,0.24)] max-[980px]:right-[-12vw] max-[980px]:top-[470px] max-[980px]:w-[min(94vw,560px)] max-[640px]:right-[-34vw] max-[640px]:top-[540px] max-[640px]:w-[118vw]"
          src={heroBoard}
          alt=""
        />
        <div className="absolute right-0 top-[42%] h-[42vw] w-[42vw] rounded-full border border-white/45 opacity-25 blur-[0.4px]" />
      </div>

      <Container className="relative grid min-h-[744px] animate-[fade-up_700ms_ease_both] grid-cols-[minmax(0,0.95fr)_minmax(360px,1.05fr)] items-end max-[980px]:min-h-[860px] max-[980px]:grid-cols-1 max-[640px]:min-h-[960px]">
        <div className="max-w-[560px] pb-[140px] max-[980px]:pb-[320px] max-[640px]:pb-[430px]">
          <p className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/80 bg-white/50 px-[18px] py-3.5 text-[0.9rem] font-bold text-[#4e5a70] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-[22px]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7d93ff] shadow-[0_0_16px_rgba(125,147,255,0.7)]" />
            Инженерный подход к сложным задачам
          </p>
          <h1
            id="hero-title"
            className="m-0 max-w-[590px] text-[clamp(3.2rem,5.5vw,5.8rem)] font-medium leading-[1.08] tracking-normal text-[#151c2c] max-[640px]:text-[clamp(2.6rem,14vw,4rem)]"
          >
            Ремонт электронных плат любой сложности
          </h1>
          <p className="mb-8 mt-[30px] max-w-[440px] text-[clamp(1rem,1.35vw,1.18rem)] leading-[1.72] text-[#4e5a70]">
            Восстанавливаем даже то, что другие считают невозможным. Современное
            оборудование, опытные инженеры и внимание к деталям.
          </p>
          <Button href="#contact">↗ Отправить плату на диагностику</Button>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 grid grid-cols-4 rounded-[30px] border border-white/80 bg-white/45 px-9 py-8 shadow-[0_28px_90px_rgba(96,118,160,0.18),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-[30px] max-[980px]:grid-cols-2 max-[980px]:gap-y-6 max-[640px]:grid-cols-1 max-[640px]:p-6"
          aria-label="Преимущества"
        >
          {advantages.map(({ icon, title, text }, index) => (
            <div
              className={`${index === 1 ? 'max-[980px]:border-r-0' : ''} flex min-w-0 items-center gap-[18px] border-r border-[#7d93ff]/15 px-7 first:pl-0 last:border-r-0 last:pr-0 max-[640px]:border-r-0 max-[640px]:border-b max-[640px]:border-[#7d93ff]/15 max-[640px]:px-0 max-[640px]:py-4 max-[640px]:last:border-b-0`}
              key={title}
            >
              <span className="grid h-14 w-14 flex-none place-items-center rounded-[18px] border border-white/80 bg-white/45 text-[1.35rem] text-[#6580ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                {icon}
              </span>
              <p className="m-0 font-bold leading-normal text-[#151c2c]">
                {title}
                <small className="block text-[0.92rem] font-medium text-[#4e5a70]">{text}</small>
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
