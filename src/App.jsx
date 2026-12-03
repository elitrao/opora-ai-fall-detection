import { useEffect, useMemo, useState } from "react";
import { baseline, competitors, formatMoney, kindLabels, sources } from "./marketData.js";

const text = {
  ru: {
    chapters: ["Объём рынка", "Целевая аудитория", "Канва проекта", "Конкуренты"],
    cover: ["Рынок, где", "скорость помощи — продукт.", "ИИ для обнаружения падений в учреждениях долговременного ухода", "ВНУТРЕННЯЯ СТРАТЕГИЯ · ЕС 2026"],
    pressure: ["01 / ДАВЛЕНИЕ РЫНКА", "Спрос растёт. Ресурс ухода — нет.", [["99 млн", "жителей ЕС 65+", "22% населения · 2025"], ["30,8 → 38,1 млн", "нуждаются в долговременном уходе", "2019 → 2050"], ["3,6 млн", "мест в учреждениях ухода", "ЕС · 2024"], ["+1,6 млн", "работников потребуется", "к 2050 для текущего покрытия"]], "Покупатель ищет не ещё один датчик. Ему нужен надёжный способ заметить событие между обходами — без увеличения штата."],
    audience: ["02 / ЦЕЛЕВАЯ АУДИТОРИЯ", "Кому нужна защита от падений", ["Пожилые люди 65+", "Люди, живущие одни", "Люди после инсульта, травм или операций", "Люди с нарушением равновесия и слабым зрением", "Домохозяйки и родственники, которые ухаживают за пожилыми", "Сиделки, соцработники и персонал домов ухода"], [["КТО ПОКУПАЕТ", "Родственники или учреждение ухода", "Оплачивают систему"], ["КТО ПОЛЬЗУЕТСЯ", "Пожилой человек и сиделка", "Получают помощь после падения"], ["КТО ПРИНИМАЕТ ТРЕВОГУ", "Родственник или сотрудник ухода", "Проверяет ситуацию и вызывает помощь"], ["КТО ВАЖЕН ДЛЯ ДОВЕРИЯ", "Семья и медицинский персонал", "Оценивают безопасность и приватность"]], "Первый фокус: пожилые люди, живущие одни, и их родственники."],
    sizing: ["03 / TAM · SAM · SOM", "Большой рынок. Узкий вход. Проверяемый SOM.", "TAM · пожилые пользователи и семьи", "SAM · люди с повышенным риском падения", "SOM · первые платные подписки", "99 млн жителей ЕС 65+ × семейная подписка", "18–32% — целевая доля пользователей с риском падения", "Первые 100–1 000 подписок через родственников и партнёров", "Год 1", "Год 3", "нижняя", "база", "верхняя", "Открыть модель"],
    competition: ["04 / КОНКУРЕНТЫ", "На рынке уже есть четыре типа решений.", [["Камеры с ИИ", "Nobi · Kepler · SafelyYou", "Распознают падение по видео", "Приватность и согласие на съёмку"], ["Радары без камеры", "Vayyar · QUMEA", "Работают в темноте и ванной", "Не показывают, что именно произошло"], ["Носимые устройства", "Apple Watch · CarePredict", "Работают вне комнаты", "Их нужно носить и заряжать"], ["Кнопки и датчики", "Nurse call · браслеты · коврики", "Привычны персоналу и семьям", "Человек должен сам нажать кнопку"]], "Позиция OPORA: обнаружить падение и подтвердить событие без постоянной передачи видео."],
    outcomes: ["05 / ЧТО ПОКАЗЫВАЮТ ЛИДЕРЫ", "Рынок покупает три результата.", [["01", "Быстрее помощь", "Vayyar: 316 датчиков в Эссексе; поставщик сообщает об отсутствии длительного пребывания на полу и госпитализаций из-за падений за 12 месяцев."], ["02", "Меньше шума", "Kepler: по данным поставщика — одна ложная тревога о падении на 148 комнато-дней."], ["03", "Раньше вмешательство", "QUMEA: профилактика и обнаружение; тендер на мониторинг до 2 400 мест."]], "Для OPORA недостаточно сказать «ИИ распознаёт падение». Нужно продавать измеримый процесс реакции.", "Заявления поставщиков не равны независимой клинической валидации."],
    business: ["06 / БИЗНЕС-МОДЕЛЬ", "Цена должна следовать за доказанным эффектом.", "8-недельный платный пилот · 10 комнат · теневой режим → подтверждённые тревоги → отчёт об эффекте", [["Оборудование и установка", "€300–1 500 / комната"], ["Программный мониторинг", "€25–90 / комната / месяц"], ["Платный пилот", "€1 000–5 000"], ["Интеграция и SLA", "отдельная корпоративная плата"]], ["Ложные тревоги / комната-неделя", "Медианное время реакции", "Длительное пребывание на полу", "Подтверждение сотрудником", "Стоимость мониторинга комнаты"], "Ценовые гипотезы из паспорта проекта — не прайс."],
    risks: ["07 / ОГРАНИЧЕНИЯ", "Самый большой риск — не модель. Это доверие к системе.", [["Конфиденциальность", "Камера в жилой комнате требует правового основания, оценки воздействия, уведомления и короткого хранения."], ["Точность", "Одна ложная тревога в неделю на комнату уже создаёт усталость от тревог."], ["Регулирование", "Медицинские заявления меняют границу MDR и AI Act. MVP описывает событие, а не диагноз."], ["Процесс", "Нужны подтверждение, эскалация и контроль состояния устройства."]], "Нет инцидента — видео не покидает комнату."],
    decision: ["08 / СТРАТЕГИЧЕСКОЕ РЕШЕНИЕ", "Не строить платформу. Доказать один workflow.", [["0–30 дней", "20 interviews · 1 facility type · buyer/DPO map · LOI"], ["31–60 дней", "CV baseline · room protocol · negative scenarios · DPIA draft"], ["61–90 дней", "10-room shadow pilot · assisted alerts · weekly safety review"]], ["≥90% sensitivity", "≤1 false alert / room-week", "≥80% staff acknowledgement", "LOI / paid pilot на 10+ комнат"], "GO — только если OPORA доказывает качество, privacy и response workflow одновременно."],
    ui: { data: "Данные и источники", sources: "Источники", competitors: "Конкуренты", model: "Модель", close: "Закрыть", fullscreen: "Полный экран", prev: "Назад", next: "Далее", beds: "Мест на комнату", price: "Цена за комнату в месяц", fit: "Доля подходящих комнат", rooms: "Контролируемые комнаты", tam: "Годовой TAM", sam: "Годовой SAM", first: "Первое предложение" },
  },
  en: {
    chapters: ["Context", "Market pressure", "Audience", "TAM / SAM / SOM", "Competition", "Product gap", "Economics", "Constraints", "Decision"],
    cover: ["A market where", "speed of help is the product.", "AI fall detection for residential long-term care", "INTERNAL STRATEGY · EU 2026"],
    pressure: ["01 / MARKET PRESSURE", "Demand grows. Care capacity does not.", [["99m", "EU residents aged 65+", "22% of population · 2025"], ["30.8 → 38.1m", "people needing LTC", "2019 → 2050"], ["3.6m", "residential LTC beds", "EU · 2024"], ["+1.6m", "LTC workers needed", "by 2050 to maintain coverage"]], "The buyer is not looking for another sensor. They need a reliable way to notice events between rounds — without adding staff."],
    audience: ["02 / AUDIENCE", "Start where the cost of a missed event is measurable.", ["Private care home / assisted living", "20–100 rooms", "5–20 rooms in the first pilot", "Existing nurse-call workflow", "Pilot without a national tender"], [["Buyer", "Owner / COO / Care Director", "Pays for safety, SLA and control"], ["Champion", "Quality / Safety lead", "Proves lower long lies and response time"], ["User", "Care worker", "Receives verified alerts"], ["Gatekeeper", "DPO / IT / Resident", "Determines camera and data acceptance"]], "Not MVP: hospitals, mass B2C and medical claims."],
    sizing: ["03 / TAM · SAM · SOM", "Large TAM. Narrow entry. Testable SOM.", "TAM · all residential LTC rooms", "SAM · ICP-fit rooms", "SOM · operating capacity", "3.6m beds ÷ 1.0–1.5 bed/room", "18–32% of rooms match the ICP — assumption", "3–5 pilots in year 1; rollout after conversion", "Year 1", "Year 3", "low", "base", "high", "Open model"],
    competition: ["04 / COMPETITIVE LANDSCAPE", "The category is proven. Detection alone is not the opening.", [["CV + verification", "Nobi · Kepler · SafelyYou", "Understand what happened", "Consent, camera acceptance, price"], ["Radar / ambient", "Vayyar · QUMEA", "Bathroom, darkness, privacy", "No visual context"], ["Wearables", "Apple Watch · CarePredict", "Works beyond the room", "Must be worn and charged"], ["Installed substitutes", "Nurse call · pendants · mats", "Familiar workflow", "Requires user action"]], "OPORA's moat: real-room data, a low false-alert rate, privacy-preserving verification and care-workflow integration."],
    outcomes: ["05 / WHAT LEADERS PROVE", "The market buys three outcomes.", [["01", "Faster help", "Vayyar: 316 sensors in Essex; vendor reports zero long lies and fall-related admissions over 12 months."], ["02", "Less noise", "Kepler: vendor QA — one false fall alarm per 148 room-days."], ["03", "Earlier intervention", "QUMEA: prevention + detection; tender to monitor up to 2,400 beds."]], "For OPORA, “AI detects falls” is not enough. The product is a measurable response workflow.", "Vendor claims are not independent clinical validation."],
    business: ["06 / BUSINESS MODEL", "Price must follow proven impact.", "8-week paid pilot · 10 rooms · shadow mode → assisted alerts → ROI report", [["Hardware + installation", "€300–1,500 / room"], ["Monitoring SaaS", "€25–90 / room / month"], ["Paid pilot", "€1,000–5,000"], ["Integration / SLA", "separate enterprise fee"]], ["False alerts / room-week", "Median response time", "Long lies", "Staff acknowledgement", "Cost per monitored room"], "Pricing hypotheses from the project passport — not a price list."],
    risks: ["07 / CONSTRAINTS", "The largest risk is not the model. It is trust in the system.", [["Privacy", "A camera in a resident room requires lawful basis, DPIA, notice and short retention."], ["Accuracy", "One false alert per room-week already creates alarm fatigue."], ["Regulation", "Medical claims change the MDR/AI Act boundary. The MVP describes an event, not a diagnosis."], ["Workflow", "Acknowledgement, escalation and device health are required."]], "No incident — no video leaves the room."],
    decision: ["08 / STRATEGIC DECISION", "Do not build a platform. Prove one workflow.", [["0–30 days", "20 interviews · 1 facility type · buyer/DPO map · LOI"], ["31–60 days", "CV baseline · room protocol · negative scenarios · DPIA draft"], ["61–90 days", "10-room shadow pilot · assisted alerts · weekly safety review"]], ["≥90% sensitivity", "≤1 false alert / room-week", "≥80% staff acknowledgement", "LOI / paid pilot for 10+ rooms"], "GO — only if OPORA proves quality, privacy and the response workflow together."],
    ui: { data: "Data & sources", sources: "Sources", competitors: "Competitors", model: "Model", close: "Close", fullscreen: "Fullscreen", prev: "Previous", next: "Next", beds: "Beds per room", price: "Price / room / month", fit: "ICP-fit share", rooms: "Monitored rooms", tam: "TAM ARR", sam: "SAM ARR", first: "First offer" },
  },
};

const locale = (lang) => lang === "ru" ? "ru-RU" : "en-GB";
const competitorUrls = Object.fromEntries(competitors.map((item) => [item.name, item.url]));

function Title({ content }) { return <div className="section-title"><p>{content[0]}</p><h2>{content[1]}</h2></div>; }

function Drawer({ open, close, lang, ui, values, setValues }) {
  const [tab, setTab] = useState("sources");
  const rooms = baseline.euBeds / values.bedPerRoom;
  const tam = rooms * values.monthlyPrice * 12;
  const sam = tam * values.samFit / 100;
  return <aside className={`drawer ${open ? "open" : ""}`} aria-hidden={!open}>
    <div className="drawer-head"><div><small>OPORA / EVIDENCE ROOM</small><h2>{ui.data}</h2></div><button onClick={close}>{ui.close}</button></div>
    <div className="drawer-tabs">{["sources", "competitors", "model"].map(k => <button key={k} className={tab === k ? "active" : ""} onClick={() => setTab(k)}>{ui[k]}</button>)}</div>
    <div className="drawer-body">
      {tab === "sources" && <div className="source-list">{sources.map(s => <a key={s.id} href={s.url} target="_blank" rel="noreferrer"><b className={s.kind}>{s.kind === "primary" ? "P" : "V"}</b><span><strong>{s.owner} · {s.title[lang]}</strong><small>{s.fact[lang]}</small></span><time>{s.year}</time></a>)}</div>}
      {tab === "competitors" && <div className="competitor-list">{competitors.map(c => <a key={c.name} href={c.url} target="_blank" rel="noreferrer"><div><strong>{c.name}</strong><small>{c.modality[lang]}</small></div><p>{c.proof[lang]}</p><i className={c.kind}>{kindLabels[lang][c.kind] || c.kind}</i></a>)}</div>}
      {tab === "model" && <div className="calculator">
        <label><span>{ui.beds}<b>{values.bedPerRoom.toFixed(1)}</b></span><input type="range" min="1" max="1.5" step="0.1" value={values.bedPerRoom} onChange={e => setValues(v => ({...v, bedPerRoom: Number(e.target.value)}))}/></label>
        <label><span>{ui.price}<b>€{values.monthlyPrice}</b></span><input type="range" min="25" max="90" value={values.monthlyPrice} onChange={e => setValues(v => ({...v, monthlyPrice: Number(e.target.value)}))}/></label>
        <label><span>{ui.fit}<b>{values.samFit}%</b></span><input type="range" min="18" max="32" value={values.samFit} onChange={e => setValues(v => ({...v, samFit: Number(e.target.value)}))}/></label>
        <div className="calc-results"><div><span>{ui.rooms}</span><strong>{Math.round(rooms).toLocaleString(locale(lang))}</strong></div><div><span>{ui.tam}</span><strong>{formatMoney(tam, locale(lang))}</strong></div><div><span>{ui.sam}</span><strong>{formatMoney(sam, locale(lang))}</strong></div></div>
        <p>A · {lang === "ru" ? "Параметры — сценарные входы; фактическая база Eurostat не меняется." : "Parameters are scenario inputs; the underlying Eurostat evidence remains unchanged."}</p>
      </div>}
    </div>
  </aside>;
}

export function App() {
  const queryLang = new URLSearchParams(location.search).get("lang");
  const [lang, setLang] = useState(queryLang || localStorage.getItem("opora-lang") || "ru");
  const [current, setCurrent] = useState(Math.max(0, Math.min(3, Number(location.hash.replace("#slide-", "")) - 1 || 0)));
  const [drawer, setDrawer] = useState(false);
  const [somYear, setSomYear] = useState("year1");
  const [values, setValues] = useState({ bedPerRoom: 1.2, monthlyPrice: 49, samFit: 25 });
  const t = text[lang === "en" ? "en" : "ru"];
  const l = lang === "en" ? "en" : "ru";
  const market = useMemo(() => {
    const calc = v => { const rooms = baseline.euBeds / v.bedPerRoom; const tam = rooms * v.monthlyPrice * 12; return { tam, sam: tam * v.samFit / 100 }; };
    return { low: calc(baseline.low), base: calc(baseline), high: calc(baseline.high) };
  }, []);

  useEffect(() => {
    document.documentElement.lang = l;
    document.title = `OPORA EU — ${t.chapters[current]}`;
    localStorage.setItem("opora-lang", l);
    history.replaceState(null, "", `${location.pathname}?lang=${l}#slide-${current + 1}`);
  }, [l, current, t]);
  useEffect(() => {
    const keys = e => {
      if (drawer || e.target.closest("button,input,a")) return;
      if (["ArrowRight", "PageDown", " "].includes(e.key)) { e.preventDefault(); setCurrent(v => Math.min(3, v + 1)); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); setCurrent(v => Math.max(0, v - 1)); }
      if (e.key === "Home") setCurrent(0); if (e.key === "End") setCurrent(8);
    };
    addEventListener("keydown", keys); return () => removeEventListener("keydown", keys);
  }, [drawer]);
  const go = n => setCurrent(Math.max(0, Math.min(3, n)));
  const som = baseline.som[somYear];

  const slides = [
    <section className="slide cover" key="c"><div className="cover-top"><span>OPORA EU / 2026</span><span>{t.cover[3]}</span></div><div className="cover-main"><p>MARKET INTELLIGENCE</p><h1>{t.cover[0]}<br/><em>{t.cover[1]}</em></h1><h3>{t.cover[2]}</h3></div><div className="cover-metrics"><span>99M</span><span>3.6M</span><span>€0.72—3.89B</span></div><div className="cover-proof"><b>P</b>{l === "ru" ? "Факты — из первичных источников" : "Facts — from primary sources"}<b>A</b>{l === "ru" ? "Допущения показаны явно" : "Assumptions shown explicitly"}</div></section>,
    <section className="slide" key="p"><Title content={t.pressure}/><div className="metrics">{t.pressure[2].map((x,i)=><article key={x[1]} style={{"--delay":`${i*70}ms`}}><strong>{x[0]}</strong><span>{x[1]}</span><small>{x[2]}</small></article>)}</div><div className="statement"><b>→</b><p>{t.pressure[3]}</p></div><div className="citation">P · Eurostat 2026 · European Commission 2026 · OECD 2025</div></section>,
    <section className="slide" key="a"><Title content={t.audience}/><div className="simple-list"><ul>{t.audience[2].map(x=><li key={x}>{x}</li>)}</ul></div></section>,
    <section className="slide" key="s"><Title content={t.sizing}/><div className="sizing"><article><div><span>{t.sizing[2]}</span><strong>{formatMoney(market.low.tam, locale(l))}—{formatMoney(market.high.tam, locale(l))}</strong></div><div className="range"><i/><b/></div><p>{t.sizing[5]}</p></article><article><div><span>{t.sizing[3]}</span><strong>{formatMoney(market.low.sam, locale(l))}—{formatMoney(market.high.sam, locale(l))}</strong></div><div className="range sam"><i/><b/></div><p>{t.sizing[6]}</p></article><article><div><span>{t.sizing[4]}</span><div className="year"><button className={somYear==="year1"?"active":""} onClick={()=>setSomYear("year1")}>{t.sizing[8]}</button><button className={somYear==="year3"?"active":""} onClick={()=>setSomYear("year3")}>{t.sizing[9]}</button></div></div><div className="som">{som.map((x,i)=><div key={x.key}><span>{t.sizing[10+i]}</span><strong>{formatMoney(x.rooms*x.monthlyPrice*12,locale(l))}</strong><small>{x.facilities} домохозяйств · {x.rooms.toLocaleString(locale(l))} пользователей</small></div>)}</div><p>{t.sizing[7]}</p></article></div><button className="open-model" onClick={()=>setDrawer(true)}>{t.sizing[13]} →</button></section>,
    <section className="slide" key="comp"><Title content={t.competition}/><div className="matrix">{t.competition[2].map((x,i)=><article key={x[0]} className={i===0?"opora-zone":""}><span>0{i+1}</span><strong>{x[0]}</strong><b>{x[1].split(" · ").map((name,index)=><span key={name}>{index > 0 && " · "}<a href={competitorUrls[name]} target="_blank" rel="noreferrer">{name}<sup>↗</sup></a></span>)}</b><p>{x[2]}</p><small>{x[3]}</small></article>)}</div><div className="statement compact"><b>→</b><p>{t.competition[3]}</p></div></section>,
    <section className="slide" key="o"><Title content={t.outcomes}/><div className="outcomes">{t.outcomes[2].map(x=><article key={x[0]}><span>{x[0]}</span><div><h3>{x[1]}</h3><p>{x[2]}</p></div></article>)}</div><div className="opora-call"><b>OPORA</b><p>{t.outcomes[3]}</p><small>V · {t.outcomes[4]}</small></div></section>,
    <section className="slide" key="b"><Title content={t.business}/><div className="business"><article className="offer"><small>{t.ui.first}</small><h3>{t.business[2]}</h3><div>{t.business[4].map(x=><b key={x}>{x}</b>)}</div></article><div className="prices">{t.business[3].map(x=><div key={x[0]}><span>{x[0]}</span><strong>{x[1]}</strong></div>)}<p>A · {t.business[5]}</p></div></div></section>,
    <section className="slide" key="r"><Title content={t.risks}/><div className="risks">{t.risks[2].map((x,i)=><article key={x[0]}><span>0{i+1}</span><strong>{x[0]}</strong><p>{x[1]}</p></article>)}</div><div className="rule"><span>OPORA PRINCIPLE</span><strong>{t.risks[3]}</strong></div></section>,
    <section className="slide closing" key="d"><Title content={t.decision}/><div className="roadmap">{t.decision[2].map((x,i)=><article key={x[0]}><span>{x[0]}</span><i/><p>{x[1]}</p>{i<2&&<b>→</b>}</article>)}</div><div className="gates">{t.decision[3].map((x,i)=><div key={x}><span>{i+1}</span><p>{x}</p></div>)}</div><div className="verdict"><span>DECISION GATE</span><strong>{t.decision[4]}</strong></div></section>
  ];

  const canvasSlide = <section className="slide" key="canvas"><Title content={["03 / КАНВА ПРОЕКТА", "OPORA: система раннего обнаружения падений"]}/><div className="canvas-grid"><article><span>ПРОБЛЕМА</span><p>Падение может остаться незамеченным между обходами. Кнопка вызова недоступна, персонала мало, ложные тревоги перегружают смену.</p></article><article><span>КЛИЕНТ</span><p>Частные учреждения ухода и сопровождаемого проживания на 20–100 комнат; руководитель ухода, качества или безопасности.</p></article><article><span>РЕШЕНИЕ</span><p>Локальный ИИ анализирует положение человека, подтверждает событие и передаёт тревогу сотруднику через существующий процесс вызова.</p></article><article><span>ЦЕННОСТЬ</span><p>Быстрее заметить падение, сократить время до помощи, снизить ручные обходы и не отправлять видео в облако без инцидента.</p></article><article><span>КАНАЛ</span><p>Платный пилот на 5–20 комнат через партнёра по уходу, интегратора систем вызова или сеть учреждений.</p></article><article><span>МЕТРИКИ</span><p>Чувствительность ≥90%; не более одной ложной тревоги в неделю на комнату; подтверждение тревоги персоналом ≥80%.</p></article><article className="canvas-wide"><span>ПЕРВЫЙ ШАГ</span><p>20 интервью → письмо о намерениях → 8-недельный пилот на 10 комнат → отчёт по времени реакции и ложным тревогам.</p></article></div></section>;
  const deckSlides = [slides[3], slides[2], canvasSlide, slides[4]];

  return <main className="deck">
    <header><button className="brand" onClick={()=>go(0)}><span>O</span><b>OPORA<small>EU</small></b></button><div className="chapter"><span>{String(current+1).padStart(2,"0")}</span><p>{t.chapters[current]}</p></div><div className="actions"><button onClick={()=>setDrawer(true)}>{t.ui.data}</button></div></header>
    <div className="stage">{deckSlides.map((slide,i)=><div key={i} className={`frame ${i===current?"active":i<current?"past":"future"}`} aria-hidden={i!==current}>{slide}</div>)}</div>
    <footer><nav>{deckSlides.map((_,i)=><button key={i} className={i===current?"active":""} onClick={()=>go(i)} aria-label={`${i+1}. ${t.chapters[i]}`}/>)}</nav><div className="progress"><span style={{width:`${(current+1)/deckSlides.length*100}%`}}/></div><div className="controls"><button onClick={()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}>{t.ui.fullscreen}</button><button onClick={()=>go(current-1)} disabled={current===0}>{t.ui.prev}</button><button onClick={()=>go(current+1)} disabled={current===3}>{t.ui.next}</button></div></footer>
    <Drawer open={drawer} close={()=>setDrawer(false)} lang={l} ui={t.ui} values={values} setValues={setValues}/>{drawer&&<button className="scrim" onClick={()=>setDrawer(false)} aria-label={t.ui.close}/>} 
  </main>;
}
