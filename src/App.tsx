import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, FormEvent, ReactNode, RefObject } from 'react'

/* ------------------------------------------------------------------ *
 *  КОНТАКТЫ — ЗАМЕНИТЕ НА РЕАЛЬНЫЕ ПЕРЕД ЗАПУСКОМ РЕКЛАМЫ
 * ------------------------------------------------------------------ */
const CONTACT = {
  phone: '+7 (495) 000-00-00',
  phoneHref: 'tel:+74950000000',
  email: 'hello@terrazzo-sfera.ru',
  telegram: 'https://t.me/terrazzo_sfera',
  whatsapp: 'https://wa.me/74950000000',
  address: 'Москва, Дербеневская наб., 7 — шоурум и лаборатория рецептур',
  hours: 'Пн–Сб 09:00–20:00',
}

/* ------------------------------------------------------------------ *
 *  МЕДИА (Higgsfield · Nano Banana Pro + Kling 3.0)
 * ------------------------------------------------------------------ */
const CDN = 'https://d8j0ntlcm91z4.cloudfront.net/user_3F3HzsiEjVlPFbxoASwklkZ4WXK/'

const img = (file: string, w = 1280) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(CDN + file)}&w=${w}&q=85`

const vid = (file: string) => CDN + file

/* Текстуры коллекций */
const TX_POLAR = img('hf_20260805_123611_27838c9a-653b-4ae7-89eb-d2b8d17defd7.png', 828)
const TX_CARRARA = img('hf_20260805_123611_79170648-c778-48fe-bcc2-671fbffb4cf7.png', 828)
const TX_OBSIDIAN = img('hf_20260805_123611_faab4e1e-c841-4520-8930-03b587c284dd.png', 828)
const TX_TERRA = img('hf_20260805_123611_0de53c57-315d-46e3-9cc2-1e748ae8ac85.png', 828)
const TX_MINT = img('hf_20260805_123611_74b822bf-4d0a-440c-b9e9-c8012e9ef5d1.png', 828)
const TX_DUNE = img('hf_20260805_123611_b011440a-0bce-400a-abd3-506e8c292687.png', 828)
const TX_COBALT = img('hf_20260805_123611_7a4d5602-71aa-4016-8e9b-39e0887afcf2.png', 828)
const TX_MALACHITE = img('hf_20260805_123611_24a75e47-0cb2-4b38-9002-97318d038017.png', 828)
const TX_QUARTZ = img('hf_20260805_123611_37587ffa-be74-43b6-a245-7dac62cf9f7b.png', 828)
const TX_GRAPHITE = img('hf_20260805_123611_e1a70043-c533-420e-bcff-954a1cfd0e77.png', 828)
const TX_AURORA = img('hf_20260805_123611_3634ed3d-b334-4470-8da1-ae9a6f7d85a7.png', 828)
const TX_MERIDIAN = img('hf_20260805_123613_29586afa-7d50-4d32-8327-376a380df11e.png', 828)

/* Сцены */
const HERO_IMAGE = img('hf_20260805_123701_b74c549f-b397-4881-b1db-511f98efd801.png', 1920)
const DARK_FLOOR = img('hf_20260805_123701_cfad897e-f5da-4809-8aa4-31c978d53518.png', 1920)
const SC_KITCHEN = img('hf_20260805_123701_2cca7c3f-fba1-4dc4-87bd-1f3c3d113020.png', 1280)
const SC_BATH = img('hf_20260805_123701_20199d38-44a6-4ca2-9660-48ebeb0d47cc.png', 1280)
const SC_BOUTIQUE = img('hf_20260805_123701_300ca164-5a7e-4486-977d-dbf4777479c3.png', 1280)
const SC_RESTAURANT = img('hf_20260805_123701_6f2e3a0c-0ef2-4605-8f8d-b2c95e86e16d.png', 1280)
const SC_LOBBY = img('hf_20260805_123701_3baec87e-f2f4-4605-95f9-ec7e86eaf4eb.png', 1280)
const SC_POLISH = img('hf_20260805_123701_6ff52620-18a6-4665-9051-5dc10475bdc6.png', 1280)
const SC_TROWEL = img('hf_20260805_123701_3797871f-2f12-403a-a501-f396ea275e65.png', 1280)
const SC_SAMPLES = img('hf_20260805_123701_a715d4e0-8895-46c9-9489-7fc11c92e884.png', 1280)
const SC_STAIRS = img('hf_20260805_123701_3e755b9a-9b41-401d-9be9-078b48977701.png', 1080)
const SC_DETAIL = img('hf_20260805_123701_b2c0ff1e-e79b-480d-90a1-24a9a87c6287.png', 1080)

/* Видео (Kling 3.0) */
const VIDEO_HERO = vid('hf_20260805_124142_8c64d569-df9d-43e7-adde-fcb0acd458be.mp4')
const VIDEO_POLISH = vid('hf_20260805_123951_afa305f3-4790-40df-abeb-02a7525f6d9f.mp4')
const VIDEO_DARK = vid('hf_20260805_124142_72902a0d-da86-4e5d-ae20-41e47fb3c0c1.mp4')

/* ------------------------------------------------------------------ *
 *  ДАННЫЕ
 * ------------------------------------------------------------------ */
const featureBars = ['Бесшовный монолит', 'Гарантия 10 лет', 'Визуализация за 24 часа']

type CollectionKey = 'classic' | 'pro' | 'design' | 'industry'

const collections: {
  key: CollectionKey
  name: string
  tag: string
  from: number
  thickness: string
}[] = [
  { key: 'classic', name: 'SFERA CLASSIC', tag: 'цементно-полимерное', from: 6900, thickness: '20–30 мм' },
  { key: 'pro', name: 'SFERA PRO', tag: 'эпоксидное', from: 11900, thickness: '8–12 мм' },
  { key: 'design', name: 'SFERA DESIGN', tag: 'авторское', from: 17900, thickness: '10–15 мм' },
  { key: 'industry', name: 'SFERA INDUSTRY', tag: 'промышленное', from: 4500, thickness: '15–40 мм' },
]

type Model = {
  id: string
  name: string
  latin: string
  collection: CollectionKey
  price: number
  tex: string
  chips: string
  use: string
}

const models: Model[] = [
  { id: 'polar', name: 'Полярный', latin: 'Polar', collection: 'classic', price: 6900, tex: TX_POLAR, chips: 'белый мрамор + серый гранит', use: 'галереи, лофты, светлые квартиры' },
  { id: 'carrara', name: 'Каррара', latin: 'Carrara', collection: 'classic', price: 7400, tex: TX_CARRARA, chips: 'крупная каррарская фракция', use: 'гостиные, шоурумы, холлы' },
  { id: 'dune', name: 'Дюна', latin: 'Dune', collection: 'classic', price: 7200, tex: TX_DUNE, chips: 'песочный, карамель, орех', use: 'спальни, отели, wellness' },
  { id: 'terra', name: 'Терракота', latin: 'Terra', collection: 'classic', price: 7900, tex: TX_TERRA, chips: 'обожжённая глина + крем', use: 'кухни, гастробары, террасы' },
  { id: 'obsidian', name: 'Обсидиан', latin: 'Obsidian', collection: 'pro', price: 12900, tex: TX_OBSIDIAN, chips: 'чёрная матрица + белый мрамор', use: 'бутики, бары, санузлы' },
  { id: 'mint', name: 'Мятный бриз', latin: 'Mint', collection: 'pro', price: 13400, tex: TX_MINT, chips: 'мята, стекло, белый мрамор', use: 'ванные, детские, клиники' },
  { id: 'cobalt', name: 'Кобальт', latin: 'Cobalt', collection: 'pro', price: 14200, tex: TX_COBALT, chips: 'кобальт + синее стекло', use: 'бассейны, ресепшены, шоурумы' },
  { id: 'quartz', name: 'Розовый кварц', latin: 'Quartz', collection: 'pro', price: 13900, tex: TX_QUARTZ, chips: 'розовый кварц + мрамор', use: 'бьюти, ритейл, спальни' },
  { id: 'graphite', name: 'Графит', latin: 'Graphite', collection: 'industry', price: 4900, tex: TX_GRAPHITE, chips: 'базальт + серый гранит', use: 'паркинги, склады, цеха' },
  { id: 'malachite', name: 'Малахит', latin: 'Malachite', collection: 'design', price: 18900, tex: TX_MALACHITE, chips: 'малахит + латунные флейки', use: 'рестораны, лобби премиум' },
  { id: 'aurora', name: 'Аврора', latin: 'Aurora', collection: 'design', price: 21500, tex: TX_AURORA, chips: 'перламутр, опал, слюда', use: 'бутики, атриумы, арт-объекты' },
  { id: 'meridian', name: 'Меридиан', latin: 'Meridian', collection: 'design', price: 24900, tex: TX_MERIDIAN, chips: 'камень + латунные жилки', use: 'входные группы, приёмные' },
]

const advantages = [
  {
    n: '01',
    title: 'Увидите пол\nдо оплаты',
    text: 'Приезжаем на объект, снимаем свет и геометрию, за 24 часа отдаём 3D-визуализацию вашего пола в вашем интерьере. Не понравилось — расходимся без обязательств.',
  },
  {
    n: '02',
    title: 'Образец\nв руках',
    text: 'Отливаем физическую плитку 20×20 см с вашей рецептурой. Вы держите будущий пол в руках, смотрите его при своём освещении и только потом подписываете договор.',
  },
  {
    n: '03',
    title: 'Цена, которая\nне растёт',
    text: 'Подготовка основания входит в смету, а не «выясняется после демонтажа». Сумма в договоре финальная и зафиксирована на 90 дней.',
  },
  {
    n: '04',
    title: 'Гарантия\n10 лет',
    text: 'Рынок даёт 1–2 года. Мы даём 10 — на трещины, отслоение и истираемость. Плюс бесплатная переполировка на 5-й год эксплуатации.',
  },
  {
    n: '05',
    title: 'Монолит\nбез швов',
    text: 'До 400 м² единым полотном, без деформационных карт. Пол переходит в плинтус, ступень, подоконник и столешницу — одним материалом.',
  },
]

const comparison: { row: string; sfera: string; market: string }[] = [
  { row: 'Гарантия', sfera: '10 лет', market: '1–2 года' },
  { row: '3D-визуализация до старта', sfera: 'за 24 часа, бесплатно', market: 'обычно нет' },
  { row: 'Физический образец рецептуры', sfera: 'бесплатно от 25 м²', market: 'каталог из интернета' },
  { row: 'Цена в договоре', sfera: 'фиксированная, 90 дней', market: '«от», уточняется по факту' },
  { row: 'Подготовка основания', sfera: 'включена в смету', market: 'считают отдельно' },
  { row: 'Ходить по полу', sfera: 'на 2-й день (PRO)', market: 'через 5–7 дней' },
  { row: 'Швы на площади 300 м²', sfera: 'нет', market: 'карты 3×3 м' },
]

const applications = [
  { img: SC_KITCHEN, title: 'Квартиры и дома', text: 'Кухня, гостиная, прихожая — единым полотном, без порогов между зонами.' },
  { img: SC_BATH, title: 'Ванные и spa', text: 'Пол переходит в подиум, стены и раковину. Ноль швов — ноль плесени.' },
  { img: SC_BOUTIQUE, title: 'Ритейл и бутики', text: 'Зеркальный блеск, который держит поток 3 000 человек в день.' },
  { img: SC_RESTAURANT, title: 'Рестораны и бары', text: 'Не боится вина, жира и каблуков-шпилек. Моется шваброй и водой.' },
  { img: SC_LOBBY, title: 'Лобби и входные группы', text: 'Объекты от 400 м² для застройщиков: сдаём под ключ с исполнительной документацией.' },
  { img: SC_STAIRS, title: 'Лестницы и детали', text: 'Ступени, подоконники, столешницы и плинтус — из той же заливки.' },
]

const process = [
  { n: '01', t: 'Замер и свет', d: 'Выезжаем бесплатно, замеряем геометрию, влажность и прочность основания, снимаем спектр освещения.' },
  { n: '02', t: 'Рецептура и 3D', d: 'Подбираем фракцию и матрицу, за 24 часа отдаём визуализацию именно вашего помещения.' },
  { n: '03', t: 'Образец', d: 'Отливаем плитку 20×20 см. Согласуем в руках, а не по фото в мессенджере.' },
  { n: '04', t: 'Основание', d: 'Фрезеруем, шлифуем, армируем, грунтуем. Именно здесь умирает 80% плохих полов.' },
  { n: '05', t: 'Заливка', d: 'Монолит за один день. Смесь замешивается на объекте партиями с контролем пропорций.' },
  { n: '06', t: 'Шлифовка и защита', d: 'От зерна 30 до 3000. Полировка до нужного блеска, пропитка, финишная защита.' },
]

const cases = [
  { img: SC_LOBBY, name: 'ЖК бизнес-класса, Москва', meta: 'Лобби + лифтовые холлы', area: '620 м²', days: '14 дней', model: 'Полярный' },
  { img: SC_RESTAURANT, name: 'Ресторан авторской кухни', meta: 'Зал, бар, санузлы', area: '210 м²', days: '9 дней', model: 'Малахит' },
  { img: SC_BOUTIQUE, name: 'Флагманский бутик', meta: 'Торговый зал и примерочные', area: '340 м²', days: '11 дней', model: 'Розовый кварц' },
]

const faq = [
  {
    q: 'Терраццо трескается?',
    a: 'Трескается основание, а не терраццо. Поэтому мы фрезеруем, армируем и грунтуем плиту до заливки и даём 10 лет гарантии именно на трещины. Если основание аварийное — говорим об этом на замере, а не после оплаты.',
  },
  {
    q: 'Сколько занимает вся работа?',
    a: 'Квартира 60–80 м²: 5–7 рабочих дней вместе с подготовкой. Объект 300 м²: 10–14 дней. По полимерному терраццо PRO ходить можно уже на второй день после заливки, полная нагрузка — через 7 суток.',
  },
  {
    q: 'Можно поверх тёплого пола?',
    a: 'Да, обе технологии совместимы с водяным и электрическим тёплым полом. Для PRO толщина слоя всего 8–12 мм, поэтому прогрев даже быстрее, чем под плиткой.',
  },
  {
    q: 'Чем мыть и как ухаживать?',
    a: 'Вода и нейтральное моющее средство. Никаких абразивов и кислот. Раз в 2–3 года — обновление защитного слоя, это 15 минут работы на 50 м². На 5-й год мы бесплатно переполируем пол по гарантии.',
  },
  {
    q: 'Можно повторить конкретную картинку из Pinterest?',
    a: 'Да. Присылайте референс — лаборатория подбирает фракцию, цвет матрицы и плотность засыпки, отливает образец и сравнивает с вашей картинкой при вашем освещении. Совпадение фиксируем в договоре.',
  },
  {
    q: 'Что если мне не понравится готовый пол?',
    a: 'Такого не случается, потому что вы утверждаете физический образец и визуализацию до старта. Если результат отличается от согласованного образца — переливаем участок за наш счёт. Это пункт договора.',
  },
  {
    q: 'Работаете с дизайнерами и подрядчиками?',
    a: 'Да. Даём агентское вознаграждение, спецификации в формате для сметы, образцы для клиента и берём на себя авторский надзор по разделу пола.',
  },
  {
    q: 'Выезжаете за пределы Москвы?',
    a: 'Работаем по Москве и области без наценки. По России — от 120 м², логистика бригады считается отдельной строкой и фиксируется в договоре.',
  },
]

const offers = [
  {
    tag: 'Оффер 1',
    title: 'Замер + 3D-визуализация\nвашего пола за 24 часа',
    text: 'Бесплатно и ни к чему не обязывает. Вы получаете рендер своей комнаты с выбранной рецептурой и точную смету.',
    cta: 'Забрать визуализацию',
  },
  {
    tag: 'Оффер 2',
    title: 'Образец 20×20 см\nс вашей рецептурой',
    text: 'Отливаем физическую плитку и привозим. Бесплатно при площади от 25 м². Пол можно потрогать до подписания договора.',
    cta: 'Заказать образец',
  },
  {
    tag: 'Оффер 3',
    title: '−10% на работы\nи фиксация цены на 90 дней',
    text: 'Если подписываете договор в течение 7 дней после замера. Смета не меняется, даже если материалы подорожают.',
    cta: 'Зафиксировать цену',
  },
]

const calcObjects = [
  { key: 'flat', label: 'Квартира / дом', k: 1 },
  { key: 'horeca', label: 'Кафе / ресторан', k: 1.08 },
  { key: 'office', label: 'Офис / шоурум', k: 1.05 },
  { key: 'lobby', label: 'Лобби / входная группа', k: 1.12 },
  { key: 'prod', label: 'Производство / склад', k: 0.92 },
]

const calcExtras = [
  { key: 'demo', label: 'Демонтаж старого покрытия', price: 900 },
  { key: 'screed', label: 'Выравнивание основания', price: 1200 },
  { key: 'heat', label: 'Монтаж поверх тёплого пола', price: 450 },
  { key: 'plinth', label: 'Монолитный плинтус по периметру', price: 800 },
  { key: 'seal', label: 'Премиум-пропитка и полировка в зеркало', price: 700 },
]

const marqueeWords = [
  'бесшовный монолит',
  'гарантия 10 лет',
  '3D за 24 часа',
  'образец в руках',
  'цена в договоре',
  '50 лет службы',
  'любой цвет и фракция',
]

/* ------------------------------------------------------------------ *
 *  ХУКИ
 * ------------------------------------------------------------------ */
type MaskPos = { x: number; y: number; sw: number; sh: number }

function useIsMobile() {
  const [mobile, setMobile] = useState(
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
  )
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const on = (e: MediaQueryListEvent) => setMobile(e.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return mobile
}

function useMaskPositions(sectionRef: RefObject<HTMLElement | null>, count: number) {
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const [positions, setPositions] = useState<MaskPos[]>([])

  const measure = useCallback(() => {
    const s = sectionRef.current
    if (!s) return
    // offsetLeft/offsetTop, а не getBoundingClientRect: они не учитывают transform,
    // поэтому reveal-анимация карточек не сбивает раскладку мозаики.
    const sw = s.clientWidth
    const sh = s.clientHeight
    const next: MaskPos[] = []
    for (let i = 0; i < count; i++) {
      const c = cardRefs.current[i]
      next.push(c ? { x: c.offsetLeft, y: c.offsetTop, sw, sh } : { x: 0, y: 0, sw, sh })
    }
    setPositions(next)
  }, [count, sectionRef])

  useLayoutEffect(() => {
    measure()
    const s = sectionRef.current
    if (!s) return
    const ro = new ResizeObserver(() => measure())
    ro.observe(s)
    cardRefs.current.forEach((c) => c && ro.observe(c))
    window.addEventListener('resize', measure)
    const t = window.setTimeout(measure, 500)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
      window.clearTimeout(t)
    }
  }, [measure, sectionRef])

  const setCardRef = useCallback(
    (i: number) => (el: HTMLDivElement | null) => {
      cardRefs.current[i] = el
    },
    [],
  )

  return { positions, setCardRef, sectionHeight: positions[0]?.sh ?? 0 }
}

function useImageWidth(src: string, sectionHeight: number) {
  const [nat, setNat] = useState<{ w: number; h: number } | null>(null)
  useEffect(() => {
    const i = new Image()
    i.onload = () => setNat({ w: i.naturalWidth, h: i.naturalHeight })
    i.src = src
  }, [src])
  if (!nat || !sectionHeight) return 0
  return nat.w * (sectionHeight / nat.h)
}

function useStaggeredReveal(threshold = 0.12) {
  const containerRef = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    // Страховка: в скрытых/предзагруженных вкладках IntersectionObserver может не сработать,
    // и секция навсегда осталась бы с opacity: 0.
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      setVisible(true)
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold },
    )
    io.observe(el)
    const fallback = window.setTimeout(() => {
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight && r.bottom > 0) setVisible(true)
    }, 1200)
    return () => {
      io.disconnect()
      window.clearTimeout(fallback)
    }
  }, [threshold])

  const getAnimStyle = useCallback(
    (i: number): CSSProperties => ({
      opacity: visible ? 1 : 0,
      transform: visible ? 'translateY(0)' : 'translateY(28px)',
      transition: `opacity .7s cubic-bezier(.16,1,.3,1) ${i * 110}ms, transform .7s cubic-bezier(.16,1,.3,1) ${i * 110}ms`,
    }),
    [visible],
  )

  return { containerRef, getAnimStyle, visible }
}

function useCountUp(target: number, run: boolean, ms = 1000) {
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!run) return
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms)
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, run, ms])
  return v
}

/* ------------------------------------------------------------------ *
 *  МЕЛКИЕ КОМПОНЕНТЫ
 * ------------------------------------------------------------------ */
function MaskedCard({
  bgImage,
  position,
  imageWidth,
  focalX = 0.5,
  className = '',
  style,
  children,
  cardRef,
}: {
  bgImage: string
  position?: MaskPos
  imageWidth: number
  focalX?: number
  className?: string
  style?: CSSProperties
  children?: ReactNode
  cardRef?: (el: HTMLDivElement | null) => void
}) {
  const p = position
  const bg: CSSProperties =
    p && p.sh
      ? {
          backgroundImage: `url(${bgImage})`,
          backgroundSize: `auto ${p.sh}px`,
          backgroundPosition: `-${p.x + (imageWidth > p.sw ? imageWidth - p.sw : 0) * focalX}px -${p.y}px`,
          backgroundRepeat: 'no-repeat',
        }
      : { backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }

  return (
    <div ref={cardRef} className={className} style={{ ...bg, ...style }}>
      {children}
    </div>
  )
}

function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className={className}>
      <path
        d="M1 7h12m0 0L8 2m5 5L8 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Check({ stroke = '#F4F1EB' }: { stroke?: string }) {
  return (
    <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
      <path d="M1 4.5 4 7.5 10 1.5" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] md:text-[11px] ${
        light ? 'text-bone/60' : 'text-ink/45'
      }`}
    >
      <span className="h-[5px] w-[5px] rounded-full bg-brass" />
      {children}
    </span>
  )
}

function CTA({
  children,
  onClick,
  dark = false,
  full = false,
}: {
  children: ReactNode
  onClick?: () => void
  dark?: boolean
  full?: boolean
}) {
  return (
    <button
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-3 rounded-full px-5 py-3 text-[13px] font-bold transition-all duration-300 hover:scale-[1.03] active:scale-100 md:px-7 md:py-4 md:text-base ${
        full ? 'w-full' : ''
      } ${dark ? 'bg-ink text-bone hover:bg-brass' : 'bg-bone text-ink hover:bg-brass hover:text-white'}`}
    >
      {children}
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-current transition-transform duration-300 group-hover:rotate-45">
        <Arrow className="-rotate-45" />
      </span>
    </button>
  )
}

const money = (n: number) => n.toLocaleString('ru-RU')

/* ------------------------------------------------------------------ *
 *  SPLASH
 * ------------------------------------------------------------------ */
function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [n, setN] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    let i = 0
    const id = window.setInterval(() => {
      i += 1
      setN(i)
      if (i >= 100) {
        window.clearInterval(id)
        window.setTimeout(() => setExiting(true), 200)
        window.setTimeout(onComplete, 900)
      }
    }, 20)
    return () => window.clearInterval(id)
  }, [onComplete])

  return (
    <div
      className={`fixed inset-0 z-[100] bg-ink transition-opacity duration-700 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className="absolute inset-0 opacity-80"
        style={{
          backgroundImage: `url(${TX_POLAR})`,
          backgroundSize: 'cover',
          clipPath: `inset(${100 - n}% 0 0 0)`,
          transition: 'clip-path .12s linear',
        }}
      />
      <div className="absolute inset-0 bg-ink/45" />
      <div className="relative flex h-full w-full flex-col items-start justify-between p-6 md:p-10">
        <div className="flex flex-col leading-none">
          <span className="text-xl font-extrabold uppercase tracking-tight text-bone md:text-2xl">Терраццо</span>
          <span className="-mt-1.5 text-xl font-extrabold uppercase tracking-tight text-bone/45 md:-mt-2 md:text-2xl">
            Сфера
          </span>
        </div>
        <div className="flex w-full items-end justify-between gap-6">
          <span className="text-7xl font-extrabold leading-none tracking-tighter tabular-nums text-bone md:text-9xl">
            {n}
          </span>
          <span className="mb-2 max-w-[180px] text-right text-[10px] font-semibold uppercase tracking-[0.2em] text-bone/50 md:text-xs">
            замешиваем
            <br />
            вашу рецептуру
          </span>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 *  NAVBAR
 * ------------------------------------------------------------------ */
const navLinks = [
  { label: 'Модельный ряд', href: '#catalog' },
  { label: 'Почему Сфера', href: '#why' },
  { label: 'Технология', href: '#tech' },
  { label: 'Калькулятор', href: '#calc' },
  { label: 'Кейсы', href: '#cases' },
  { label: 'Вопросы', href: '#faq' },
]

function Navbar({ onCta }: { onCta: () => void }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b border-ink/5 bg-bone/80 px-4 py-2 backdrop-blur-md md:px-6 md:py-3">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink md:h-11 md:w-11">
            <span className="block h-4 w-4 rounded-full border-2 border-bone md:h-5 md:w-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-xl font-extrabold uppercase leading-none tracking-tight md:text-2xl">Терраццо</span>
            <span className="-mt-1.5 text-xl font-extrabold uppercase leading-none tracking-tight text-ink/40 md:-mt-2 md:text-2xl">
              Сфера
            </span>
            <span className="mt-1.5 text-[8px] font-semibold uppercase leading-none tracking-[0.18em] text-ink/50 md:mt-2 md:text-[9px]">
              бесшовные полы terrazzo
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-[13px] font-semibold text-ink/70 transition-colors duration-200 hover:bg-ink hover:text-bone"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a href={CONTACT.phoneHref} className="text-sm font-bold tabular-nums">
            {CONTACT.phone}
          </a>
          <button
            onClick={onCta}
            className="rounded-full border border-ink bg-ink px-5 py-3 text-[13px] font-bold text-bone transition-colors duration-200 hover:border-brass hover:bg-brass"
          >
            Рассчитать пол
          </button>
        </div>

        <button
          aria-label="Меню"
          onClick={() => setOpen((v) => !v)}
          className="relative flex h-10 w-10 items-center justify-center md:hidden"
        >
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-ink transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'translate-y-0 rotate-45' : '-translate-y-2'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-ink transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'scale-x-0 opacity-0' : 'scale-x-100 opacity-100'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 rounded-full bg-ink transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              open ? 'translate-y-0 -rotate-45' : 'translate-y-2'
            }`}
          />
        </button>
      </header>

      <div className={`fixed inset-0 z-40 md:hidden ${open ? '' : 'pointer-events-none'}`}>
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink/30 backdrop-blur-sm transition-opacity duration-500 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[88%] max-w-sm bg-bone shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex h-full flex-col justify-center gap-1 px-8">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-1 text-3xl font-extrabold tracking-tight text-ink transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] hover:text-brass"
                style={{
                  opacity: open ? 1 : 0,
                  transform: open ? 'translateX(0)' : 'translateX(32px)',
                  transitionDelay: `${100 + i * 55}ms`,
                }}
              >
                {l.label}
              </a>
            ))}
            <div
              className="mt-8 border-t border-ink/10 pt-8 transition-all duration-500"
              style={{ opacity: open ? 1 : 0, transitionDelay: '450ms' }}
            >
              <a href={CONTACT.phoneHref} className="mb-1 block text-lg font-extrabold tabular-nums">
                {CONTACT.phone}
              </a>
              <p className="mb-4 text-xs font-semibold text-ink/50">{CONTACT.hours}</p>
              <button
                onClick={() => {
                  setOpen(false)
                  onCta()
                }}
                className="w-full rounded-full bg-ink px-6 py-4 text-sm font-bold text-bone transition-colors duration-200 hover:bg-brass"
              >
                Бесплатный замер и 3D
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 1 — HERO
 * ------------------------------------------------------------------ */
function Hero({ onCta }: { onCta: () => void }) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { positions, setCardRef, sectionHeight } = useMaskPositions(sectionRef, 4)
  const imageWidth = useImageWidth(HERO_IMAGE, sectionHeight)
  const isMobile = useIsMobile()
  const focalX = isMobile ? 0.7 : 0.78
  const reveal = useStaggeredReveal(0.05)

  return (
    <section
      id="top"
      ref={(el) => {
        sectionRef.current = el
        reveal.containerRef.current = el
      }}
      className="relative flex h-[100svh] min-h-[620px] w-full flex-col gap-1.5 overflow-hidden px-3 pb-1.5 pt-[104px] md:gap-2 md:px-5 md:pb-2 md:pt-[116px]"
    >
      {featureBars.map((f, i) => (
        <MaskedCard
          key={f}
          bgImage={HERO_IMAGE}
          position={positions[i]}
          imageWidth={imageWidth}
          focalX={focalX}
          cardRef={setCardRef(i)}
          style={reveal.getAnimStyle(i)}
          className="relative h-12 w-full shrink-0 overflow-hidden rounded-xl md:h-20 md:rounded-2xl"
        >
          <span className="relative z-10 flex h-full items-center justify-center text-center text-base font-extrabold tracking-tight text-ink md:text-3xl">
            {f}
          </span>
        </MaskedCard>
      ))}

      <MaskedCard
        bgImage={HERO_IMAGE}
        position={positions[3]}
        imageWidth={imageWidth}
        focalX={focalX}
        cardRef={setCardRef(3)}
        style={reveal.getAnimStyle(3)}
        className="relative min-h-0 w-full flex-1 overflow-hidden rounded-xl md:rounded-2xl"
      >
        <p className="absolute left-4 top-4 z-10 max-w-[200px] text-[11px] font-semibold leading-4 text-ink md:left-7 md:top-7 md:max-w-[340px] md:text-sm md:leading-5">
          Заливаем монолитные мозаичные полы terrazzo — от квартиры 40 м²
          <br />
          до входной группы жилого комплекса
        </p>

        <div className="absolute right-3 top-3 z-10 md:right-6 md:top-6">
          <div className="relative h-16 w-24 overflow-hidden rounded-lg md:h-24 md:w-40 md:rounded-xl">
            <video
              className="h-full w-full object-cover"
              src={VIDEO_HERO}
              poster={HERO_IMAGE}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <span className="absolute bottom-1.5 left-2 flex items-center gap-1.5 text-[8px] font-bold uppercase tracking-widest text-white md:text-[9px]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brass" />
              live
            </span>
          </div>
        </div>

        <div className="absolute bottom-4 left-3 z-10 md:bottom-8 md:left-5">
          <span className="mb-1 block text-[11px] font-semibold text-ink/70 md:mb-2 md:text-sm">
            Мозаичный монолит ручной работы · Москва и вся Россия
          </span>
          <h1 className="text-[clamp(3rem,11.5vw,11rem)] font-extrabold leading-[0.79] tracking-tighter text-ink">
            Терраццо
            <br />
            <span className="font-display font-normal italic tracking-tight">Сфера</span>
          </h1>
        </div>

        <div className="absolute bottom-4 right-3 z-10 flex flex-col items-end gap-2 md:bottom-8 md:right-6 md:gap-3">
          <span className="rounded-full bg-ink/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-bone backdrop-blur md:px-4 md:py-2 md:text-[11px]">
            замер и 3D — бесплатно
          </span>
          <CTA onClick={onCta} dark>
            Показать мой пол
          </CTA>
        </div>
      </MaskedCard>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  БЕГУЩАЯ СТРОКА
 * ------------------------------------------------------------------ */
function Marquee() {
  const items = [...marqueeWords, ...marqueeWords]
  return (
    <div className="w-full overflow-hidden bg-ink py-3 md:py-4">
      <div className="marquee-track flex w-max items-center gap-8 md:gap-14">
        {items.map((w, i) => (
          <span key={i} className="flex items-center gap-8 md:gap-14">
            <span className="whitespace-nowrap text-sm font-extrabold uppercase tracking-[0.18em] text-bone md:text-lg">
              {w}
            </span>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
          </span>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 2 — МОДЕЛЬНЫЙ РЯД
 * ------------------------------------------------------------------ */
function Catalog({ onPick }: { onPick: (m: Model) => void }) {
  const [filter, setFilter] = useState<'all' | CollectionKey>('all')
  const [activeId, setActiveId] = useState(models[0].id)
  const reveal = useStaggeredReveal(0.06)

  const list = useMemo(
    () => (filter === 'all' ? models : models.filter((m) => m.collection === filter)),
    [filter],
  )
  const active = models.find((m) => m.id === activeId) ?? models[0]
  const activeCollection = collections.find((c) => c.key === active.collection) ?? collections[0]

  useEffect(() => {
    if (list.length && !list.some((m) => m.id === activeId)) setActiveId(list[0].id)
  }, [list, activeId])

  return (
    <section id="catalog" ref={reveal.containerRef} className="w-full px-3 py-16 md:px-5 md:py-24">
      <div className="mb-8 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div style={reveal.getAnimStyle(0)}>
          <Eyebrow>модельный ряд</Eyebrow>
          <h2 className="mt-3 text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-tighter">
            12 моделей.
            <br />
            <span className="text-ink/35">И бесконечность</span>{' '}
            <span className="font-display font-normal italic">ваших</span>
          </h2>
        </div>
        <p
          className="max-w-md text-sm font-medium leading-relaxed text-ink/60 md:text-base"
          style={reveal.getAnimStyle(1)}
        >
          Каталог — это только точка отсчёта. Мы меняем цвет матрицы по RAL, фракцию крошки, плотность
          засыпки и добавляем латунь, перламутр или цветное стекло. Ваша рецептура получает собственный
          номер и хранится у нас — чтобы через пять лет можно было долить.
        </p>
      </div>

      <div className="mb-6 flex flex-wrap gap-2 md:mb-8" style={reveal.getAnimStyle(2)}>
        <button
          onClick={() => setFilter('all')}
          className={`rounded-full border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 md:px-5 md:text-[13px] ${
            filter === 'all' ? 'border-ink bg-ink text-bone' : 'border-ink/15 text-ink/60 hover:border-ink'
          }`}
        >
          Все 12
        </button>
        {collections.map((c) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key)}
            className={`rounded-full border px-4 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-200 md:px-5 md:text-[13px] ${
              filter === c.key ? 'border-ink bg-ink text-bone' : 'border-ink/15 text-ink/60 hover:border-ink'
            }`}
          >
            {c.name.replace('SFERA ', '')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-1.5 md:grid-cols-[1.05fr_1fr] md:gap-2">
        <div
          className="relative overflow-hidden rounded-2xl md:sticky md:top-28 md:h-[640px] md:rounded-3xl"
          style={reveal.getAnimStyle(3)}
        >
          <img
            key={active.id}
            src={active.tex}
            alt={`Терраццо ${active.name}`}
            className="h-72 w-full object-cover md:h-full"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-ink/30" />

          <div className="absolute left-4 top-4 z-10 flex flex-wrap gap-2 md:left-6 md:top-6">
            <span className="rounded-full bg-bone/90 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink backdrop-blur">
              {activeCollection.name}
            </span>
            <span className="rounded-full bg-ink/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-bone backdrop-blur">
              {activeCollection.tag}
            </span>
          </div>

          <div className="absolute inset-x-4 bottom-4 z-10 md:inset-x-6 md:bottom-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-bone/60">{active.latin}</p>
                <h3 className="text-[clamp(2rem,5.5vw,4.5rem)] font-extrabold leading-[0.9] tracking-tighter text-bone">
                  {active.name}
                </h3>
              </div>
              <div className="hidden text-right md:block">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-bone/50">под ключ, от</p>
                <p className="text-3xl font-extrabold tabular-nums text-bone">{money(active.price)} ₽</p>
                <p className="text-[11px] font-semibold text-bone/60">за м² вместе с работами</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-1.5 md:mt-6 md:grid-cols-3 md:gap-2">
              {[
                { k: 'Толщина', v: activeCollection.thickness },
                { k: 'Наполнитель', v: active.chips },
                { k: 'Где применяют', v: active.use },
              ].map((s) => (
                <div
                  key={s.k}
                  className="rounded-xl bg-bone/15 p-3 backdrop-blur-xl last:col-span-2 md:p-4 md:last:col-span-1"
                >
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-bone/55">{s.k}</p>
                  <p className="mt-1 text-[12px] font-bold leading-tight text-bone md:text-sm">{s.v}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3 md:mt-4">
              <CTA onClick={() => onPick(active)}>Образец «{active.name}» бесплатно</CTA>
              <span className="text-[11px] font-semibold text-bone/60 md:hidden">
                от {money(active.price)} ₽/м² под ключ
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 self-start md:gap-2 lg:grid-cols-3">
          {list.map((m, i) => (
            <button
              key={m.id}
              onMouseEnter={() => setActiveId(m.id)}
              onClick={() => setActiveId(m.id)}
              style={reveal.getAnimStyle(4 + Math.min(i, 6))}
              className={`group relative aspect-square overflow-hidden rounded-xl text-left transition-all duration-300 md:rounded-2xl ${
                m.id === active.id ? 'ring-2 ring-ink ring-offset-2 ring-offset-bone' : ''
              }`}
            >
              <img
                src={m.tex}
                alt={`Терраццо ${m.name}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <span className="absolute inset-x-2.5 bottom-2.5 z-10 block md:inset-x-3.5 md:bottom-3">
                <span className="block text-[13px] font-extrabold leading-tight tracking-tight text-bone md:text-base">
                  {m.name}
                </span>
                <span className="mt-0.5 block text-[10px] font-bold tabular-nums text-bone/70 md:text-[11px]">
                  от {money(m.price)} ₽/м²
                </span>
              </span>
              <span className="absolute right-2 top-2 z-10 grid h-6 w-6 place-items-center rounded-full bg-bone/90 opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:h-7 md:w-7">
                <Arrow className="-rotate-45 text-ink" />
              </span>
            </button>
          ))}

          <div className="col-span-2 flex flex-col justify-between gap-5 rounded-xl bg-ink p-5 md:rounded-2xl md:p-6 lg:col-span-3">
            <div>
              <Eyebrow light>своя рецептура</Eyebrow>
              <p className="mt-3 text-xl font-extrabold leading-tight tracking-tight text-bone md:text-2xl">
                Не нашли свой цвет?
                <br />
                <span className="text-bone/45">Сварим его с нуля.</span>
              </p>
              <p className="mt-2 max-w-md text-[13px] font-medium leading-relaxed text-bone/60">
                Присылайте фото интерьера, референс из Pinterest или образец камня — лаборатория подберёт
                рецептуру и отольёт плитку для сравнения.
              </p>
            </div>
            <CTA onClick={() => onPick(active)}>Собрать свою рецептуру</CTA>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 3 — ПОЧЕМУ СФЕРА
 * ------------------------------------------------------------------ */
function Why() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { positions, setCardRef, sectionHeight } = useMaskPositions(sectionRef, 5)
  const imageWidth = useImageWidth(DARK_FLOOR, sectionHeight)
  const isMobile = useIsMobile()
  const focalX = isMobile ? 0.62 : 0.75
  const reveal = useStaggeredReveal(0.08)

  return (
    <section
      id="why"
      ref={(el) => {
        sectionRef.current = el
        reveal.containerRef.current = el
      }}
      className="relative w-full bg-ink px-3 py-16 md:px-5 md:py-24"
    >
      <div className="mb-8 max-w-3xl md:mb-12" style={reveal.getAnimStyle(0)}>
        <Eyebrow light>почему сфера</Eyebrow>
        <h2 className="mt-3 text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-tighter text-bone">
          Мы показываем пол
          <br />
          <span className="text-bone/35">до того, как вы</span>{' '}
          <span className="font-display font-normal italic text-brass">заплатите</span>
        </h2>
        <p className="mt-5 max-w-xl text-sm font-medium leading-relaxed text-bone/55 md:text-base">
          Терраццо нельзя «посмотреть в шоуруме и купить такой же» — каждый замес уникален. Поэтому весь
          наш процесс построен вокруг одного: убрать неизвестность до того, как камень встанет намертво.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-1.5 md:grid-cols-3 md:gap-2">
        {advantages.map((a, i) => (
          <MaskedCard
            key={a.n}
            bgImage={DARK_FLOOR}
            position={positions[i]}
            imageWidth={imageWidth}
            focalX={focalX}
            cardRef={setCardRef(i)}
            style={reveal.getAnimStyle(i + 1)}
            className={`relative min-h-[250px] overflow-hidden rounded-xl md:min-h-[310px] md:rounded-2xl ${
              i === 0 || i === 4 ? 'md:col-span-2' : ''
            }`}
          >
            <span className="absolute inset-0 bg-ink/55" />
            <div className="relative z-10 flex h-full flex-col justify-between p-5 md:p-7">
              <span className="grid h-9 w-9 place-items-center rounded-full border border-bone/40 text-[11px] font-bold text-bone md:h-11 md:w-11 md:text-xs">
                {a.n}
              </span>
              <div>
                <h3 className="whitespace-pre-line text-2xl font-extrabold leading-[1.02] tracking-tight text-bone md:text-4xl">
                  {a.title}
                </h3>
                <p className="mt-3 max-w-md text-[13px] font-medium leading-relaxed text-bone/65 md:text-sm">
                  {a.text}
                </p>
              </div>
            </div>
          </MaskedCard>
        ))}
      </div>

      <div
        className="mt-1.5 overflow-hidden rounded-xl bg-bone md:mt-2 md:rounded-2xl"
        style={reveal.getAnimStyle(6)}
      >
        <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-x-2 border-b border-ink/10 px-4 py-4 md:px-7 md:py-5">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">параметр</span>
          <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink">Терраццо Сфера</span>
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink/40">обычный подрядчик</span>
        </div>
        {comparison.map((c) => (
          <div
            key={c.row}
            className="grid grid-cols-[1.3fr_1fr_1fr] items-start gap-x-2 border-b border-ink/5 px-4 py-3.5 last:border-0 md:px-7 md:py-4"
          >
            <span className="text-[12px] font-semibold leading-snug text-ink/70 md:text-sm">{c.row}</span>
            <span className="flex items-start gap-1.5 text-[12px] font-extrabold leading-snug text-ink md:text-sm">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brass" />
              {c.sfera}
            </span>
            <span className="text-[12px] font-medium leading-snug text-ink/40 md:text-sm">{c.market}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 4 — ПРИМЕНЕНИЕ
 * ------------------------------------------------------------------ */
function Applications() {
  const reveal = useStaggeredReveal(0.08)
  return (
    <section id="apply" ref={reveal.containerRef} className="w-full px-3 py-16 md:px-5 md:py-24">
      <div className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div style={reveal.getAnimStyle(0)}>
          <Eyebrow>где укладываем</Eyebrow>
          <h2 className="mt-3 text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-tighter">
            Один материал —
            <br />
            <span className="text-ink/35">весь</span> <span className="font-display font-normal italic">объект</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm font-medium leading-relaxed text-ink/60" style={reveal.getAnimStyle(1)}>
          Пол, ступень, плинтус, подоконник и столешница из одной заливки — интерьер читается как единое
          целое, а не как набор стыков.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 md:gap-2 lg:grid-cols-3">
        {applications.map((a, i) => (
          <article
            key={a.title}
            style={reveal.getAnimStyle(i + 2)}
            className="group relative aspect-[4/3] overflow-hidden rounded-xl md:rounded-2xl"
          >
            <img
              src={a.img}
              alt={a.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 z-10 md:inset-x-5 md:bottom-5">
              <h3 className="text-xl font-extrabold leading-tight tracking-tight text-bone md:text-2xl">
                {a.title}
              </h3>
              <p className="mt-1.5 max-w-[92%] text-[12px] font-medium leading-snug text-bone/70 md:text-[13px]">
                {a.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 5 — ТЕХНОЛОГИЯ
 * ------------------------------------------------------------------ */
function Tech() {
  const reveal = useStaggeredReveal(0.08)
  const [open, setOpen] = useState(0)

  return (
    <section id="tech" ref={reveal.containerRef} className="w-full bg-sand px-3 py-16 md:px-5 md:py-24">
      <div className="mb-8 max-w-3xl md:mb-12" style={reveal.getAnimStyle(0)}>
        <Eyebrow>технология</Eyebrow>
        <h2 className="mt-3 text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-tighter">
          Шесть этапов.
          <br />
          <span className="text-ink/35">Один</span> <span className="font-display font-normal italic">монолит</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-1.5 md:grid-cols-2 md:gap-2">
        <div className="flex flex-col gap-1.5 md:gap-2" style={reveal.getAnimStyle(1)}>
          <div className="relative aspect-video overflow-hidden rounded-xl md:rounded-2xl">
            <video
              className="h-full w-full object-cover"
              src={VIDEO_POLISH}
              poster={SC_POLISH}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/75 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 z-10 md:inset-x-6 md:bottom-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-bone/60">этап 06</p>
              <p className="text-2xl font-extrabold leading-tight tracking-tight text-bone md:text-3xl">
                Шлифовка от 30 до 3000 зерна
              </p>
              <p className="mt-1 text-[12px] font-medium text-bone/70 md:text-sm">
                Именно здесь серый бетон превращается в камень с зеркалом.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5 md:gap-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:rounded-2xl">
              <img src={SC_TROWEL} alt="Укладка терраццо" loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl md:rounded-2xl">
              <img src={SC_SAMPLES} alt="Образцы терраццо" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 md:gap-2" style={reveal.getAnimStyle(2)}>
          <div className="rounded-xl bg-bone p-1.5 md:rounded-2xl md:p-2">
            {process.map((p, i) => {
              const on = open === i
              return (
                <button
                  key={p.n}
                  onClick={() => setOpen(i)}
                  className={`block w-full rounded-lg px-4 py-4 text-left transition-colors duration-300 md:rounded-xl md:px-5 md:py-5 ${
                    on ? 'bg-ink' : 'hover:bg-ink/5'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`text-[11px] font-bold tabular-nums tracking-widest ${
                        on ? 'text-brass' : 'text-ink/35'
                      }`}
                    >
                      {p.n}
                    </span>
                    <span
                      className={`text-lg font-extrabold tracking-tight md:text-2xl ${on ? 'text-bone' : 'text-ink'}`}
                    >
                      {p.t}
                    </span>
                  </div>
                  <div
                    className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ maxHeight: on ? 160 : 0, opacity: on ? 1 : 0 }}
                  >
                    <p className="pl-8 pt-2 text-[13px] font-medium leading-relaxed text-bone/65 md:text-sm">{p.d}</p>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="grid grid-cols-3 gap-1.5 md:gap-2">
            {[
              { v: '1 день', k: 'на заливку' },
              { v: '2-й день', k: 'можно ходить' },
              { v: '50 лет', k: 'срок службы' },
            ].map((s) => (
              <div key={s.k} className="rounded-xl bg-ink p-4 md:rounded-2xl md:p-5">
                <p className="text-lg font-extrabold leading-none tracking-tight text-bone md:text-2xl">{s.v}</p>
                <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wider text-bone/50 md:text-[11px]">
                  {s.k}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 6 — КАЛЬКУЛЯТОР
 * ------------------------------------------------------------------ */
function Calculator({ onSubmit }: { onSubmit: (summary: string) => void }) {
  const reveal = useStaggeredReveal(0.1)
  const [obj, setObj] = useState(calcObjects[0].key)
  const [area, setArea] = useState(60)
  const [coll, setColl] = useState<CollectionKey>('classic')
  const [extras, setExtras] = useState<string[]>(['screed'])

  const collection = collections.find((c) => c.key === coll) ?? collections[0]
  const objMeta = calcObjects.find((o) => o.key === obj) ?? calcObjects[0]
  const extrasSum = calcExtras.filter((e) => extras.includes(e.key)).reduce((s, e) => s + e.price, 0)
  const discount = area >= 250 ? 0.1 : area >= 100 ? 0.05 : 0
  const perM2 = Math.round((collection.from + extrasSum) * objMeta.k * (1 - discount))
  const total = perM2 * area
  const days = Math.max(4, Math.ceil(area / 35) + 3)
  const shown = useCountUp(total, reveal.visible)

  const toggle = (k: string) => setExtras((v) => (v.includes(k) ? v.filter((x) => x !== k) : [...v, k]))

  const summary = `${objMeta.label}, ${area} м², ${collection.name}${
    extras.length
      ? ', доп: ' +
        calcExtras
          .filter((e) => extras.includes(e.key))
          .map((e) => e.label.toLowerCase())
          .join(', ')
      : ''
  } — ориентир ${money(total)} ₽`

  return (
    <section id="calc" ref={reveal.containerRef} className="w-full px-3 py-16 md:px-5 md:py-24">
      <div className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div style={reveal.getAnimStyle(0)}>
          <Eyebrow>калькулятор</Eyebrow>
          <h2 className="mt-3 text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-tighter">
            Цена — сразу.
            <br />
            <span className="text-ink/35">Без</span>{' '}
            <span className="font-display font-normal italic">«уточним по факту»</span>
          </h2>
        </div>
        <p className="max-w-sm text-sm font-medium leading-relaxed text-ink/60" style={reveal.getAnimStyle(1)}>
          Считаем открыто: материал, работы и подготовка основания в одной цифре. После замера смета
          отличается не больше чем на 7% — и фиксируется в договоре на 90 дней.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-1.5 md:grid-cols-[1.15fr_1fr] md:gap-2">
        <div className="rounded-2xl bg-white p-5 md:rounded-3xl md:p-8" style={reveal.getAnimStyle(2)}>
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">1 · тип объекта</p>
          <div className="mb-7 flex flex-wrap gap-2">
            {calcObjects.map((o) => (
              <button
                key={o.key}
                onClick={() => setObj(o.key)}
                className={`rounded-full border px-4 py-2.5 text-[12px] font-bold transition-all duration-200 md:text-[13px] ${
                  obj === o.key ? 'border-ink bg-ink text-bone' : 'border-ink/15 text-ink/60 hover:border-ink'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>

          <div className="mb-2 flex items-baseline justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">2 · площадь</p>
            <p className="text-2xl font-extrabold tracking-tight tabular-nums md:text-3xl">{area} м²</p>
          </div>
          <input
            type="range"
            min={10}
            max={600}
            step={5}
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            className="mb-1 w-full accent-brass"
            aria-label="Площадь"
          />
          <div className="mb-7 flex justify-between text-[10px] font-semibold text-ink/35">
            <span>10 м²</span>
            <span>{discount ? `скидка за объём −${discount * 100}%` : 'от 100 м² — скидка за объём'}</span>
            <span>600 м²</span>
          </div>

          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">3 · линейка</p>
          <div className="mb-7 grid grid-cols-2 gap-1.5 md:gap-2">
            {collections.map((c) => (
              <button
                key={c.key}
                onClick={() => setColl(c.key)}
                className={`rounded-xl border p-3.5 text-left transition-all duration-200 md:rounded-2xl md:p-4 ${
                  coll === c.key ? 'border-ink bg-ink text-bone' : 'border-ink/12 hover:border-ink/40'
                }`}
              >
                <p className="text-[12px] font-extrabold tracking-tight md:text-sm">{c.name}</p>
                <p className={`mt-0.5 text-[10px] font-semibold ${coll === c.key ? 'text-bone/55' : 'text-ink/45'}`}>
                  {c.tag} · {c.thickness}
                </p>
                <p className="mt-2 text-[11px] font-bold tabular-nums md:text-xs">от {money(c.from)} ₽/м²</p>
              </button>
            ))}
          </div>

          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">4 · дополнительно</p>
          <div className="flex flex-col gap-1.5">
            {calcExtras.map((e) => {
              const on = extras.includes(e.key)
              return (
                <button
                  key={e.key}
                  onClick={() => toggle(e.key)}
                  className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                    on ? 'border-ink bg-ink/[0.04]' : 'border-ink/10 hover:border-ink/30'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                        on ? 'border-ink bg-ink' : 'border-ink/25'
                      }`}
                    >
                      {on && <Check />}
                    </span>
                    <span className="text-[12px] font-semibold md:text-sm">{e.label}</span>
                  </span>
                  <span className="shrink-0 text-[11px] font-bold tabular-nums text-ink/45 md:text-xs">
                    +{money(e.price)} ₽/м²
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div
          className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ink p-5 md:sticky md:top-28 md:h-fit md:rounded-3xl md:p-8"
          style={reveal.getAnimStyle(3)}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{ backgroundImage: `url(${TX_MERIDIAN})`, backgroundSize: 'cover' }}
          />
          <div className="relative z-10">
            <Eyebrow light>предварительный расчёт</Eyebrow>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-bone/45">
              стоимость под ключ
            </p>
            <p className="mt-1 text-[clamp(2.4rem,8vw,4.6rem)] font-extrabold leading-[0.9] tracking-tighter tabular-nums text-bone">
              {money(shown)} ₽
            </p>
            <p className="mt-2 text-sm font-bold tabular-nums text-brass">
              {money(perM2)} ₽ за м² · {area} м²{discount ? ` · скидка ${discount * 100}%` : ''}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-1.5 md:gap-2">
              {[
                { k: 'Срок работ', v: `${days} дней` },
                { k: 'Гарантия', v: '10 лет' },
                { k: 'Цена зафиксирована', v: '90 дней' },
                { k: 'Ходить по полу', v: coll === 'pro' ? 'на 2-й день' : 'через 5 дней' },
              ].map((s) => (
                <div key={s.k} className="rounded-xl bg-bone/10 p-3.5 backdrop-blur-xl md:rounded-2xl md:p-4">
                  <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-bone/45">{s.k}</p>
                  <p className="mt-1 text-base font-extrabold tracking-tight text-bone md:text-lg">{s.v}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 text-[11px] font-medium leading-relaxed text-bone/45">
              Расчёт ориентировочный: точную смету даём после бесплатного замера основания. Разница — не
              более 7%, и она всегда в вашу пользу, если основание в порядке.
            </p>
          </div>

          <div className="relative z-10 mt-7">
            <CTA onClick={() => onSubmit(summary)} full>
              Получить точную смету и 3D
            </CTA>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 7 — ОФФЕРЫ
 * ------------------------------------------------------------------ */
function Offers({ onCta }: { onCta: () => void }) {
  const reveal = useStaggeredReveal(0.1)
  return (
    <section ref={reveal.containerRef} className="w-full bg-ink px-3 py-16 md:px-5 md:py-24">
      <div className="mb-8 max-w-3xl md:mb-12" style={reveal.getAnimStyle(0)}>
        <Eyebrow light>что вы получаете сейчас</Eyebrow>
        <h2 className="mt-3 text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-tighter text-bone">
          Три причины
          <br />
          <span className="text-bone/35">начать</span>{' '}
          <span className="font-display font-normal italic text-brass">сегодня</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-1.5 md:grid-cols-3 md:gap-2">
        {offers.map((o, i) => (
          <div
            key={o.tag}
            style={reveal.getAnimStyle(i + 1)}
            className={`group flex min-h-[300px] flex-col justify-between rounded-2xl p-6 md:min-h-[400px] md:rounded-3xl md:p-8 ${
              i === 2 ? 'bg-brass text-white' : 'bg-bone text-ink'
            }`}
          >
            <div>
              <span
                className={`inline-block rounded-full px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] ${
                  i === 2 ? 'bg-white/20 text-white' : 'bg-ink text-bone'
                }`}
              >
                {o.tag}
              </span>
              <h3 className="mt-6 whitespace-pre-line text-2xl font-extrabold leading-[1.05] tracking-tight md:text-3xl">
                {o.title}
              </h3>
              <p
                className={`mt-3 text-[13px] font-medium leading-relaxed md:text-sm ${
                  i === 2 ? 'text-white/80' : 'text-ink/60'
                }`}
              >
                {o.text}
              </p>
            </div>
            <button
              onClick={onCta}
              className={`mt-8 flex items-center justify-between gap-3 rounded-full px-5 py-3.5 text-sm font-bold transition-transform duration-300 hover:scale-[1.02] md:px-6 md:py-4 ${
                i === 2 ? 'bg-white text-brass' : 'bg-ink text-bone'
              }`}
            >
              {o.cta}
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-current transition-transform duration-300 group-hover:rotate-45">
                <Arrow className="-rotate-45" />
              </span>
            </button>
          </div>
        ))}
      </div>

      <p
        className="mt-5 max-w-3xl text-[11px] font-medium leading-relaxed text-bone/35"
        style={reveal.getAnimStyle(4)}
      >
        Замер и 3D-визуализация бесплатны в Москве и области. Образец 20×20 см бесплатен при расчётной
        площади от 25 м². Скидка −10% на работы действует при подписании договора в течение 7 дней после
        замера и не суммируется со скидкой за объём.
      </p>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 8 — КЕЙСЫ
 * ------------------------------------------------------------------ */
function Cases() {
  const reveal = useStaggeredReveal(0.08)
  return (
    <section id="cases" ref={reveal.containerRef} className="w-full px-3 py-16 md:px-5 md:py-24">
      <div className="mb-8 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div style={reveal.getAnimStyle(0)}>
          <Eyebrow>объекты</Eyebrow>
          <h2 className="mt-3 text-[clamp(2.4rem,7vw,6rem)] font-extrabold leading-[0.92] tracking-tighter">
            Полы, по которым
            <br />
            <span className="text-ink/35">ходят</span>{' '}
            <span className="font-display font-normal italic">каждый день</span>
          </h2>
        </div>
        <div className="flex gap-6 md:gap-10" style={reveal.getAnimStyle(1)}>
          {[
            { v: '340+', k: 'объектов' },
            { v: '48 000', k: 'м² залито' },
            { v: '0', k: 'рекламаций' },
          ].map((s) => (
            <div key={s.k}>
              <p className="text-2xl font-extrabold tracking-tighter tabular-nums md:text-4xl">{s.v}</p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-ink/45 md:text-[11px]">{s.k}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-1.5 md:grid-cols-3 md:gap-2">
        {cases.map((c, i) => (
          <article
            key={c.name}
            style={reveal.getAnimStyle(i + 2)}
            className="group relative aspect-[3/4] overflow-hidden rounded-2xl md:rounded-3xl"
          >
            <img
              src={c.img}
              alt={c.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 z-10 md:inset-x-6 md:bottom-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brass">{c.meta}</p>
              <h3 className="mt-1.5 text-xl font-extrabold leading-tight tracking-tight text-bone md:text-2xl">
                {c.name}
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {[c.area, c.days, `модель «${c.model}»`].map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-bone/15 px-3 py-1.5 text-[10px] font-bold text-bone backdrop-blur-xl md:text-[11px]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div
        className="relative mt-1.5 aspect-[16/10] overflow-hidden rounded-2xl md:mt-2 md:aspect-[21/7] md:rounded-3xl"
        style={reveal.getAnimStyle(5)}
      >
        <video
          className="h-full w-full object-cover"
          src={VIDEO_DARK}
          poster={DARK_FLOOR}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
        <span className="pointer-events-none absolute inset-0 bg-ink/45" />
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center">
          <p className="max-w-2xl text-[clamp(1.3rem,3.4vw,2.8rem)] font-extrabold leading-[1.05] tracking-tight text-bone">
            Терраццо переживёт ремонт, арендатора
            <br className="hidden md:block" /> и{' '}
            <span className="font-display font-normal italic text-brass">моду</span>
          </p>
          <p className="mt-3 max-w-lg text-[12px] font-medium text-bone/60 md:text-sm">
            Венецианцы заливали такие полы 500 лет назад. Часть из них до сих пор в работе — их просто
            переполировывают раз в поколение.
          </p>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 9 — FAQ
 * ------------------------------------------------------------------ */
function Faq() {
  const reveal = useStaggeredReveal(0.08)
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" ref={reveal.containerRef} className="w-full bg-sand px-3 py-16 md:px-5 md:py-24">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
        <div style={reveal.getAnimStyle(0)}>
          <Eyebrow>вопросы</Eyebrow>
          <h2 className="mt-3 text-[clamp(2.4rem,7vw,5rem)] font-extrabold leading-[0.92] tracking-tighter">
            Спрашивают
            <br />
            <span className="font-display font-normal italic text-ink/40">честно</span>
          </h2>
          <div className="mt-6 hidden overflow-hidden rounded-2xl md:block">
            <img src={SC_DETAIL} alt="Деталь пола терраццо" loading="lazy" className="w-full object-cover" />
          </div>
        </div>

        <div className="flex flex-col" style={reveal.getAnimStyle(1)}>
          {faq.map((f, i) => {
            const on = open === i
            return (
              <div key={f.q} className="border-b border-ink/10 first:border-t">
                <button
                  onClick={() => setOpen(on ? null : i)}
                  className="flex w-full items-start justify-between gap-5 py-5 text-left md:py-6"
                >
                  <span className="text-base font-extrabold leading-snug tracking-tight md:text-xl">{f.q}</span>
                  <span
                    className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300 md:h-9 md:w-9 ${
                      on ? 'rotate-45 border-ink bg-ink text-bone' : 'border-ink/25 text-ink'
                    }`}
                  >
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ maxHeight: on ? 300 : 0, opacity: on ? 1 : 0 }}
                >
                  <p className="max-w-2xl pb-6 pr-6 text-[13px] font-medium leading-relaxed text-ink/60 md:pr-10 md:text-[15px]">
                    {f.a}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  СЕКЦИЯ 10 — ЗАЯВКА
 * ------------------------------------------------------------------ */
function LeadForm({ prefill, formRef }: { prefill: string; formRef: RefObject<HTMLElement | null> }) {
  const reveal = useStaggeredReveal(0.08)
  const [sent, setSent] = useState(false)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [agree, setAgree] = useState(true)

  useEffect(() => {
    if (prefill) setComment(prefill)
  }, [prefill])

  const valid = name.trim().length > 1 && phone.replace(/\D/g, '').length >= 10 && agree

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!valid) return
    // TODO: подключите отправку заявки в CRM / Telegram-бота / на почту:
    // fetch('https://ваш-эндпоинт', { method: 'POST', body: JSON.stringify({ name, phone, comment }) })
    setSent(true)
  }

  return (
    <section
      id="contact"
      ref={(el) => {
        formRef.current = el
        reveal.containerRef.current = el
      }}
      className="w-full px-3 py-16 md:px-5 md:py-24"
    >
      <div className="relative overflow-hidden rounded-2xl bg-ink md:rounded-[32px]">
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{ backgroundImage: `url(${TX_AURORA})`, backgroundSize: 'cover' }}
        />
        <div className="relative z-10 grid grid-cols-1 gap-8 p-6 md:grid-cols-2 md:gap-12 md:p-12">
          <div style={reveal.getAnimStyle(0)}>
            <Eyebrow light>бесплатно и без обязательств</Eyebrow>
            <h2 className="mt-4 text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold leading-[0.94] tracking-tighter text-bone">
              Покажем ваш пол
              <br />
              <span className="text-bone/35">за</span>{' '}
              <span className="font-display font-normal italic text-brass">24 часа</span>
            </h2>
            <p className="mt-5 max-w-md text-sm font-medium leading-relaxed text-bone/60">
              Оставьте номер — приедем на замер в удобное время, снимем геометрию и освещение, а завтра
              пришлём 3D-визуализацию вашего помещения с выбранной рецептурой и точную смету.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              {[
                'Выезд инженера и замер — 0 ₽',
                '3D-визуализация вашей комнаты — 0 ₽',
                'Образец 20×20 см с вашей рецептурой — 0 ₽ от 25 м²',
              ].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brass">
                    <Check stroke="#fff" />
                  </span>
                  <span className="text-[13px] font-semibold text-bone/85 md:text-sm">{t}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              <a href={CONTACT.phoneHref} className="text-lg font-extrabold tabular-nums text-bone md:text-2xl">
                {CONTACT.phone}
              </a>
              <a href={CONTACT.telegram} className="font-bold text-brass hover:underline">
                Telegram
              </a>
              <a href={CONTACT.whatsapp} className="font-bold text-brass hover:underline">
                WhatsApp
              </a>
            </div>
          </div>

          <div style={reveal.getAnimStyle(1)}>
            {sent ? (
              <div className="flex h-full min-h-[340px] flex-col items-center justify-center rounded-2xl bg-bone p-8 text-center md:rounded-3xl">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-brass">
                  <svg width="26" height="21" viewBox="0 0 11 9" fill="none">
                    <path
                      d="M1 4.5 4 7.5 10 1.5"
                      stroke="#fff"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h3 className="mt-6 text-2xl font-extrabold tracking-tight md:text-3xl">Заявка принята</h3>
                <p className="mt-3 max-w-xs text-sm font-medium text-ink/60">
                  Инженер свяжется в течение 20 минут в рабочее время. Если торопитесь — звоните напрямую.
                </p>
                <a href={CONTACT.phoneHref} className="mt-4 text-lg font-extrabold tabular-nums">
                  {CONTACT.phone}
                </a>
              </div>
            ) : (
              <form onSubmit={submit} className="rounded-2xl bg-bone p-5 md:rounded-3xl md:p-7">
                <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                  Как к вам обращаться
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Имя"
                  className="mb-5 w-full rounded-xl border border-ink/12 bg-white px-4 py-3.5 text-sm font-semibold outline-none transition-colors focus:border-ink"
                />

                <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                  Телефон
                </label>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  inputMode="tel"
                  placeholder="+7 (___) ___-__-__"
                  className="mb-5 w-full rounded-xl border border-ink/12 bg-white px-4 py-3.5 text-sm font-semibold tabular-nums outline-none transition-colors focus:border-ink"
                />

                <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">
                  Объект и пожелания
                </label>
                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                  placeholder="Квартира 74 м², хочу светлый пол как в Pinterest"
                  className="mb-5 w-full resize-none rounded-xl border border-ink/12 bg-white px-4 py-3.5 text-sm font-semibold outline-none transition-colors focus:border-ink"
                />

                <button type="button" onClick={() => setAgree((v) => !v)} className="mb-5 flex items-start gap-3 text-left">
                  <span
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                      agree ? 'border-ink bg-ink' : 'border-ink/25'
                    }`}
                  >
                    {agree && <Check />}
                  </span>
                  <span className="text-[11px] font-medium leading-relaxed text-ink/50">
                    Согласен на обработку персональных данных и получение ответа по указанным контактам
                  </span>
                </button>

                <button
                  type="submit"
                  disabled={!valid}
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-sm font-bold text-bone transition-all duration-300 enabled:hover:scale-[1.02] enabled:hover:bg-brass disabled:cursor-not-allowed disabled:opacity-35 md:text-base"
                >
                  Записаться на бесплатный замер
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-current transition-transform duration-300 group-enabled:group-hover:rotate-45">
                    <Arrow className="-rotate-45" />
                  </span>
                </button>

                <p className="mt-3 text-center text-[11px] font-medium text-ink/40">
                  Отвечаем за 20 минут · Не передаём номер третьим лицам
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ *
 *  ПОДВАЛ
 * ------------------------------------------------------------------ */
function Footer() {
  return (
    <footer className="w-full border-t border-ink/10 px-3 pb-8 pt-12 md:px-5 md:pb-10 md:pt-16">
      <div className="flex flex-col gap-10 md:flex-row md:justify-between">
        <div>
          <div className="flex flex-col leading-none">
            <span className="text-3xl font-extrabold uppercase tracking-tight md:text-5xl">Терраццо</span>
            <span className="-mt-1.5 text-3xl font-extrabold uppercase tracking-tight text-ink/30 md:-mt-2.5 md:text-5xl">
              Сфера
            </span>
          </div>
          <p className="mt-4 max-w-xs text-[13px] font-medium leading-relaxed text-ink/50">
            Монолитные бесшовные полы terrazzo под ключ. Собственная лаборатория рецептур и бригады
            с допуском на объекты класса А.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 md:gap-16">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/35">Разделы</p>
            <div className="flex flex-col gap-2">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className="text-sm font-semibold text-ink/70 hover:text-ink">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/35">Контакты</p>
            <a href={CONTACT.phoneHref} className="block text-lg font-extrabold tabular-nums">
              {CONTACT.phone}
            </a>
            <a href={`mailto:${CONTACT.email}`} className="mt-1 block text-sm font-semibold text-ink/70">
              {CONTACT.email}
            </a>
            <p className="mt-3 max-w-[220px] text-[13px] font-medium text-ink/50">{CONTACT.address}</p>
            <p className="mt-1 text-[13px] font-medium text-ink/50">{CONTACT.hours}</p>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-2 border-t border-ink/10 pt-6 text-[11px] font-medium text-ink/35 md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} Терраццо Сфера. Не является публичной офертой.</span>
        <span>Визуалы созданы в Higgsfield · Nano Banana Pro и Kling 3.0</span>
      </div>
    </footer>
  )
}

/* ------------------------------------------------------------------ *
 *  APP
 * ------------------------------------------------------------------ */
export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [prefill, setPrefill] = useState('')
  const formRef = useRef<HTMLElement | null>(null)

  const scrollToForm = useCallback((text?: string) => {
    if (text) setPrefill(text)
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <div className="bg-bone">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Navbar onCta={() => scrollToForm()} />
      <Hero onCta={() => scrollToForm()} />
      <Marquee />
      <Catalog
        onPick={(m) => scrollToForm(`Интересует модель «${m.name}» (${m.latin}), от ${money(m.price)} ₽/м²`)}
      />
      <Why />
      <Applications />
      <Tech />
      <Calculator onSubmit={(s) => scrollToForm(s)} />
      <Offers onCta={() => scrollToForm()} />
      <Cases />
      <Faq />
      <LeadForm prefill={prefill} formRef={formRef} />
      <Footer />
    </div>
  )
}
