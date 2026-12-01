import{j as e,r as l,f as u}from"./CompositionRingCard-CA0V04gv.js";import{i as b,c as h,k as g}from"./catalog-Djbr9Rba.js";import{K as P}from"./KpiPreview-C_DUAtoe.js";import{T as k}from"./TrendPairCard-Ln1atrap.js";import{t as N,a as T}from"./demo-data-CMBV7UI4.js";import{t as v,c as m}from"./index-KAx5rXeL.js";import{A as w}from"./focus-D1mJmXAD.js";import{d as S}from"./appearance-DOHfyesy.js";import{P as K,p as D}from"./demo-data-B3PsGmIr.js";import"./kpi-BBkNRRD1.js";import"./format-4mz_39qM.js";import"./BarChart-XMmZjp0i.js";import"./RechartsWrapper-s0UDGM91.js";import"./CartesianChart-jzEKr5lF.js";import"./CategoricalChart-PYnaUCJ4.js";import"./YAxis-BbUZbsX_.js";import"./Bar-DXzznK0t.js";import"./ActiveShapeUtils-Bi6NSPty.js";import"./tooltipContext-BuZrBiaU.js";import"./SetGraphicalItem-BGz1EkGG.js";import"./getZIndexFromUnknown-U2OwA-dh.js";import"./useEffectiveDataKey-C9fBcB7W.js";import"./omit-B6c4J6bf.js";import"./AreaChart-52AfDswT.js";import"./Area-BMtmNf5N.js";import"./ActivePoints-Bd4rfzKP.js";import"./Dot-C1Gc2BwT.js";import"./getRadiusAndStrokeWidthFromDot-C6eR0Dj4.js";import"./ScatterChart-CSbP7xtF.js";import"./ReferenceLine-Cl2qDbDD.js";import"./ReferenceDot-kM7NWsbU.js";import"./demo-data-YduZNUAI.js";import"./line-YM6h8-Pl.js";import"./shared-DrjoWqtZ.js";import"./CartesianGrid-CmzZhEcO.js";import"./ComposedChart-ErdWHOk7.js";import"./LineChart-CrpjgHkw.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./area-DEpMcaeK.js";import"./focus-CqdQUknc.js";import"./bar-Due-bIyD.js";const E=`// Карточки с числами на рабочем столе: S 250 на 250 (variant trend), XS 250 на 120 (variant compact),
// две карточки XS с зазором 10 занимают одну ячейку S
import type { CSSProperties } from 'react';
import { KpiCard, kpiLinearPace, kpiUnits, type KpiCardProps } from '@chart-lab/charts/kpi';
import type { ThemeName } from '@chart-lab/charts/theme';

type Kpi = Omit<KpiCardProps, 'theme' | 'variant'>;

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя'];
const expenses = [61, 60, 62, 59, 58, 57, 56, 57, 55, 55, 52].map((value, i) => ({ label: months[i], value }));
// Темп плана на дату отчёта: сколько нужно было выполнить к этому дню
const reportDate = new Date('2026-11-25');

const headcount: Kpi = {
  title: 'Плановая численность',
  subtitle: 'на 01.01.2027',
  value: 1318,
  unit: 'ПШЕ',
  note: '14 подразделений',
  accent: 'orchid',
  period: 'Месяц',
};
const effect: Kpi = {
  title: 'Финансовый эффект',
  subtitle: 'Заявка, план 2026',
  value: 740,
  unit: kpiUnits.rubMln,
  compare: { base: 650, label: 'к БП 2026' },
  better: 'up',
  accent: 'blue',
  period: 'Месяц',
};
const itCosts: Kpi = {
  title: 'Расходы на ИТ',
  subtitle: 'Ноябрь 2026',
  value: 52,
  unit: kpiUnits.rubMln,
  compare: { base: 55, label: 'к октябрю' },
  better: 'down',
  series: expenses,
  accent: 'malachite',
  toneColor: true,
  period: 'Месяц',
};
const confirmed: Kpi = {
  title: 'Подтверждённый эффект',
  subtitle: 'Заявка, план 2026',
  value: 650,
  unit: kpiUnits.rubMln,
  plan: 700,
  expected: kpiLinearPace('2026-01-01', '2026-12-31', reportDate),
  accent: 'electric-blue',
  period: 'Месяц',
};

const desk: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 250px)', gridAutoRows: 250, gap: 10 };
const pair: CSSProperties = { display: 'grid', gridTemplateRows: '120px 120px', gap: 10 };

export function KpiDesk({ theme }: { theme: ThemeName }) {
  return (
    <div style={desk}>
      <div style={pair}>
        <KpiCard theme={theme} variant="compact" {...headcount} />
        <KpiCard theme={theme} variant="compact" {...effect} />
      </div>
      <KpiCard theme={theme} {...itCosts} />
      <KpiCard theme={theme} {...confirmed} />
      <div style={pair}>
        <KpiCard theme={theme} variant="compact" {...itCosts} />
        <KpiCard theme={theme} variant="compact" {...confirmed} />
      </div>
    </div>
  );
}
`,A=`// Сравнение двух рядов по дням: значение за выбранный день и изменение с первого дня.
// Наведение выбирает день, щелчок закрепляет. Размер: s 250 на 250, m 510 на 250, l 510 на 510
import type { ThemeName } from '@chart-lab/charts/theme';
import { TrendPairCard, type TrendPairData, type TrendPairPoint } from '../trend/TrendPairCard';

const retail = [54, 52.65, 51.84, 50.96, 51.37, 50.15, 48.81, 48.78, 49.31, 49.88, 50.89, 50.25, 50.52, 50.7, 49.63, 50.13, 51.25, 51.14, 50.43, 49.78, 48.79, 48.37, 49.56, 50.42, 51.08, 49.93, 50.82, 51.92, 52.98, 52.44, 52.23];
const business = [47, 45.95, 46.47, 45.78, 46.67, 47.73, 46.98, 46.66, 45.63, 44.63, 43.97, 44.62, 44.82, 44.38, 45.56, 45.65, 46.51, 47.29, 46.73, 47.37, 48.33, 48.86, 48.34, 48.42, 47.49, 48.04, 48.72, 48.99, 48.66, 49.1, 49.5];

const balances = {
  title: 'Остатки на счетах',
  shortTitle: 'Остатки',
  period: 'Октябрь',
  unit: 'млн ₽',
  series: [{ name: 'Розница' }, { name: 'Бизнес' }],
  // id периода стабильный и уникальный, первый период база сравнения, последний выбран сразу
  points: retail.map<TrendPairPoint>((value, i) => ({
    id: \`2026-10-\${String(i + 1).padStart(2, '0')}\`,
    label: \`\${i + 1}\\u00a0окт\`,
    values: [value, business[i]],
  })),
} satisfies TrendPairData;

export function Balances({ theme }: { theme: ThemeName }) {
  return <TrendPairCard data={balances} size="m" theme={theme} />;
}
`,R=`// Отклонение накопленного эффекта от ровного темпа годового плана: выше нуля зелёным, ниже красным.
// Наведение выбирает месяц, щелчок закрепляет. Размер: s 250 на 250, m 510 на 250, l 510 на 510
import type { ThemeName } from '@chart-lab/charts/theme';
import { PaceAreaCard, type PaceAreaData } from '../area/AreaPlanCard';

// Факт по месяцам, у декабря его ещё нет
const actual = [64, 60, 55, 47, 50, 52, 48, 61, 69, 72, 74, null];

const effect = {
  title: 'Эффект к плану',
  year: 2026,
  currentMonth: 11,
  unit: 'млн ₽',
  annualPlan: 700,
  periods: actual.map((value, i) => ({ month: i + 1, actual: value })),
} satisfies PaceAreaData;

export function EffectPace({ theme }: { theme: ThemeName }) {
  // wholeDeviation: отклонение целым числом
  return <PaceAreaCard data={effect} size="m" theme={theme} wholeDeviation />;
}
`,z=`// Факт по месяцам и общий план: текущий месяц ярким, план линией, у будущего месяца пустой столбец.
// Щелчок по столбцу выбирает месяц. Размер: s 250 на 250, m 510 на 250, l 510 на 510 с таблицей
import type { ThemeName } from '@chart-lab/charts/theme';
import { PeriodPlanCard, type PeriodPlanData } from '../period-plan/PeriodPlanCard';

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
// У декабря факта ещё нет
const actual = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, null];

const sales = {
  title: 'Продажи',
  rows: months.map((month, i) => ({ month, actual: actual[i] })),
  current: 'ноя',
  plan: 70,
  unit: 'млн ₽',
  year: 2026,
  better: 'up',
} satisfies PeriodPlanData;

export function SalesPlan({ theme }: { theme: ThemeName }) {
  return <PeriodPlanCard data={sales} size="m" theme={theme} />;
}
`,M=`// Факт столбцами и план линией по месяцам, текущий месяц жирным, будущее штриховкой
import { ComposedChart } from '@chart-lab/charts/composed';
import { chartColors, chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const actual = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, null];
const planned = [30, 32, 39, 36, 47, 50, 46, 60, 64, 61, 70, 74];
const sales = months.map((month, i) => ({ month, actual: actual[i], plan: planned[i] }));

export function SalesPlan({ theme }: { theme: ThemeName }) {
  const colors = chartColors(theme, true);
  const series = [
    { key: 'actual', label: 'Факт', color: colors.actual, kind: 'bar' as const },
    { key: 'plan', label: 'План', color: colors.plan, strokeColor: colors.planStroke, kind: 'line' as const },
  ];
  return (
    <ComposedChart
      title="Факт и план по месяцам"
      data={sales}
      categoryKey="month"
      series={series}
      currentIndex={10}
      barSize={15}
      legendPosition="bottom"
      tooltip={{ unit: 'млн ₽' }}
      height={186}
      chartTheme={chartThemes[theme]}
    />
  );
}
`,$=`// Кольцо с итогом в центре и подписями долей. Пять долей: четыре крупные и «Прочее».
// Размер: s 250 на 250, m 510 на 250
import type { ThemeName } from '@chart-lab/charts/theme';
import { CompositionRingCard } from '../composition/CompositionRingCard';
import type { CompositionData } from '../composition/data';

const expenses = {
  title: 'Расходы по статьям',
  shortTitle: 'Расходы',
  period: '2026',
  unit: 'млн ₽',
  previousTotal: 364,
  comparisonLabel: 'к 2025',
  items: [
    { id: 'payroll', name: 'Оплата труда', value: 179 },
    { id: 'it', name: 'ИТ', value: 90 },
    { id: 'rent', name: 'Аренда', value: 50 },
    { id: 'marketing', name: 'Маркетинг', value: 48 },
    { id: 'training', name: 'Обучение', value: 12 },
    { id: 'telecom', name: 'Связь', value: 9 },
    { id: 'travel', name: 'Командировки', value: 6 },
  ],
} satisfies CompositionData;

export function ExpensesRing({ theme }: { theme: ThemeName }) {
  return <CompositionRingCard data={expenses} size="m" theme={theme} />;
}
`,I=`// Полосы долей: пять частей своими цветами, наведение или щелчок выделяет долю, остальные бледнеют.
// Размер: s 250 на 250 одной полосой, m 510 на 250 со списком
import type { ThemeName } from '@chart-lab/charts/theme';
import { CompositionSharesCard } from '../composition/CompositionSharesCard';
import type { CompositionData } from '../composition/data';

const expenses = {
  title: 'Расходы по статьям',
  shortTitle: 'Расходы',
  period: '2026',
  unit: 'млн ₽',
  previousTotal: 364,
  comparisonLabel: 'к 2025',
  items: [
    { id: 'payroll', name: 'Оплата труда', value: 179 },
    { id: 'it', name: 'ИТ', value: 90 },
    { id: 'rent', name: 'Аренда', value: 50 },
    { id: 'marketing', name: 'Маркетинг', value: 48 },
    { id: 'training', name: 'Обучение', value: 12 },
    { id: 'telecom', name: 'Связь', value: 9 },
    { id: 'travel', name: 'Командировки', value: 6 },
  ],
} satisfies CompositionData;

export function ExpensesShares({ theme }: { theme: ThemeName }) {
  return <CompositionSharesCard data={expenses} size="m" theme={theme} />;
}
`,f=" ",C=250,d=10,y=["line","area","bar","pie","composed"],O=g.filter(t=>!y.includes(t));function U({kind:t,settings:r}){const a=l.useRef(null),[i,n]=l.useState(!1);return l.useEffect(()=>{if(!a.current||typeof IntersectionObserver>"u"){n(!0);return}const s=new IntersectionObserver(([o])=>{o.isIntersecting&&(n(!0),s.disconnect())},{rootMargin:"160px"});return s.observe(a.current),()=>s.disconnect()},[]),e.jsx("div",{className:"preview-canvas",ref:a,style:{height:r.height},children:i&&e.jsx(l.Suspense,{fallback:e.jsx("span",{role:"status",children:"Загрузка графика…"}),children:h[t].render(r)})})}const X="var(--data-blue, #199AF0)";function F({width:t,title:r,children:a}){return e.jsxs("article",{className:"vitrina-frame",style:{width:t,background:`radial-gradient(120% 90% at 100% 100%, color-mix(in oklab, ${X} 9%, transparent) 0%, transparent 62%), var(--surface-transparent-card, var(--surface))`},children:[e.jsx("div",{className:"vitrina-frame-title",children:r}),e.jsx("div",{style:{marginTop:8},children:a})]})}function L({text:t,name:r}){const[a,i]=l.useState(!1);l.useEffect(()=>{if(!a)return;const s=window.setTimeout(()=>i(!1),1600);return()=>window.clearTimeout(s)},[a]);const n=async()=>{let s=!0;try{await navigator.clipboard.writeText(t)}catch{const o=document.createElement("textarea");o.value=t,o.setAttribute("readonly",""),o.style.position="fixed",o.style.opacity="0",document.body.append(o),o.select(),s=document.execCommand("copy"),o.remove()}s&&i(!0)};return e.jsxs("button",{type:"button",className:"vitrina-tune vitrina-copy",onClick:n,"aria-label":a?"Скопировано":"Скопировать пример: "+r,"aria-live":"polite",children:[e.jsx("span",{"aria-hidden":a,children:"Скопировать пример"}),e.jsx("span",{"aria-hidden":!a,children:"Скопировано"})]})}function W({item:t,size:r,openLab:a}){const i=t.tune.startsWith("#");return e.jsxs("div",{className:"vitrina-item"+(t.full?" full":""),role:"group","aria-label":t.name,children:[t.card(r),e.jsxs("div",{className:"vitrina-meta",children:[e.jsxs("div",{className:"vitrina-actions",children:[e.jsx("span",{className:"vitrina-scope",children:t.whole?"Карточка целиком":"График"}),e.jsx(L,{text:B(t.example),name:t.name}),i?e.jsx("a",{className:"vitrina-tune",href:t.tune,"aria-label":"Настроить: "+t.name,children:"Настроить"}):e.jsx("button",{type:"button",className:"vitrina-tune",onClick:()=>a(t.tune),"aria-label":"Настроить: "+t.name,children:"Настроить"})]}),e.jsx("code",{className:"vitrina-code",children:t.code(r).split(/ (?=[a-zA-Z]+(?:=|\s*\/>))/).map((n,s)=>e.jsxs(l.Fragment,{children:[s>0&&" ",e.jsx("span",{children:n})]},s))})]})]})}const B=t=>t.replaceAll("from '../","from './src/");function V({theme:t}){const r=(a,i)=>e.jsx(P,{kind:a,size:i,dataset:"original",theme:t});return e.jsxs("div",{className:"vitrina-kpi",children:[e.jsxs("div",{className:"vitrina-kpi-pair",role:"group","aria-label":"Две карточки XS в ячейке S",children:[r("number","xs"),r("delta","xs")]}),r("spark","s"),r("progress","s"),e.jsxs("div",{className:"vitrina-kpi-pair",role:"group","aria-label":"Мини-график и план в двух карточках XS",children:[r("spark","xs"),r("progress","xs")]})]})}const Z=m.ring.Card,q=m.bars.Card,p=t=>({width:t==="m"?510:250,height:250});function G(t){return l.useMemo(()=>{const r={...b("composed"),theme:t,height:186,cardWidth:"lab"};return[{key:"kpi",name:"Карточки с числами",whole:!0,code:()=>'<KpiCard theme={theme} title="Расходы на ИТ" value={52} unit={kpiUnits.rubMln} series={expenses} />',example:E,tune:"#templates-kpi",full:!0,card:()=>e.jsx(V,{theme:t})},{key:"line",name:v.title,whole:!0,code:a=>`<TrendPairCard data={balances} size="${a}" theme={theme} />`,example:A,tune:v.href,card:a=>e.jsx(k,{data:N.balances,size:a,theme:t,motion:T()})},{key:"area",name:"Отклонение от темпа",whole:!0,code:a=>`<PaceAreaCard data={effect} size="${a}" theme={theme} wholeDeviation />`,example:R,tune:"#templates-area",card:a=>e.jsx(w,{variant:"pace",scenario:"ok",size:a,theme:t,appearance:S})},{key:"bars",name:"Факт по месяцам и общий план",whole:!0,code:a=>`<PeriodPlanCard data={sales} size="${a}" theme={theme} />`,example:z,tune:"#templates-period-plan",card:a=>e.jsx(K,{data:D.sales,size:a,theme:t})},{key:"combo",name:"Линия и столбцы",code:()=>'<ComposedChart title="Факт и план по месяцам" data={sales} categoryKey="month" series={series} currentIndex={10} />',example:M,tune:"composed",card:a=>e.jsx(F,{width:p(a).width,title:a==="m"?"Факт и план по месяцам":"Факт и план",children:e.jsx(l.Suspense,{fallback:e.jsx("div",{style:{height:186}}),children:h.composed.render(r)})})},{key:"ring",name:m.ring.title,whole:!0,code:a=>`<CompositionRingCard data={expenses} size="${a}" theme={theme} />`,example:$,tune:m.ring.href,card:a=>e.jsx(l.Suspense,{fallback:e.jsx("div",{style:p(a)}),children:e.jsx(Z,{data:u.expenses,size:a,theme:t})})},{key:"shares",name:m.bars.title,whole:!0,code:a=>`<CompositionSharesCard data={expenses} size="${a}" theme={theme} />`,example:I,tune:m.bars.href,card:a=>e.jsx(l.Suspense,{fallback:e.jsx("div",{style:p(a)}),children:e.jsx(q,{data:u.expenses,size:a,theme:t})})}]},[t])}function H(){const t=l.useRef(null),[r,a]=l.useState(4);return l.useLayoutEffect(()=>{const i=t.current;if(!i)return;const n=()=>{const o=Math.floor((i.clientWidth+d)/(C+d));a(o>=4?4:o>=2?2:1)};if(n(),typeof ResizeObserver>"u")return;const s=new ResizeObserver(n);return s.observe(i),()=>s.disconnect()},[]),[t,r]}function x({kind:t,theme:r,openLab:a}){const i=h[t],n={...b(t),theme:r,height:218};return e.jsxs("article",{className:"vitrina-panel","aria-labelledby":"preview-"+t,children:[e.jsxs("header",{children:[e.jsx("h3",{id:"preview-"+t,children:i.label}),e.jsx("button",{type:"button",className:"vitrina-tune",onClick:()=>a(t),"aria-label":"Настроить график «"+i.label+"»",children:"Настроить"})]}),e.jsx(U,{kind:t,settings:n})]})}function Ie({theme:t,openLab:r}){const a=G(t),[i,n]=H(),s=n>1,o=s?"m":"s",j={"--vitrina-cols":n,"--vitrina-width":n>1?n*C+(n-1)*d+"px":"100%"};return e.jsxs("div",{ref:i,className:"vitrina"+(s?"":" narrow")+(t==="dark"?" dark":""),style:j,children:[e.jsxs("section",{className:"vitrina-section","aria-labelledby":"vitrina-cards",children:[e.jsxs("h2",{id:"vitrina-cards",children:["Карточки для",f,"дашбордов"]}),e.jsx("div",{className:"vitrina-grid",children:a.map(c=>e.jsx(W,{item:c,size:o,openLab:r},c.key))})]}),e.jsxs("section",{className:"vitrina-section","aria-labelledby":"vitrina-plain",children:[e.jsx("h2",{id:"vitrina-plain",children:"Простые графики Recharts"}),e.jsx("div",{className:"vitrina-panels",children:y.map(c=>e.jsx(x,{kind:c,theme:t,openLab:r},c))})]}),e.jsxs("section",{className:"vitrina-section","aria-labelledby":"vitrina-soon",children:[e.jsxs("h2",{id:"vitrina-soon",children:["Скоро в",f,"нашем виде"]}),e.jsx("div",{className:"vitrina-panels",children:O.map(c=>e.jsx(x,{kind:c,theme:t,openLab:r},c))})]})]})}export{Ie as Showcase};
