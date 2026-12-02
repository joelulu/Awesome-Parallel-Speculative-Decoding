import puppeteer from 'puppeteer-core';
import fs from 'node:fs';

const BASE = process.env.ATLAS_URL ?? 'http://127.0.0.1:5173/Awesome-Parallel-Speculative-Decoding/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const chrome = ['C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find(p => fs.existsSync(p));
if (!chrome) { console.error('未找到 Chrome/Edge，可通过 CHROME_PATH 指定'); process.exit(1); }

try { await fetch(BASE, { method: 'HEAD' }); }
catch { console.error(`站点不可达：${BASE}\n请先运行 npm run dev 或 vite preview`); process.exit(1); }

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? chrome, headless: true, args: ['--hide-scrollbars', '--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });
await page.goto(BASE, { waitUntil: 'networkidle2', timeout: 90000 });
await sleep(2500);

let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${msg}`); if (!ok) fails++; };

async function clickButtonByText(text) {
  for (const b of await page.$$('button')) {
    const t = await page.evaluate(el => el.textContent.trim(), b);
    if (t === text || t.includes(text)) {
      await b.click();
      await sleep(800);
      return true;
    }
  }
  return false;
}

// 1. 检查四视图入口齐全 & 默认展示方向总览
const views = await page.evaluate(() => {
  const tabs = [...document.querySelectorAll('.map-mode-switch button')].map(b => ({
    label: b.textContent.trim(),
    pressed: b.getAttribute('aria-pressed') === 'true',
  }));
  return {
    tabs,
    hasDirections: Boolean(document.querySelector('[data-view="directions"]')),
    categoryCards: document.querySelectorAll('[data-category-card]').length,
  };
});
const tabLabels = views.tabs.map(t => t.label);
check(
  tabLabels.includes('方向总览') && tabLabels.includes('星球关系图') && tabLabels.includes('平行时间线') && tabLabels.includes('工程雷达'),
  `四视图切换入口齐全：${tabLabels.join(' / ')}`,
);
check(views.hasDirections && views.categoryCards === 13, `默认首页为方向总览且渲染 13 个子类卡片（实际 ${views.categoryCards}）`);

// 2. 在方向总览点击展开一个子类并验证排序切换，再测试顶部快捷胶囊过滤
const firstToggle = await page.$('.direction-card-toggle');
if (firstToggle) {
  await firstToggle.click();
  await sleep(500);
}
const expandedMethods = await page.$$eval('.direction-method-item', els => els.length);
check(expandedMethods > 0, `方向总览展开子类成功，展示 ${expandedMethods} 篇方法`);

// 点击快捷胶囊「免训练」
const quickBtn = await page.$('[data-quick-tag="training_free"]');
check(Boolean(quickBtn), '顶部存在快捷胶囊「免训练」');
if (quickBtn) {
  await quickBtn.click();
  await sleep(500);
  const statText = await page.$eval('.workbench-match-stat', el => el.textContent.trim());
  check(statText.includes('匹配') && !statText.includes('96 / 96'), `快捷胶囊「免训练」过滤生效：${statText}`);
  // 取消「免训练」以便后续星图节点链完整测试
  await quickBtn.click();
  await sleep(500);
}

// 3. 切到工程雷达验证双维度筛选入口存在，再切回星球关系图
check(await clickButtonByText('工程雷达'), '可切换至工程雷达视图');
const radarCards = await page.$$eval('.workbench-radar-panel .radar-card', els => els.length);
check(radarCards > 0, `工程雷达看板渲染 ${radarCards} 条 PR/Issue`);

check(await clickButtonByText('星球关系图'), '可切换至星球关系图视图');
await sleep(1800);

async function backToAll() {
  for (const b of await page.$$('button')) {
    const t = await page.evaluate(el => el.textContent.trim(), b);
    if (t.includes('返回全图')) { await b.click(); await sleep(1200); return true; }
  }
  return false;
}

async function clickNode(name) {
  const find = async () => {
    for (const n of await page.$$('.globe-node')) {
      if (await page.evaluate(el => el.getAttribute('aria-label'), n) === `聚焦 ${name}`) return n;
    }
    return null;
  };
  let hit = await find();
  if (!hit) {
    const left = await backToAll();
    if (left) check(true, `局部视图下可退出并重新定位 ${name}`);
    hit = await find();
  }
  if (!hit) return false;
  await hit.click();
  await sleep(1200);
  return true;
}

const state = () => page.evaluate(() => ({
  heading: document.querySelector('.globe-selection h3')?.textContent?.trim() ?? null,
  cards: document.querySelectorAll('.globe-research-card').length,
  cardLabel: document.querySelector('.globe-research-card')?.getAttribute('aria-label') ?? null,
  pressed: [...document.querySelectorAll('.globe-node[aria-pressed="true"]')].map(n => n.getAttribute('aria-label')),
}));

// 4. 连续切换的节点链与卡片内方法互跳
const chain = (process.env.ATLAS_CHAIN ?? 'JetSpec,JetSpec++,DSpark,JetSpec')
  .split(',').map(name => name.trim()).filter(Boolean);

for (const name of chain) {
  if (!await clickNode(name)) { check(false, `节点可点击：${name}`); continue; }
  check(true, `节点可点击：${name}`);
  const s = await state();
  check(s.heading === name, `详情卡标题同步：${name}`);
  check(s.cards === 1, `只渲染一张详情卡：${s.cards} 张`);
  check(s.cardLabel?.startsWith(name), `卡片 aria-label 同步：${s.cardLabel}`);
  check(s.pressed.length === 1 && s.pressed[0] === `聚焦 ${name}`, `唯一选中态`);
}

const linked = await page.evaluate(() => {
  const link = document.querySelector('.globe-research-block .globe-method-link');
  if (!link) return null;
  const label = link.textContent.trim();
  link.click();
  return label;
});
await sleep(1200);
check(Boolean(linked), `卡片内存在方法互跳入口：${linked}`);
if (linked) check((await state()).heading === linked, `基线双向跳转生效：${linked}`);

// 5. 验证可切换至平行时间线
check(await clickButtonByText('平行时间线'), '可切换至平行时间线视图');
await sleep(1200);
const hasTimeline = await page.evaluate(() => Boolean(document.querySelector('.map-frame')));
check(hasTimeline, '平行时间线画布渲染正常');

console.log(fails === 0 ? '\n全部通过' : `\n${fails} 项失败`);
await browser.close();
process.exit(fails === 0 ? 0 : 1);
