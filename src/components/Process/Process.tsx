import { processSteps } from '../../data/processSteps';
import { Container } from '../../shared/Container/Container';
import { processMetrics } from './constants';

const CONNECTOR_CLASS =
  "after:absolute after:left-full after:top-[98px] after:h-px after:w-[clamp(18px,3vw,38px)] after:bg-[linear-gradient(90deg,rgba(125,147,255,0.38),rgba(125,147,255,0.18))] after:content-['']";

export function Process() {
  return (
    <section className="py-[42px] pb-12" id="process" aria-labelledby="process-title">
      <Container className="rounded-[34px] border border-white/80 bg-white/45 p-[clamp(34px,5vw,58px)] shadow-[0_28px_90px_rgba(96,118,160,0.18),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-[30px]">
        <div className="mb-[clamp(34px,5vw,58px)] flex items-start justify-between gap-8 max-[680px]:grid">
          <div>
            <p className="mb-[22px] flex items-center gap-2.5 text-[0.78rem] font-extrabold uppercase tracking-[0.08em] text-[#4e5a70] before:h-2.5 before:w-2.5 before:rounded-full before:bg-[#7d93ff] before:shadow-[0_0_16px_rgba(125,147,255,0.7)] before:content-['']">
              Как мы работаем
            </p>
            <h2 id="process-title" className="m-0 max-w-[520px] text-[clamp(2rem,3.3vw,3.2rem)] font-medium leading-[1.16] text-[#151c2c]">
              Прозрачный процесс и честный подход
            </h2>
          </div>
          <a
            className="inline-flex min-h-[54px] items-center rounded-full border border-white/80 bg-white/50 px-[22px] text-[0.92rem] font-bold text-[#151c2c] no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.96)]"
            href="#engineers"
          >
            Смотреть инженеров ↗
          </a>
        </div>

        <div className="grid grid-cols-4 gap-[clamp(18px,3vw,38px)] max-[980px]:grid-cols-2 max-[680px]:grid-cols-1">
          {processSteps.map((step, index) => {
            const connectorClass =
              index === 0 || index === 2
                ? `${CONNECTOR_CLASS} max-[680px]:after:hidden`
                : index === 1
                  ? `${CONNECTOR_CLASS} max-[980px]:after:hidden`
                  : '';

            return (
              <article
                className={`relative min-h-[230px] rounded-[22px] border border-white/75 bg-white/40 p-[22px] shadow-[0_18px_54px_rgba(112,137,190,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-[22px] ${connectorClass}`}
                key={step.title}
              >
                <span className="grid h-[42px] w-[42px] place-items-center rounded-[14px] border border-white/85 bg-white/60 text-[1.2rem] text-[#6580ff] shadow-[0_10px_24px_rgba(112,137,190,0.16),inset_0_1px_0_rgba(255,255,255,0.96)]">
                  <step.Icon />
                </span>
                <span className="mt-[18px] block text-[0.76rem] font-extrabold text-[#7d879b]/40">
                  {step.symbol}
                </span>
                <h3 className="mb-3 mt-[18px] text-base leading-normal text-[#151c2c]">{step.title}</h3>
                <p className="m-0 text-[0.94rem] leading-[1.7] text-[#4e5a70]">{step.description}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-7 grid grid-cols-3 rounded-[28px] border border-white/70 bg-white/40 px-5 py-[26px] shadow-[inset_0_1px_0_rgba(255,255,255,0.86)] max-[980px]:grid-cols-1" aria-label="Показатели компании">
          {processMetrics.map(({ Icon, value, label }) => (
            <div
              className="grid grid-cols-[54px_minmax(0,1fr)] items-center gap-x-[18px] gap-y-1 border-r border-[#7d93ff]/15 px-[22px] last:border-r-0 max-[980px]:border-r-0 max-[980px]:border-b max-[980px]:border-[#7d93ff]/15 max-[980px]:px-0 max-[980px]:py-[18px] max-[980px]:last:border-b-0"
              key={value}
            >
              <span className="row-span-2 grid h-[54px] w-[54px] place-items-center rounded-[18px] bg-white/50 text-[#6580ff] shadow-[inset_0_1px_0_rgba(255,255,255,0.95)]">
                <Icon />
              </span>
              <strong className="text-[clamp(1.4rem,2.2vw,2rem)] font-medium text-[#151c2c]">{value}</strong>
              <p className="m-0 text-[0.92rem] leading-normal text-[#4e5a70]">{label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
