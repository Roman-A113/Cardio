import {ROUTES} from "@/shared/routes";

export interface MenuLink {
  title: string;
  path?: string;
}

export interface MenuItem {
  title: string;
  links: MenuLink[];
}

const aboutInstitute: MenuItem = {
  title: "Об институте",
  links: [
    { title: "История", path: ROUTES.history },
    { title: "Миссия", path: ROUTES.mission },
    { title: "Официальные документы" },
    { title: "Структура" },
    { title: "Специалисты", path: ROUTES.specialists },
    { title: "Контролирующие органы", path: ROUTES.controllingAuthorities },
    { title: "Противодействие коррупции", path: ROUTES.antiCorruption },
    { title: "Профилактика терроризма" },
    { title: "Вакансии", path: ROUTES.vacancies },
  ],
};

const forPatients: MenuItem = {
  title: "Пациентам",
  links: [
    { title: "Правила записи на прием", path: ROUTES.appointmentRules },
    { title: "Расписание специалистов" },
    { title: "Госпитализация от А до Я", path: ROUTES.hospitalization },
    { title: "Памятки пациентам" },
    { title: "Услуги", path: ROUTES.services },
    { title: "Виды медицинской помощи", path: ROUTES.medicalCareTypes },
    { title: "Правила и график посещения", path: ROUTES.visitingRules },
    { title: "Лекарственное обеспечение" },
    {
      title: "Информация о страховых организациях",
      path: ROUTES.insuranceOrganizations,
    },
    { title: "Политика конфиденциальности" },
    { title: "Медицинский туризм", path: ROUTES.medicalTourism },
    { title: "Специалисты", path: ROUTES.specialists },
  ],
};

const paidServices: MenuItem = {
  title: "Платные услуги",
  links: [
    { title: "Правила записи на платный прием" },
    { title: "Запись на прием", path: ROUTES.appointment },
    { title: "Специалисты", path: ROUTES.specialists },
    { title: "Виды услуг" },
    { title: "Прейскурант", path: ROUTES.priceList },
    { title: "Документы" },
    { title: "ДМС", path: ROUTES.dms },
  ],
};

const pressCenter: MenuItem = {
  title: "Пресс-центр",
  links: [
    { title: "Новости" },
    { title: "Мероприятия" },
    { title: "СМИ о нас" },
    { title: "Отзывы" },
    { title: "Полезные ссылки" },
  ],
};

const clinic: MenuItem = {
  title: "Клиника",
  links: [
    { title: "ИБ 1" },
    { title: "ИБ 2" },
    { title: "ИБ 3" },
    { title: "Поликлиника" },
    { title: "ОИК" },
    { title: "Кардиохирургия" },
    { title: "Центр женской кардиологии" },
    { title: "Центр мужской кардиологии" },
    { title: "Центр липидологии" },
    { title: "Фарм исследования" },
  ],
};

const contacts: MenuItem = {
  title: "Контакты",
  links: [{ title: "Контактная информация", path: ROUTES.contacts }],
};

const anniversary: MenuItem = {
  title: "Юбилей",
  links: [{ title: "Лонгрид про юбилей. Страница, отличающаяся от сайта" }],
};

export const menuData = [
  aboutInstitute,
  forPatients,
  paidServices,
  pressCenter,
  clinic,
  contacts,
  anniversary,
] satisfies MenuItem[];
