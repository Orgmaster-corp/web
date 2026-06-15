import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { companyFacts, contacts, engineers } from '../../data/company';
import { Container } from '../../shared/Container/Container';

export function Company() {
  const [selectedEngineerIndex, setSelectedEngineerIndex] = useState<number | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const selectedEngineer = selectedEngineerIndex === null ? null : engineers[selectedEngineerIndex];

  const showPreviousEngineer = () => {
    setSelectedEngineerIndex((currentIndex) =>
      currentIndex === null ? currentIndex : (currentIndex - 1 + engineers.length) % engineers.length,
    );
  };

  const showNextEngineer = () => {
    setSelectedEngineerIndex((currentIndex) => (currentIndex === null ? currentIndex : (currentIndex + 1) % engineers.length));
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    swipeStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!swipeStartRef.current) {
      return;
    }

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - swipeStartRef.current.x;
    const deltaY = touch.clientY - swipeStartRef.current.y;

    swipeStartRef.current = null;

    if (Math.abs(deltaX) < 56 || Math.abs(deltaX) < Math.abs(deltaY) * 1.4) {
      return;
    }

    if (deltaX < 0) {
      showNextEngineer();
    } else {
      showPreviousEngineer();
    }
  };

  useEffect(() => {
    if (selectedEngineerIndex === null) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedEngineerIndex(null);
      }

      if (event.key === 'ArrowLeft') {
        setSelectedEngineerIndex((currentIndex) =>
          currentIndex === null ? currentIndex : (currentIndex - 1 + engineers.length) % engineers.length,
        );
      }

      if (event.key === 'ArrowRight') {
        setSelectedEngineerIndex((currentIndex) =>
          currentIndex === null ? currentIndex : (currentIndex + 1) % engineers.length,
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedEngineerIndex]);

  return (
    <section
      className="relative overflow-hidden py-12 pb-[clamp(72px,10vw,126px)] before:pointer-events-none before:absolute before:left-[-18%] before:top-0 before:h-[52vw] before:w-[52vw] before:bg-[radial-gradient(circle,rgba(125,147,255,0.12),transparent_62%)] before:blur-[18px] before:content-['']"
      id="engineers"
      aria-labelledby="company-title"
    >
      <Container className="relative grid grid-cols-[minmax(0,1.05fr)_minmax(280px,0.95fr)] items-start gap-[clamp(34px,6vw,72px)] rounded-[34px] border border-white/80 bg-white/40 p-[clamp(34px,5vw,58px)] shadow-[0_28px_90px_rgba(96,118,160,0.18),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-[30px] max-[860px]:grid-cols-1 max-[520px]:px-[22px] max-[520px]:py-7">
        <div className="max-w-[690px]">
          <p className="mb-5 flex items-center gap-2.5 text-[0.76rem] font-extrabold uppercase tracking-[0.08em] text-[#4e5a70] before:h-2.5 before:w-2.5 before:rounded-full before:bg-[#7d93ff] before:shadow-[0_0_16px_rgba(125,147,255,0.65)] before:content-['']">
            ОргМастер
          </p>
          <h2 id="company-title" className="m-0 text-[clamp(2rem,4vw,4.2rem)] font-medium leading-[1.08] text-[#151c2c]">
            лаборатория, где ремонт ведёт инженер, а не поток
          </h2>
          <p className="mt-[30px] max-w-[610px] text-[clamp(1rem,1.35vw,1.1rem)] leading-[1.75] text-[#4e5a70]">
            Компания работает с электронными платами с 2007 года. В сложных случаях мы
            сохраняем индивидуальный формат: можно обсудить неисправность напрямую с инженером,
            уточнить условия и передать плату на диагностику удалённо.
          </p>
        </div>

        <dl className="mt-2 grid">
          {companyFacts.map((fact) => (
            <div
              className="flex items-center gap-[clamp(18px,3vw,34px)] border-t border-[#7d93ff]/15 py-6 last:border-b max-[620px]:flex-col max-[620px]:items-start max-[620px]:gap-2"
              key={fact.label}
            >
              <dt className="min-w-[clamp(150px,14vw,210px)] shrink-0 text-[clamp(2.8rem,7vw,6rem)] font-medium leading-none text-[#151c2c] max-[620px]:min-w-0 max-[620px]:text-[clamp(2.6rem,18vw,5rem)]">
                {fact.value}
              </dt>
              <dd className="m-0 min-w-0 flex-1 text-[clamp(1.25rem,2.2vw,2rem)] leading-tight text-[#4e5a70]">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>

        <div className="col-start-1 max-w-[720px] max-[860px]:col-auto" aria-label="Главные инженеры">
          <p className="mb-5 flex items-center gap-2.5 text-[0.76rem] font-extrabold uppercase tracking-[0.08em] text-[#4e5a70] before:h-2.5 before:w-2.5 before:rounded-full before:bg-[#7d93ff] before:shadow-[0_0_16px_rgba(125,147,255,0.65)] before:content-['']">
            главные инженеры
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
            {engineers.map((engineer, index) => (
              <li key={engineer.name}>
                <button
                  className="rounded-full border border-white/80 bg-white/50 px-4 py-3 text-left text-[#4e5a70] shadow-[inset_0_1px_0_rgba(255,255,255,0.96)] transition hover:-translate-y-0.5 hover:border-[#7d93ff]/45 hover:bg-white/70 hover:text-[#151c2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff]"
                  type="button"
                  onClick={() => setSelectedEngineerIndex(index)}
                  aria-haspopup="dialog"
                >
                  {engineer.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid self-end leading-normal text-[#4e5a70]">
          <span>{contacts.address}</span>
          <span className="mt-3">{contacts.schedule}</span>
        </div>
      </Container>

      {selectedEngineer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#151c2c]/35 px-4 py-8 backdrop-blur-[14px] max-[760px]:items-start"
          role="presentation"
          onMouseDown={() => setSelectedEngineerIndex(null)}
        >
          <div
            className="relative flex w-full max-w-[1040px] items-center justify-center"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="absolute left-0 top-1/2 z-10 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white/72 text-[2.6rem] leading-none text-[#4e5a70] shadow-[0_18px_44px_rgba(42,58,96,0.22),inset_0_1px_0_rgba(255,255,255,0.96)] transition hover:-translate-x-1 hover:text-[#151c2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff] max-[1080px]:left-3 max-[760px]:hidden"
              type="button"
              onClick={showPreviousEngineer}
              aria-label="Предыдущий инженер"
            >
              <span className="-translate-x-px -translate-y-[3px]" aria-hidden="true">
                ‹
              </span>
            </button>
            <button
              className="absolute right-0 top-1/2 z-10 grid h-14 w-14 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white/72 text-[2.6rem] leading-none text-[#4e5a70] shadow-[0_18px_44px_rgba(42,58,96,0.22),inset_0_1px_0_rgba(255,255,255,0.96)] transition hover:translate-x-1 hover:text-[#151c2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff] max-[1080px]:right-3 max-[760px]:hidden"
              type="button"
              onClick={showNextEngineer}
              aria-label="Следующий инженер"
            >
              <span className="translate-x-px -translate-y-[3px]" aria-hidden="true">
                ›
              </span>
            </button>
            <div
              className="relative grid w-full max-w-[860px] touch-pan-y grid-cols-[minmax(240px,0.82fr)_minmax(0,1fr)] overflow-hidden rounded-[30px] border border-white/80 bg-[#f7faff]/90 shadow-[0_34px_110px_rgba(42,58,96,0.34),inset_0_1px_0_rgba(255,255,255,0.96)] backdrop-blur-[28px] max-[760px]:max-w-[520px] max-[760px]:grid-cols-1"
              role="dialog"
              aria-modal="true"
              aria-labelledby="engineer-modal-title"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <button
                className="absolute right-[clamp(26px,5vw,58px)] top-[clamp(26px,4vw,42px)] z-10 grid h-11 w-11 place-items-center rounded-full border border-white/80 bg-white/75 text-2xl leading-none text-[#4e5a70] shadow-[0_10px_28px_rgba(112,137,190,0.16),inset_0_1px_0_rgba(255,255,255,0.96)] transition hover:text-[#151c2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff] max-[760px]:right-4 max-[760px]:top-4"
                type="button"
                onClick={() => setSelectedEngineerIndex(null)}
                aria-label="Закрыть карточку инженера"
              >
                <span className="-translate-y-px" aria-hidden="true">
                  ×
                </span>
              </button>
              <div className="relative min-h-[420px] bg-[#dfe8f7] max-[760px]:min-h-0">
                <img
                  className="h-full w-full object-cover max-[760px]:aspect-[4/3] max-[760px]:h-auto"
                  src={selectedEngineer.photo}
                  alt={`Фото: ${selectedEngineer.name}`}
                />
                <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(21,28,44,0.72))] p-6 text-white">
                  <p className="m-0 text-sm font-bold uppercase tracking-[0.08em] text-white/76">Главный инженер</p>
                  <p className="m-0 mt-2 text-2xl font-medium">{selectedEngineer.name}</p>
                </div>
              </div>
              <div className="p-[clamp(26px,4vw,42px)] pr-[clamp(76px,8vw,112px)] max-[760px]:pr-[clamp(26px,4vw,42px)] max-[760px]:pt-7">
                <p className="mb-4 mt-0 inline-flex rounded-full border border-[#7d93ff]/20 bg-white/58 px-3 py-2 text-sm font-bold text-[#4e5a70]">
                  {selectedEngineer.experience}
                </p>
                <h3 id="engineer-modal-title" className="m-0 text-[clamp(1.65rem,3vw,2.45rem)] font-medium leading-tight text-[#151c2c]">
                  {selectedEngineer.role}
                </h3>
                <p className="mt-5 text-[1.02rem] leading-[1.75] text-[#4e5a70]">{selectedEngineer.description}</p>
                <div className="mt-6 text-left">
                  <p className="m-0 text-sm font-bold uppercase tracking-[0.08em] text-[#7d879b]">Специализация</p>
                  <p className="mb-0 mt-3 max-w-[430px] text-[#151c2c]">{selectedEngineer.focus}</p>
                </div>
                <ul className="mt-6 grid list-none gap-3 p-0">
                  {selectedEngineer.details.map((detail) => (
                    <li
                      className="flex items-start gap-3 text-[#4e5a70] before:mt-2 before:h-2 before:w-2 before:shrink-0 before:rounded-full before:bg-[#7d93ff] before:content-['']"
                      key={detail}
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
