import { ActivityIcon, CheckIcon, UploadIcon, WrenchIcon } from '../../public/assets/icons';

export const processSteps = [
  {
    symbol: '01',
    Icon: UploadIcon,
    title: 'Вы отправляете плату',
    description: 'Удобной службой доставки или привозите к нам в офис.',
  },
  {
    symbol: '02',
    Icon: ActivityIcon,
    title: 'Проводим диагностику',
    description: 'Находим неисправность, согласовываем стоимость и сроки.',
  },
  {
    symbol: '03',
    Icon: WrenchIcon,
    title: 'Выполняем ремонт',
    description: 'Используем профессиональное оборудование и качественные компоненты.',
  },
  {
    symbol: '04',
    Icon: CheckIcon,
    title: 'Тестируем и возвращаем',
    description: 'Проверяем плату и возвращаем с гарантией на все работы.',
  },
];
