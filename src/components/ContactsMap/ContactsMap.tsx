import { useEffect, useRef } from 'react';
import { contacts } from '../../data/company';
import { Container } from '../../shared/Container/Container';

const routeHref =
  'https://yandex.ru/maps/?ll=30.360200%2C59.954900&mode=routes&rtext=~59.957030%2C30.364000&rtt=auto&z=15';

const officeCoords = [59.95703, 30.364] as const;
const mapCenter = [59.9549, 30.3602] as const;
const yandexMapsApiSrc = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU';

declare global {
  interface Window {
    ymaps?: any;
    orgmasterYmapsPromise?: Promise<any>;
  }
}

function loadYandexMaps() {
  if (window.ymaps) {
    return Promise.resolve(window.ymaps);
  }

  if (window.orgmasterYmapsPromise) {
    return window.orgmasterYmapsPromise;
  }

  window.orgmasterYmapsPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = yandexMapsApiSrc;
    script.async = true;
    script.onload = () => window.ymaps.ready(() => resolve(window.ymaps));
    script.onerror = reject;
    document.head.appendChild(script);
  });

  return window.orgmasterYmapsPromise;
}

export function ContactsMap() {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: any;
    let isCancelled = false;

    loadYandexMaps().then((ymaps) => {
      if (isCancelled || !mapRef.current) {
        return;
      }

      map = new ymaps.Map(
        mapRef.current,
        {
          center: mapCenter,
          controls: ['zoomControl', 'routeButtonControl'],
          zoom: 15,
        },
        {
          suppressMapOpenBlock: true,
        },
      );

      map.behaviors.disable('scrollZoom');
      map.geoObjects.add(
        new ymaps.Placemark(
          officeCoords,
          {
            balloonContent: contacts.address,
            hintContent: 'ОргМастер',
          },
          {
            preset: 'islands#blueDotIcon',
          },
        ),
      );

      window.setTimeout(() => map.container.fitToViewport(), 0);
    });

    return () => {
      isCancelled = true;
      map?.destroy();
    };
  }, []);

  return (
    <section className="pb-[clamp(70px,9vw,112px)]" id="contact" aria-labelledby="contacts-map-title">
      <Container className="grid grid-cols-[minmax(0,1.05fr)_minmax(340px,0.95fr)] gap-[clamp(28px,5vw,58px)] rounded-[34px] border border-white/80 bg-[radial-gradient(circle_at_84%_18%,rgba(125,147,255,0.16),transparent_30%),rgba(255,255,255,0.44)] p-[clamp(30px,5vw,58px)] shadow-[0_28px_90px_rgba(96,118,160,0.18),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-[30px] max-[900px]:grid-cols-1 max-[640px]:rounded-[26px] max-[520px]:p-[22px]">
        <div className="relative min-h-[500px] overflow-hidden rounded-[28px] border border-white/80 bg-[#dfe8f7] shadow-[0_20px_64px_rgba(96,118,160,0.16),inset_0_1px_0_rgba(255,255,255,0.92)] max-[900px]:min-h-[420px] max-[520px]:min-h-[320px]">
          <div ref={mapRef} className="h-full min-h-[500px] w-full grayscale max-[900px]:min-h-[420px] max-[520px]:min-h-[320px]" aria-label="Карта проезда в ОргМастер" />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(21,28,44,0.18),transparent_32%,transparent_72%,rgba(21,28,44,0.08)),linear-gradient(180deg,rgba(21,28,44,0.08),transparent_28%,rgba(21,28,44,0.1))]" />
        </div>

        <div className="relative flex flex-col justify-center py-[clamp(10px,2vw,22px)] text-[#151c2c]">
          <p className="mb-5 flex items-center gap-2.5 text-[0.76rem] font-extrabold uppercase tracking-[0.08em] text-[#4e5a70] before:h-2.5 before:w-2.5 before:rounded-full before:bg-[#7d93ff] before:shadow-[0_0_16px_rgba(125,147,255,0.65)] before:content-['']">
            контакты
          </p>
          <h2 id="contacts-map-title" className="m-0 text-[clamp(2.2rem,4vw,4rem)] font-medium leading-tight">
            Как нас найти
          </h2>
          <p className="mt-6 max-w-[560px] text-[clamp(1rem,1.55vw,1.2rem)] leading-relaxed text-[#4e5a70]">
            Привозите плату в офис или отправляйте удобной службой доставки. Перед визитом лучше
            написать или позвонить инженеру, чтобы согласовать диагностику.
          </p>

          <address className="mt-10 grid gap-5 not-italic text-[1rem] leading-relaxed text-[#4e5a70]">
            <p className="m-0">
              <span className="font-bold text-[#6580ff]">Адрес:</span> {contacts.address}
            </p>
            <p className="m-0">
              <span className="font-bold text-[#6580ff]">Метро:</span> Площадь Ленина
            </p>
            <p className="m-0">
              <span className="font-bold text-[#6580ff]">Телефон:</span>{' '}
              <a className="text-[#151c2c] underline decoration-[#7d93ff]/35 underline-offset-4 transition hover:text-[#6580ff]" href={contacts.phoneHref}>
                {contacts.phone}
              </a>
            </p>
            <p className="m-0">
              <span className="font-bold text-[#6580ff]">E-mail:</span>{' '}
              <a className="text-[#151c2c] underline decoration-[#7d93ff]/35 underline-offset-4 transition hover:text-[#6580ff]" href={contacts.emailHref}>
                {contacts.email}
              </a>
            </p>
            <p className="m-0">
              <span className="font-bold text-[#6580ff]">График:</span> {contacts.schedule}
            </p>
          </address>

          <a
            className="mt-9 inline-flex min-h-[54px] w-fit items-center rounded-full border border-white/80 bg-white/50 px-6 text-[0.95rem] font-bold text-[#151c2c] no-underline shadow-[inset_0_1px_0_rgba(255,255,255,0.96)] transition hover:-translate-y-0.5 hover:bg-white/72 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff]"
            href={routeHref}
            target="_blank"
            rel="noreferrer"
          >
            построить маршрут
          </a>
        </div>
      </Container>
    </section>
  );
}
