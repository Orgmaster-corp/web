import { useEffect, useMemo, useState, type ChangeEvent, type Dispatch, type FormEvent, type SetStateAction } from 'react';
import { Button } from '../../shared/Button/Button';
import { Container } from '../../shared/Container/Container';
import { contacts } from '../../data/company';

type RepairForm = {
  name: string;
  phone: string;
  email: string;
  equipment: string;
  issue: string;
  consent: boolean;
};

type RepairFormErrors = Partial<Record<keyof RepairForm, string>>;
type RepairFormField = keyof RepairForm;

type CTAProps = {
  isModalOpen: boolean;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
};

const initialForm: RepairForm = {
  name: '',
  phone: '',
  email: '',
  equipment: '',
  issue: '',
  consent: false,
};

const RU_PHONE_FORMATTED_MAX_LENGTH = 18;
const leadPhonePattern = /^(?:\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}|\+7\d{10}|8\d{10})$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const inputClassName =
  'min-h-12 rounded-[18px] border border-white/80 bg-white/70 px-4 text-base font-medium text-[#151c2c] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] outline-none transition focus:border-[#7d93ff]/70';
const textareaClassName =
  'min-h-32 resize-y rounded-[18px] border border-white/80 bg-white/70 px-4 py-3 text-base font-medium leading-relaxed text-[#151c2c] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] outline-none transition focus:border-[#7d93ff]/70';
const errorControlClassName = 'border-[#fb5154] text-[#fb5154] focus:border-[#fb5154] focus:shadow-[0_0_0_2px_rgba(251,81,84,0.22)]';

function formatRuPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 0) return '';

  let normalizedDigits = digits;
  if (normalizedDigits.startsWith('8')) {
    normalizedDigits = `7${normalizedDigits.slice(1)}`;
  } else if (!normalizedDigits.startsWith('7')) {
    normalizedDigits = `7${normalizedDigits}`;
  }
  normalizedDigits = normalizedDigits.slice(0, 11);

  const rest = normalizedDigits.slice(1);
  if (rest.length === 0) return '+7';

  let formatted = `+7 (${rest.slice(0, 3)}`;
  if (rest.length <= 3) {
    return formatted;
  }

  formatted += `) ${rest.slice(3, 6)}`;
  if (rest.length <= 6) return formatted;

  formatted += `-${rest.slice(6, 8)}`;
  if (rest.length <= 8) return formatted;

  formatted += `-${rest.slice(8, 10)}`;
  return formatted;
}

function moveCaretToEnd(el: HTMLInputElement, length: number): void {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      try {
        if (document.activeElement === el) {
          el.setSelectionRange(length, length);
        }
      } catch {
        /* readonly/disconnected */
      }
    });
  });
}

function validateLeadPhone(value: string): string | null {
  const phone = value.trim();
  if (!phone) return 'Укажите телефон';
  if (!leadPhonePattern.test(phone)) {
    return 'Введите полный номер в формате +7 (999) 999-99-99';
  }
  return null;
}

function computeRepairFormErrors(form: RepairForm): RepairFormErrors {
  const nextErrors: RepairFormErrors = {};

  if (form.name.trim().length < 2) {
    nextErrors.name = 'Укажите имя, чтобы инженер знал, к кому обратиться.';
  }

  const phoneError = validateLeadPhone(form.phone);
  if (phoneError) {
    nextErrors.phone = phoneError;
  }

  if (form.email.trim() && !emailPattern.test(form.email.trim())) {
    nextErrors.email = 'Проверьте формат email.';
  }

  if (form.equipment.trim().length < 3) {
    nextErrors.equipment = 'Напишите, что нужно ремонтировать.';
  }

  if (form.issue.trim().length < 12) {
    nextErrors.issue = 'Опишите неисправность подробнее.';
  }

  if (!form.consent) {
    nextErrors.consent = 'Нужно согласие на обработку заявки.';
  }

  return nextErrors;
}

export function CTA({ isModalOpen, setIsModalOpen }: CTAProps) {
  const [form, setForm] = useState<RepairForm>(initialForm);
  const [touched, setTouched] = useState<Partial<Record<RepairFormField, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const errors = useMemo(() => computeRepairFormErrors(form), [form]);
  const canSubmit = Object.keys(errors).length === 0;

  useEffect(() => {
    if (!isModalOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModalOpen]);

  const updateField = (field: RepairFormField, value: string | boolean) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
    setSubmitMessage('');
  };

  const blur = (field: RepairFormField) => {
    setTouched((currentTouched) => ({ ...currentTouched, [field]: true }));
  };

  const showError = (field: RepairFormField) => Boolean((touched[field] || submitAttempted) && errors[field]);
  const controlClass = (field: RepairFormField, baseClassName = inputClassName) =>
    `${baseClassName} ${showError(field) ? errorControlClassName : ''}`.trim();
  const fieldError = (field: RepairFormField) => {
    const message = showError(field) ? errors[field] : '';

    return (
      <p
        className="m-0 min-h-[18px] text-xs font-medium leading-[1.2] text-[#fb5154]"
        role={message ? 'alert' : undefined}
        aria-hidden={message ? undefined : true}
      >
        {message}
      </p>
    );
  };

  const handlePhoneChange = (event: ChangeEvent<HTMLInputElement>) => {
    const formatted = formatRuPhoneInput(event.target.value);
    updateField('phone', formatted);
    moveCaretToEnd(event.target, formatted.length);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    if (!canSubmit) {
      return;
    }

    const subject = `Заявка на ремонт от ${form.name.trim()}`;
    const body = [
      `Имя: ${form.name.trim()}`,
      `Телефон: ${form.phone.trim()}`,
      `Email: ${form.email.trim() || 'не указан'}`,
      `Оборудование: ${form.equipment.trim()}`,
      '',
      'Описание неисправности:',
      form.issue.trim(),
    ].join('\n');

    window.location.href = `${contacts.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitMessage('Заявка подготовлена в почтовом клиенте. Проверьте письмо и отправьте его.');
  };

  return (
    <section className="scroll-mt-36 pb-[clamp(70px,10vw,120px)]" id="complex-repair" aria-labelledby="cta-title">
      <Container className="relative overflow-hidden rounded-[34px] border border-white/80 bg-[radial-gradient(circle_at_84%_18%,rgba(125,147,255,0.16),transparent_30%),rgba(255,255,255,0.44)] p-[clamp(42px,7vw,74px)] shadow-[0_28px_90px_rgba(96,118,160,0.18),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-[30px] max-[640px]:rounded-[26px]">
        <p className="mb-5 flex items-center gap-2.5 text-[0.76rem] font-extrabold uppercase tracking-[0.08em] text-[#4e5a70] before:h-2.5 before:w-2.5 before:rounded-full before:bg-[#7d93ff] before:shadow-[0_0_16px_rgba(125,147,255,0.65)] before:content-['']">
          сложные случаи
        </p>
        <h2 id="cta-title" className="m-0 max-w-[760px] text-[clamp(2.2rem,4.8vw,5rem)] font-medium leading-[1.05] text-[#151c2c]">
          Есть плата, которую никто не берёт?
        </h2>
        <p className="mb-8 mt-7 max-w-[530px] text-[clamp(1rem,1.5vw,1.15rem)] leading-relaxed text-[#4e5a70]">
          Расскажите о проблеме — посмотрим, что можно сделать.
        </p>
        <Button href="#repair-request" onClick={(event) => {
          event.preventDefault();
          setIsModalOpen(true);
        }}>
          обсудить ремонт
        </Button>
      </Container>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#151c2c]/35 px-4 py-8 backdrop-blur-[14px] max-[760px]:items-start"
          role="presentation"
          onMouseDown={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[720px] rounded-[30px] border border-white/80 bg-[#f7faff]/95 p-[clamp(24px,4vw,42px)] shadow-[0_34px_110px_rgba(42,58,96,0.34),inset_0_1px_0_rgba(255,255,255,0.96)] backdrop-blur-[28px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="repair-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-5">
              <h3 id="repair-modal-title" className="m-0 text-[clamp(1.75rem,3vw,2.6rem)] font-medium leading-tight text-[#151c2c]">
                Обсудить ремонт
              </h3>
              <button
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/80 bg-white/75 text-[#4e5a70] shadow-[0_10px_28px_rgba(112,137,190,0.16),inset_0_1px_0_rgba(255,255,255,0.96)] transition hover:text-[#151c2c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7d93ff]"
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Закрыть форму заявки"
              >
                <span className="-translate-y-px text-[1.65rem] leading-none" aria-hidden="true">
                  ×
                </span>
              </button>
            </div>

            <form className="mt-8 grid gap-5" id="repair-request" onSubmit={handleSubmit} noValidate>
              <div className="grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">
                <label className="grid gap-2 text-sm font-bold text-[#4e5a70]">
                  Имя
                  <input
                    className={controlClass('name')}
                    type="text"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                    onBlur={() => blur('name')}
                    aria-invalid={showError('name')}
                    autoComplete="name"
                  />
                  {fieldError('name')}
                </label>

                <label className="grid gap-2 text-sm font-bold text-[#4e5a70]">
                  Телефон
                  <input
                    className={controlClass('phone')}
                    type="tel"
                    value={form.phone}
                    onChange={handlePhoneChange}
                    onBlur={() => blur('phone')}
                    aria-invalid={showError('phone')}
                    autoComplete="tel"
                    inputMode="tel"
                    maxLength={RU_PHONE_FORMATTED_MAX_LENGTH}
                    placeholder="+7 (999) 999-99-99"
                  />
                  {fieldError('phone')}
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4 max-[640px]:grid-cols-1">
                <label className="grid gap-2 text-sm font-bold text-[#4e5a70]">
                  Email
                  <input
                    className={controlClass('email')}
                    type="email"
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                    onBlur={() => blur('email')}
                    aria-invalid={showError('email')}
                    autoComplete="email"
                  />
                  {fieldError('email')}
                </label>

                <label className="grid gap-2 text-sm font-bold text-[#4e5a70]">
                  Что ремонтируем
                  <input
                    className={controlClass('equipment')}
                    type="text"
                    value={form.equipment}
                    onChange={(event) => updateField('equipment', event.target.value)}
                    onBlur={() => blur('equipment')}
                    aria-invalid={showError('equipment')}
                    placeholder="Плата, блок, модель"
                  />
                  {fieldError('equipment')}
                </label>
              </div>

              <label className="grid gap-2 text-sm font-bold text-[#4e5a70]">
                Описание неисправности
                <textarea
                  className={controlClass('issue', textareaClassName)}
                  value={form.issue}
                  onChange={(event) => updateField('issue', event.target.value)}
                  onBlur={() => blur('issue')}
                  aria-invalid={showError('issue')}
                  placeholder="Что произошло, как проявляется неисправность, были ли попытки ремонта"
                />
                {fieldError('issue')}
              </label>

              <label className="flex items-start gap-3 text-sm font-medium leading-relaxed text-[#4e5a70]">
                <input
                  className="mt-1 h-5 w-5 shrink-0 accent-[#6580ff]"
                  type="checkbox"
                  checked={form.consent}
                  onChange={(event) => updateField('consent', event.target.checked)}
                  onBlur={() => blur('consent')}
                  aria-invalid={showError('consent')}
                />
                <div>
                  Согласен на обработку данных для ответа по заявке.
                  {fieldError('consent')}
                </div>
              </label>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  className="relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-full border border-white/90 bg-white/65 px-[22px] text-[0.78rem] font-bold leading-none tracking-[0.08em] text-[#151c2c] shadow-[0_18px_48px_rgba(112,137,190,0.22),inset_0_1px_0_rgba(255,255,255,0.96)] backdrop-blur-[22px] transition duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6580ff]"
                  type="submit"
                >
                  Отправить заявку
                </button>
                {submitMessage && <p className="m-0 text-sm font-bold text-[#4e5a70]">{submitMessage}</p>}
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
