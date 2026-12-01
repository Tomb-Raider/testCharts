import{j as t,r as l,i as p,a as h,R as C,k}from"./index-BSH4dxLu.js";import{CardsPreview as j}from"./Cards-BcShxKc3.js";import{i as S,P as N}from"./line-CDTzJRxP.js";import{i as T,v as w}from"./area-BVgbjwIi.js";import{i as K,V as P,v as E}from"./shares-BNTSYNsX.js";import{B,d as u,C as F}from"./focus-CDExizgC.js";import"./modulepreload-polyfill-B5Qt9EMX.js";import"./format-BKlReDGV.js";import"./BarChart-N68O2hfb.js";import"./RechartsWrapper-D1vwGxu1.js";import"./CartesianChart-q_Lf96Ox.js";import"./CategoricalChart-Df5PyQMp.js";import"./YAxis-BWAo0p5g.js";import"./Bar-CJD3btHE.js";import"./ActiveShapeUtils-B7kXpYc7.js";import"./tooltipContext-C7SS1HEu.js";import"./SetGraphicalItem-DpK8uOE4.js";import"./getZIndexFromUnknown-B9KJKNaX.js";import"./useEffectiveDataKey-Jr5EZFWQ.js";import"./omit-DlDF0vM4.js";import"./AreaChart-Ww7v3zgg.js";import"./Area-D893tCTB.js";import"./ActivePoints-CICXavOk.js";import"./Dot-BvG-3B-f.js";import"./getRadiusAndStrokeWidthFromDot-BaCBMf1N.js";import"./ScatterChart-DiQlpYnm.js";import"./ReferenceLine-DmI67LL8.js";import"./ReferenceDot-DymYeEZD.js";import"./line-jHxBQkl0.js";import"./shared-BI12CwZr.js";import"./CartesianGrid-BboKdRQx.js";import"./ComposedChart-B2lor9o8.js";import"./LineChart-BwW5zRpK.js";import"./area-DZlbyy2w.js";import"./composition-ZtA0pGb5.js";import"./Treemap-ftzB-SPz.js";import"./Polygon-GMRoImPj.js";import"./bar-B2T0nMAN.js";const A=`// Карточки с числами на рабочем столе: ячейка 250 на 250, компактные по две в ячейке
import type { CSSProperties } from 'react';
import { KpiCard, kpiLinearPace, kpiUnits, type KpiCardProps } from '@chart-lab/charts/kpi';
import type { ThemeName } from '@chart-lab/charts/theme';

type Kpi = Omit<KpiCardProps, 'theme' | 'variant'>;

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя'];
const expenses = [61, 60, 62, 59, 58, 57, 56, 57, 55, 55, 52].map((value, i) => ({ label: months[i], value }));

const headcount: Kpi = {
  title: 'Плановая численность',
  subtitle: 'на 01.01.2027',
  value: 1318,
  unit: 'ПШЕ',
  accent: 'orchid',
};
const effect: Kpi = {
  title: 'Финансовый эффект',
  subtitle: 'Заявка, план 2026',
  value: 740,
  unit: kpiUnits.rubMln,
  compare: { base: 650, label: 'к БП 2026' },
  better: 'up',
  accent: 'blue',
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
  expected: kpiLinearPace('2026-01-01', '2026-12-31'),
  accent: 'electric-blue',
  period: 'Месяц',
};

const desk: CSSProperties = { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, 250px)', gridAutoRows: 250, gap: 10 };
const pair: CSSProperties = { display: 'grid', gridTemplateRows: '1fr 1fr', gap: 10 };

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
`,R=`// Два ряда по дням: после выбранного дня линии серые, наведение выбирает день
import { useState } from 'react';
import { LineChart } from '@chart-lab/charts/line';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const retail = [54, 52.7, 51.8, 51, 51.4, 50.1, 48.8, 48.8, 49.3, 49.9, 50.9, 50.3, 50.5, 50.7, 49.6, 50.1, 51.2, 51.1, 50.4, 49.8, 48.8, 48.4, 49.6, 50.4, 51.1, 49.9, 50.8, 51.9, 53, 52.4, 52.2];
const business = [47, 46, 46.5, 45.8, 46.7, 47.7, 47, 46.7, 45.6, 44.6, 44, 44.6, 44.8, 44.4, 45.6, 45.7, 46.5, 47.3, 46.7, 47.4, 48.3, 48.9, 48.3, 48.4, 47.5, 48, 48.7, 49, 48.7, 49.1, 49.5];
const balances = retail.map((value, i) => ({ day: \`\${i + 1} окт\`, retail: value, business: business[i] }));
const series = [
  { key: 'retail', label: 'Розница', color: 'var(--data-blue, #199AF0)' },
  { key: 'business', label: 'Бизнес', color: 'var(--data-orchid, #C46BFF)' },
];
const last = balances.length - 1;

export function Balances({ theme }: { theme: ThemeName }) {
  const [hover, setHover] = useState<number>();
  const [pinned, setPinned] = useState(last);
  return (
    <LineChart
      title="Остатки на счетах"
      data={balances}
      categoryKey="day"
      series={series}
      tail
      selectedIndex={hover ?? pinned}
      onHover={setHover}
      onSelect={(_row, i) => setPinned(i)}
      labelChip
      tickEvery={7}
      curve="linear"
      strokeWidth={2}
      glow={0.5}
      lineGlow={false}
      lastDot={false}
      grid={false}
      axes={{ yVisible: false }}
      tooltip={{ enabled: false }}
      height={190}
      chartTheme={chartThemes[theme]}
    />
  );
}
`,I=`// Отклонение накопленного эффекта от ровного темпа плана: выше нуля зелёным, ниже красным
import { useState } from 'react';
import { AreaChart } from '@chart-lab/charts/area';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
// Накоплено минус годовой план 700 ровным темпом, у декабря факта ещё нет
const gap = [5.7, 7.3, 4, -7.3, -15.7, -22, -32.3, -29.7, -19, -5.3, 10.3, null];
const effect = months.map((month, i) => ({ month, gap: gap[i] }));
const green = 'var(--data-green, #24B23E)';
const series = [{ key: 'gap', label: 'Отклонение от плана', color: green }];
const deviation = { positive: green, negative: 'var(--data-red, #FF3D51)' };
const current = 10;

export function EffectPace({ theme }: { theme: ThemeName }) {
  const [hover, setHover] = useState<number>();
  const [pinned, setPinned] = useState(current);
  return (
    <AreaChart
      title="Эффект к плану"
      data={effect}
      categoryKey="month"
      series={series}
      deviation={deviation}
      currentIndex={current}
      selectedIndex={hover ?? pinned}
      onHover={setHover}
      onSelect={setPinned}
      strokeWidth={2}
      opacity={0.5}
      height={190}
      chartTheme={chartThemes[theme]}
    />
  );
}
`,L=`// Столбцы «Фокус»: выбранный месяц ярким, остальные приглушённо, план линией,
// у будущего месяца пустой столбец штриховкой до плана
import { useState } from 'react';
import { BarChart, type BarTarget } from '@chart-lab/charts/bar';
import { chartColors, chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const actual = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, null];
const current = 10;
const plan: BarTarget = { value: 70, label: 'План', place: 'above', fallback: 'line' };
const sales = months.map((month, i) => ({
  month,
  actual: actual[i],
  future: i > current ? plan.value : null,
}));

export function SalesFocus({ theme }: { theme: ThemeName }) {
  const [selected, setSelected] = useState(current);
  const color = chartColors(theme, true).actual;
  const series = [
    { key: 'actual', label: 'Факт', color },
    { key: 'future', label: 'План', color },
  ];
  return (
    <BarChart
      title="Продажи"
      data={sales}
      categoryKey="month"
      series={series}
      focus="last"
      target={plan}
      selectedIndex={selected}
      onSelect={(_row, i) => setSelected(i)}
      currentIndex={current}
      mode="overlap"
      frontWidth={1}
      fills={{ future: 'hatch' }}
      labelChip
      corners="all"
      bandFill={64}
      radius={8}
      selectedGlow={0.35}
      grid={false}
      axes={{ yVisible: false }}
      tooltip={{ unit: 'млн ₽' }}
      height={186}
      chartTheme={chartThemes[theme]}
    />
  );
}
`,D=`// Факт столбцами и план линией по месяцам, текущий месяц жирным, будущее штриховкой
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
`,M=`// Кольцо из капсул с итогом в центре и долями списком. Пять долей: четыре крупные и «Прочее»
import { PieChart, type Slice } from '@chart-lab/charts/pie';

const expenses: Slice[] = [
  { name: 'Оплата труда', value: 179, color: 'var(--data-blue, #199AF0)' },
  { name: 'ИТ', value: 90, color: 'var(--data-orchid, #C46BFF)' },
  { name: 'Аренда', value: 50, color: 'var(--data-fuchsia-minor, #F391E2)' },
  { name: 'Маркетинг', value: 48, color: 'var(--data-spring, #93E006)' },
  { name: 'Обучение', value: 12, color: 'var(--data-arctic, #00AC7B)' },
  { name: 'Связь', value: 9, color: 'var(--data-blue-mild, #52BAFF)' },
  { name: 'Командировки', value: 6, color: 'var(--data-malachite-minor, #00DDE0)' },
];

// Цвета берутся из CSS-переменных темы SDDS, отдельная тема графику не нужна
export function ExpensesRing() {
  return (
    <PieChart
      title="Расходы по статьям"
      data={expenses}
      layout="caps"
      tone="soft"
      unit="млн ₽"
      cornerRadius={32}
      period="2026"
      shareOf="всех расходов"
      height={186}
    />
  );
}
`,W=`// Доли одной полосой: пять частей своими цветами, при наведении остальные бледнеют
import { useState } from 'react';
import { SharesBar, prepareShares } from '@chart-lab/charts/shares';
import { chartThemes, type ThemeName } from '@chart-lab/charts/theme';

const expenses = [
  { name: 'Оплата труда', value: 179 },
  { name: 'ИТ', value: 90 },
  { name: 'Аренда', value: 50 },
  { name: 'Маркетинг', value: 48 },
  { name: 'Обучение', value: 12 },
  { name: 'Связь', value: 9 },
  { name: 'Командировки', value: 6 },
];
// Четыре крупные статьи и «Прочее», проценты в сумме ровно 100
const parts = prepareShares(expenses, { maxParts: 5 });

export function ExpensesShares({ theme }: { theme: ThemeName }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <SharesBar
      title="Расходы по статьям"
      parts={parts}
      height={10}
      gap={3}
      radius={5}
      hit={6}
      activeKey={active}
      onActiveChange={setActive}
      chartTheme={chartThemes[theme]}
    />
  );
}
`,v=" ",b=250,d=10,x=["line","area","bar","pie","composed"],H=k.filter(e=>!x.includes(e));function O({kind:e,settings:r}){const a=l.useRef(null),[n,i]=l.useState(!1);return l.useEffect(()=>{if(!a.current||typeof IntersectionObserver>"u"){i(!0);return}const s=new IntersectionObserver(([o])=>{o.isIntersecting&&(i(!0),s.disconnect())},{rootMargin:"160px"});return s.observe(a.current),()=>s.disconnect()},[]),t.jsx("div",{className:"preview-canvas",ref:a,style:{height:r.height},children:n&&t.jsx(l.Suspense,{fallback:t.jsx("span",{role:"status",children:"Загрузка графика…"}),children:h[e].render(r)})})}const U=e=>({button:"beside",foot:"progress",plan:"above",labels:!1,current:"bold",theme:e,bandFill:64,radius:8,muted:.28,glow:.35,table:!1}),y=E.find(({key:e})=>e==="soft"),g={...y,def:"none"},$={...g,render:(e,r,a)=>y.render(e,!0,a)},z=w.find(({id:e})=>e==="pace").Card,V="var(--data-blue, #199AF0)";function _({width:e,title:r,children:a}){return t.jsxs("article",{className:"vitrina-frame",style:{width:e,background:`radial-gradient(120% 90% at 100% 100%, color-mix(in oklab, ${V} 9%, transparent) 0%, transparent 62%), var(--surface-transparent-card, var(--surface))`},children:[t.jsx("div",{className:"vitrina-frame-title",children:r}),t.jsx("div",{style:{marginTop:8},children:a})]})}function G({text:e,name:r}){const[a,n]=l.useState(!1);l.useEffect(()=>{if(!a)return;const s=window.setTimeout(()=>n(!1),1600);return()=>window.clearTimeout(s)},[a]);const i=async()=>{let s=!0;try{await navigator.clipboard.writeText(e)}catch{const o=document.createElement("textarea");o.value=e,o.setAttribute("readonly",""),o.style.position="fixed",o.style.opacity="0",document.body.append(o),o.select(),s=document.execCommand("copy"),o.remove()}s&&n(!0)};return t.jsxs("button",{type:"button",className:"vitrina-tune vitrina-copy",onClick:i,"aria-label":a?"Скопировано":"Скопировать пример: "+r,"aria-live":"polite",children:[t.jsx("span",{"aria-hidden":a,children:"Скопировать пример"}),t.jsx("span",{"aria-hidden":!a,children:"Скопировано"})]})}function Z({item:e,wide:r,openLab:a}){const n=e.tune.startsWith("#");return t.jsxs("div",{className:"vitrina-item"+(e.full?" full":""),role:"group","aria-label":e.name,children:[e.card(r),t.jsxs("div",{className:"vitrina-meta",children:[t.jsxs("div",{className:"vitrina-actions",children:[t.jsx("span",{className:"vitrina-scope",children:e.whole?"Карточка целиком":"График"}),t.jsx(G,{text:e.example,name:e.name}),n?t.jsx("a",{className:"vitrina-tune",href:e.tune,"aria-label":"Настроить: "+e.name,children:"Настроить"}):t.jsx("button",{type:"button",className:"vitrina-tune",onClick:()=>a(e.tune),"aria-label":"Настроить: "+e.name,children:"Настроить"})]}),t.jsx("code",{className:"vitrina-code",children:e.code.split(/ (?=[a-zA-Z]+=)/).map((i,s)=>t.jsxs(l.Fragment,{children:[s>0&&" ",t.jsx("span",{children:i})]},s))})]})]})}function q(e){return l.useMemo(()=>{const r=e==="dark"?" dark":"",a={...S,theme:e},n={...T,theme:e},i={...K,theme:e},s=U(e),o={...p("pie"),theme:e,donutTone:"soft"},m={...p("composed"),theme:e,height:186,cardWidth:"lab"};return[{key:"kpi",name:"Карточки с числами",whole:!0,code:'<KpiCard theme={theme} title="Расходы на ИТ" value={52} unit={kpiUnits.rubMln} series={expenses} />',example:A,tune:"#templates-kpi",full:!0,card:()=>t.jsx(j,{theme:e})},{key:"line",name:"Линия",code:'<LineChart title="Остатки на счетах" data={balances} categoryKey="day" series={series} tail />',example:R,tune:"#templates-line",card:c=>t.jsx("div",{className:"vitrina-card lv"+r,children:t.jsx(N,{look:a,wide:c})})},{key:"area",name:"Область",code:'<AreaChart title="Эффект к плану" data={effect} categoryKey="month" series={series} deviation={deviation} />',example:I,tune:"#templates-area",card:c=>t.jsx("div",{className:"vitrina-card av"+r,children:t.jsx(z,{look:n,slot:c?"m":"s"})})},{key:"bars",name:"Столбцы «Фокус»",code:'<BarChart title="Продажи" data={sales} categoryKey="month" series={series} focus="last" target={plan} />',example:L,tune:"#templates-bars",card:c=>c?t.jsx(B,{place:"right",look:s,data:u}):t.jsx(F,{place:"under",look:s,data:u})},{key:"combo",name:"Линия и столбцы",code:'<ComposedChart title="Факт и план по месяцам" data={sales} categoryKey="month" series={series} currentIndex={10} />',example:D,tune:"composed",card:c=>t.jsx(_,{width:c?510:250,title:c?"Факт и план по месяцам":"Факт и план",children:t.jsx(l.Suspense,{fallback:t.jsx("div",{style:{height:186}}),children:h.composed.render(m)})})},{key:"ring",name:"Кольцо",code:'<PieChart title="Расходы по статьям" data={expenses} layout="caps" tone="soft" unit="млн ₽" />',example:M,tune:"pie",card:c=>t.jsx(l.Suspense,{fallback:t.jsx("div",{style:{width:c?510:250,height:250}}),children:t.jsx(C,{width:c?510:250,settings:o})})},{key:"shares",name:"Доли",code:'<SharesBar title="Расходы по статьям" parts={parts} height={10} gap={3} />',example:W,tune:"#templates-shares",card:c=>t.jsx("div",{className:"vitrina-card sv"+r,children:t.jsx(P,{variant:c?$:g,look:i,compact:!0})})}]},[e])}function J(){const e=l.useRef(null),[r,a]=l.useState(4);return l.useLayoutEffect(()=>{const n=e.current;if(!n)return;const i=()=>{const o=Math.floor((n.clientWidth+d)/(b+d));a(o>=4?4:o>=2?2:1)};if(i(),typeof ResizeObserver>"u")return;const s=new ResizeObserver(i);return s.observe(n),()=>s.disconnect()},[]),[e,r]}function f({kind:e,theme:r,openLab:a}){const n=h[e],i={...p(e),theme:r,height:218};return t.jsxs("article",{className:"vitrina-panel","aria-labelledby":"preview-"+e,children:[t.jsxs("header",{children:[t.jsx("h3",{id:"preview-"+e,children:n.label}),t.jsx("button",{type:"button",className:"vitrina-tune",onClick:()=>a(e),"aria-label":"Настроить график «"+n.label+"»",children:"Настроить"})]}),t.jsx(O,{kind:e,settings:i})]})}function Ie({theme:e,openLab:r}){const a=q(e),[n,i]=J(),s=i>1,o={"--vitrina-cols":i,"--vitrina-width":i>1?i*b+(i-1)*d+"px":"100%"};return t.jsxs("div",{ref:n,className:"vitrina"+(s?"":" narrow")+(e==="dark"?" dark":""),style:o,children:[t.jsxs("section",{className:"vitrina-section","aria-labelledby":"vitrina-cards",children:[t.jsxs("h2",{id:"vitrina-cards",children:["Карточки для",v,"дашбордов"]}),t.jsx("div",{className:"vitrina-grid",children:a.map(m=>t.jsx(Z,{item:m,wide:s,openLab:r},m.key))})]}),t.jsxs("section",{className:"vitrina-section","aria-labelledby":"vitrina-plain",children:[t.jsx("h2",{id:"vitrina-plain",children:"Простые графики Recharts"}),t.jsx("div",{className:"vitrina-panels",children:x.map(m=>t.jsx(f,{kind:m,theme:e,openLab:r},m))})]}),t.jsxs("section",{className:"vitrina-section","aria-labelledby":"vitrina-soon",children:[t.jsxs("h2",{id:"vitrina-soon",children:["Скоро в",v,"нашем виде"]}),t.jsx("div",{className:"vitrina-panels",children:H.map(m=>t.jsx(f,{kind:m,theme:e,openLab:r},m))})]})]})}export{Ie as Showcase};
