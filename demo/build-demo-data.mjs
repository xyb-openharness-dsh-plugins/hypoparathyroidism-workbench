#!/usr/bin/env node
/**
 * 演示数据唯一来源（hypoparathyroidism-workbench 甲旁减版）。
 *
 * 一个文件同时产出两件产物，两者必须同构：
 *   1) prototypes/v0.2/demo-data.js   —— 原型 `file://` 直接引用（纯数据，挂全局）
 *   2) demo/demo-data.sqlite          —— schema/00*.sql + dsh/demo.js 播种（M3 起接入；
 *                                        dsh/demo.js 缺席时本产物跳过，如实记录）
 *
 * 纪律：
 * - 被 import 时只导出 `buildDemoProfiles()` 纯数据，**不碰磁盘**（`import.meta.main` 才写文件）。
 * - 不使用 Math.random：用固定种子的 LCG，重跑逐字节可复现。
 * - 演示人名与数值全部虚构，页面必须显著标「合成示例」。
 * - 甲旁减边界：无分期/线序/疗效判读；发作—缓解区间带；阈值【待核】不入库；肾钙质沉着只作筛查条目。
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const ROOT = join(HERE, '..')

import { screeningTitle } from '../lib/screening-titles.js'
import { criteriaOf, factsOf, matchAll } from '../lib/trial-match.js'

/** 固定种子线性同余：保证重跑一致。 */
function lcg(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 0x100000000
  }
}

/* 档案 A：刚确诊，化验少、多处未知；档案 B：多年随访，化验与发作都多。 */
const MONTHS_A = ['2026-10', '2026-11']
const MONTHS_B = ['2026-05', '2026-06', '2026-07', '2026-08', '2026-09', '2026-10']

// 参考区间取"演示化验单自带的"值，刻意让两家实验室的区间不同（Ca 2.11–2.52 vs 2.10–2.50），
// 用来证明"不同方法不合并"：跨实验室、跨方法不做差、不连线。
const LAB_DEFS = {
  A: { name: '市一院检验科', refs: { Ca: [2.11, 2.52], P: [0.81, 1.45], PTH: [15, 65], VD: [20, 60], Mg: [0.7, 1.1], uCa: [0, 7.5], uP: [0, 25], Alb: [40, 55], Cr: [41, 81], eGFR: [90, 120] } },
  B: { name: '区中心医院', refs: { Ca: [2.10, 2.50], P: [0.80, 1.50], PTH: [14, 70], VD: [20, 60], Mg: [0.66, 1.12], uCa: [0, 7.5], uP: [0, 26], Alb: [39, 54], Cr: [40, 84], eGFR: [90, 120] } },
}

const UNITS = {
  Ca: 'mmol/L', P: 'mmol/L', PTH: 'pg/mL', VD: 'ng/mL', Mg: 'mmol/L',
  uCa: 'mmol/24h', uP: 'mmol/24h', Alb: 'g/L', Cr: 'µmol/L', eGFR: 'mL/min/1.73m²',
}
const DECIMALS = { Ca: 2, P: 2, PTH: 1, VD: 1, Mg: 2, uCa: 1, uP: 1, Alb: 0, Cr: 0, eGFR: 0 }

/** 一条化验：items 里缺 refLow 的那条刻意留 null，用来演示「单据没印下限」如实留空。 */
function makeLabs(profileKey, seed, trend, months) {
  const rnd = lcg(seed)
  const def = LAB_DEFS[profileKey]
  return months.map((m, i) => {
    const jitter = () => 1 + (rnd() - 0.5) * 0.04
    const base = {
      Ca: trend.ca[i] * jitter(),
      P: trend.p[i] * jitter(),
      PTH: trend.pth[i] * jitter(),
      VD: trend.vd[i] * jitter(),
      Mg: trend.mg[i] * jitter(),
      uCa: trend.uca[i] * jitter(),
      uP: trend.up[i] * jitter(),
      Alb: trend.alb[i] * jitter(),
      Cr: trend.cr[i] * jitter(),
      eGFR: trend.egfr[i] * jitter(),
    }
    const items = Object.entries(base).map(([code, value]) => {
      const ref = def.refs[code]
      // 第一张：模拟"外院单子没印下限"——只给上限，下限 null（不许用通用值补，界面借通用下限并标 approx）
      const missingLow = i === 0 && code === 'Ca'
      return {
        code,
        value: Number(value.toFixed(DECIMALS[code])),
        unit: UNITS[code],
        refLow: missingLow ? null : ref[0],
        refHigh: ref[1],
        lab: missingLow ? '外院报告（未印下限）' : def.name,
      }
    })
    return { date: `${m}-08`, items }
  })
}

/* A 档案：刚确诊 1 个月，记录少、多处未知、无发作记录。 */
function buildProfileA() {
  return {
    key: 'A',
    /* label 是"档案名"，不是结论。档案名只描述"这是哪一份"，不描述"结果好不好"。 */
    label: '档案 A · 刚确诊',
    name: '虚构患者甲',
    age: 47,
    sex: '男',
    diagnosedAt: '2026-10-14',
    startedAt: '2026-10-21',
    weightKg: 72,
    genetics: { casr: 'untested', gcm2: 'untested', note: '2026-10 首诊报告抄录；基因检测（CaSR/GCM2/22q11 等）尚未做，医生已开单' },
    bmd: null, // 刚确诊还没做 DXA 骨密度：空态示例
    family: { type: 'unknown', note: '家系成员筛查尚未做，医生已建议', lastScreen: null }, // 家系：未知态
    comorbidity: [{ name: '未见合并症记录', since: null, note: '刚确诊，还没排查完' }],
    meds: [{ name: '碳酸钙D3片', doseText: '元素钙 600 mg × 2 片/日 + 骨化三醇 0.25µg × 2/日（医生医嘱原文抄录）', freq: '每日 2 次', startDate: '2026-10-21', approval: 'unverified', inUse: true }],
    adherence: [{ month: '2026-10', missed: 0 }, { month: '2026-11', missed: 1 }],
    episodes: [], // 刚确诊，还没有发作记录：空态示例
    symptoms: [
      { date: '2026-11-01', itch: 3, nightWorse: false, scratch: false, sleepBreaks: 0, fatigue: 2, note: '手指尖发麻，说不上来，就是没劲' },
      { date: '2026-10-25', itch: 2, nightWorse: false, scratch: false, sleepBreaks: 0, fatigue: 1, note: '' },
    ],
    screening: [
      { type: 'uca24', date: null, result: null, detail: '医生已安排（滴定期），待做' }, // 未知值/待办示例
      { type: 'renal2', date: '2026-10-14', result: '肾功能：肌酐 64 µmol/L，eGFR 98；肾脏超声未见结石（报告原文抄录）', detail: '确诊评估的一部分' },
      { type: 'bmd', date: null, result: null, detail: '医生已安排，待做' },
    ],
    questions: [
      { id: 'q1', text: '血钙多少算补上来了？我的目标值是什么？', done: false },
      { id: 'q2', text: '24 小时尿钙什么时候做？要提前准备什么？', done: false },
      { id: 'q3', text: '如果再次出现手麻抽筋，我应该怎么处理？', done: false },
    ],
    documents: [
      { id: 'd1', name: '2026-10 基因检测开单与知情同意.pdf', date: '2026-10-14', parsed: false },
      { id: 'd2', name: '2026-11 生化全套（钙磷PTH）.pdf', date: '2026-11-08', parsed: true },
    ],
    trials: [
      { id: 't1', title: '【虚构示例】甲旁减 PTH 替代治疗随访研究', source: 'ctgov', phase: '登记', status: '登记状态，未核实', area: '上海' },
    ],
    pathway: [
      {
        d: '2026-10-14', phase: '确诊（三联征+基因确诊路径）', text: '手足搐搦急诊查血钙 1.78、血磷 2.10、PTH 6.2 后确诊',
        detail: {
          regimen: { summary: '尚未开始用药', items: [['方案', '无'], ['说明', '确诊当次未开药']] },
          metrics: { summary: '血钙 1.78 mmol/L、血磷 2.10 mmol/L、PTH 6.2 pg/mL（单据未印下限）', items: [['血钙 Ca', '1.78 mmol/L'], ['血磷 P', '2.10 mmol/L'], ['PTH', '6.2 pg/mL']] },
          imaging: { summary: '本阶段未做影像', items: [['说明', '无记录，不等于没做']] },
          ae: { summary: '无记录', items: [['说明', '此阶段未开始用药，未记副作用']] },
          support: { summary: '"这个病我第一次听说"', items: [['患者原话', '这个病名字太长记不住，医生说就是甲状旁腺坏了']] },
        },
      },
      {
        d: '2026-10-21', phase: '开始补钙补D', text: '医生开了碳酸钙D3 与骨化三醇，医嘱原文如记录',
        detail: {
          regimen: { summary: '碳酸钙D3（元素钙 600 mg × 2/日）+ 骨化三醇 0.25µg × 2/日', items: [['药名', '碳酸钙D3片、骨化三醇软胶囊'], ['剂量原文', '元素钙 600 mg × 2/日；骨化三醇 0.25µg × 2/日'], ['频次', '每日 2 次'], ['获批状态', '未核实']] },
          metrics: { summary: '2026-11 复查血钙 1.95 mmol/L、PTH 9.5 pg/mL', items: [['2026-11 血钙 Ca', '1.95 mmol/L'], ['2026-11 PTH', '9.5 pg/mL']] },
          imaging: { summary: '本阶段未复查影像', items: [['说明', '无记录']] },
          ae: { summary: '无记录', items: [['说明', '未记录']] },
          support: { summary: '"记下来就不慌"', items: [['患者原话', '把每次的数记下来，去医院就不慌了']] },
        },
      },
    ],
  }
}

/* B 档案：2018 年确诊，发作 3 次、化验 6 个月、用药与共病都多。 */
function buildProfileB() {
  return {
    key: 'B',
    label: '档案 B · 长期随访',
    name: '虚构患者乙',
    age: 55,
    sex: '女',
    diagnosedAt: '2018-09-05',
    startedAt: '2018-09-18',
    weightKg: 64,
    genetics: { casr: 'negative', gcm2: 'untested', note: '2021 年基因检测报告抄录：CaSR 阴性；GCM2/22q11 未检测' },
    bmd: { method: 'DXA 双能X线', value: '腰椎 T −1.2', date: '2026-03-11', note: '报告原文抄录，未判读' },
    family: { type: 'unknown', note: '家系成员筛查尚未做，医生已建议', lastScreen: null },
    comorbidity: [
      { name: '甲状腺功能减退', since: '2021', note: '内分泌科，左甲状腺素 50 µg' },
    ],
    meds: [
      { name: '碳酸钙D3片', doseText: '元素钙 600 mg × 2 片/日（医生医嘱原文抄录）', freq: '每日 2 次', startDate: '2018-09-18', approval: 'unverified', inUse: true },
      { name: '骨化三醇软胶囊', doseText: '0.5 µg × 2 粒/日', freq: '每日 2 次', startDate: '2018-09-18', approval: 'unverified', inUse: true },
      { name: '左甲状腺素钠片', doseText: '50 µg 每日 1 次（共病甲减，另一科开）', freq: '每日 1 次', startDate: '2021-05-01', approval: 'unverified', inUse: true },
    ],
    adherence: [{ month: '2026-05', missed: 0 }, { month: '2026-06', missed: 1 }, { month: '2026-07', missed: 0 }, { month: '2026-08', missed: 3 }, { month: '2026-09', missed: 0 }, { month: '2026-10', missed: 1 }],
    episodes: [
      {
        id: 'e1', start: '2020-03-10', end: '2020-03-13', hospital: '市一院',
        signs: '手足搐搦、口周麻木', labsNote: '血钙 1.52 mmol/L（当时化验原件未存）',
        treatment: '急诊静脉葡萄糖酸钙后收入内分泌科（医生处置原文大意）', actionPlan: null,
        note: '第一次发作，当时不知道这就是急性低钙发作', visibility: 'shared',
      },
      {
        id: 'e2', start: '2024-11-18', end: '2024-11-22', hospital: '区中心医院',
        signs: '口周麻木、手指抽筋', labsNote: '血钙 1.68 mmol/L',
        treatment: '静脉补钙后调整口服剂量；漏服+腹泻诱发（医生处置原文大意）', actionPlan: '医生给的计划原文：若再次出现口周麻木或手指抽筋加重，当天联系内分泌值班电话，不要等到复诊',
        note: '这次记住了先打电话', visibility: 'shared',
      },
      {
        id: 'e3', start: '2026-06-05', end: '2026-06-09', hospital: '市一院',
        signs: '口周麻木、乏力加重', labsNote: '血钙 1.74 mmol/L',
        treatment: '门诊调整补钙补D方案后好转；医生调了复查节奏', actionPlan: '同上次医生计划（2024-11 记录）',
        note: '', visibility: 'shared',
      },
    ],
    symptoms: [
      { date: '2026-10-05', itch: 3, nightWorse: false, scratch: false, sleepBreaks: 0, fatigue: 3, note: '下午就没劲了' },
      { date: '2026-09-18', itch: 2, nightWorse: false, scratch: false, sleepBreaks: 0, fatigue: 3, note: '' },
      { date: '2026-08-22', itch: 4, nightWorse: true, scratch: false, sleepBreaks: 1, fatigue: 2, note: '' },
      { date: '2026-07-11', itch: 2, nightWorse: false, scratch: false, sleepBreaks: 0, fatigue: 2, note: '' },
      { date: '2026-06-09', itch: 5, nightWorse: true, scratch: true, sleepBreaks: 2, fatigue: 3, note: '手指抽筋，写字都费劲' },
      { date: '2026-05-16', itch: 3, nightWorse: false, scratch: false, sleepBreaks: 0, fatigue: 2, note: '' },
    ],
    screening: [
      { type: 'uca24', date: '2026-09-12', result: '24小时尿钙 7.2 mmol/24h（报告原文）', detail: '贴近上限，医生说补D剂量要在下一次复查再定【待核：具体节奏以医生安排为准】' },
      { type: 'renal2', date: '2026-04-18', result: '肾功能：肌酐 72 µmol/L，eGFR 92；肾脏超声未见结石（报告原文）', detail: '医生说尿钙贴近上限时要盯肾脏超声' },
      { type: 'bmd', date: '2026-03-11', result: 'DXA：腰椎 T −1.2（报告原文）', detail: '未判读' },
      { type: 'eye', date: '2025-11-07', result: '眼科：晶状体周边少量混浊，暂不影响视力（报告原文）', detail: '医生说按他的节奏复查' },
      { type: 'brain', date: '2025-05-20', result: '颅脑CT：双侧基底节区少量钙化灶（报告原文）', detail: '只记医生安排与报告原文，不做判读' },
    ],
    questions: [
      { id: 'q1', text: '尿钙贴近上限了，补D剂量要不要调？调了骨密度会不会受影响？', done: false },
      { id: 'q2', text: '基底节钙化灶要不要紧？', done: false },
      { id: 'q3', text: '甲减的药和补钙补D的药一起吃要注意什么？', done: false },
      { id: 'q4', text: '下次 24 小时尿钙什么时候做？', done: true },
    ],
    documents: [
      { id: 'd1', name: '2026-03 DXA 骨密度.pdf', date: '2026-03-11', parsed: true },
      { id: 'd2', name: '2026-09 24小时尿钙.pdf', date: '2026-09-12', parsed: true },
      { id: 'd3', name: '2021 基因检测报告.pdf', date: '2021-06-02', parsed: false },
    ],
    trials: [
      { id: 't1', title: '【虚构示例】甲旁减长期随访观察研究', source: 'ictrp', phase: '观察性', status: '登记状态，未核实', area: '广州' },
      { id: 't2', title: '【虚构示例】甲旁减急性低钙发作频率研究', source: 'ctgov', phase: '登记', status: '登记状态，未核实', area: '北京' },
    ],
    pathway: [
      {
        d: '2018-09-18', phase: '确诊（三联征+基因确诊路径）', text: '手足搐搦查血钙 1.62、血磷 2.35、PTH 5 后确诊，开始补钙补D',
        detail: {
          regimen: { summary: '碳酸钙D3（元素钙 600 mg × 2/日）', items: [['药名', '碳酸钙D3片'], ['剂量原文', '元素钙 600 mg × 2/日'], ['获批状态', '未核实']] },
          metrics: { summary: '确诊时血钙 1.62 mmol/L、PTH 5 pg/mL', items: [['2018-09 血钙 Ca', '1.62 mmol/L'], ['2018-09 PTH', '5 pg/mL']] },
          imaging: { summary: '本阶段未做影像', items: [['说明', '无记录']] },
          ae: { summary: '无记录', items: [['说明', '无记录']] },
          support: { summary: '无记录', items: [['说明', '无记录']] },
        },
      },
      {
        d: '2020-03-10', phase: '第一次发作', text: '手足搐搦急诊，才知道这叫急性低钙发作',
        detail: {
          regimen: { summary: '维持原用药', items: [['方案', '未变更']] },
          metrics: { summary: '血钙 1.52 mmol/L（原件未存）', items: [['说明', '当时化验原件未留存，只有口头转述']] },
          imaging: { summary: '住院期间肾脏超声', items: [['说明', '报告未存档']] },
          ae: { summary: '无新增', items: [['说明', '无记录']] },
          support: { summary: '"医生给了发作时的电话"', items: [['患者原话', '这次医生给了值班电话，心里踏实多了']] },
        },
      },
      {
        d: '2024-11-18', phase: '剂量调整（尿钙升高）', text: '漏服+腹泻诱发口周麻木；医生下调维生素D',
        detail: {
          regimen: { summary: '骨化三醇 0.5 µg × 2/日（医生下调后维持）', items: [['药名', '骨化三醇软胶囊'], ['剂量原文', '0.5 µg × 2/日'], ['获批状态', '未核实']] },
          metrics: { summary: '发作时血钙 1.68 mmol/L；缓解后血磷 1.35 mmol/L', items: [['发作时血钙 Ca', '1.68 mmol/L'], ['缓解后血磷 P', '1.35 mmol/L']] },
          imaging: { summary: '缓解后肾脏超声', items: [['报告原文', '双肾未见结石，未见肾钙质沉着']] },
          ae: { summary: '发作当天口周麻木', items: [['记录', '当天联系内分泌值班，静脉补钙后缓解']] },
          support: { summary: '"根本不知道漏服和腹泻会连在一起"', items: [['患者原话', '根本不知道漏服药和拉肚子会把手麻招回来']] },
        },
      },
      {
        d: '2026-03-11', phase: '骨密度随访', text: '按医生节奏做 DXA 与化验',
        detail: {
          regimen: { summary: '维持原用药', items: [['方案', '未变更']] },
          metrics: { summary: '血钙 2.20 mmol/L，24h 尿钙 6.8 mmol/24h（贴近上限）', items: [['2026-03 血钙 Ca', '2.20 mmol/L'], ['2026-03 24h尿钙 uCa', '6.8 mmol/24h']] },
          imaging: { summary: 'DXA 腰椎 T −1.2', items: [['报告原文', '腰椎 T −1.2（未判读）']] },
          ae: { summary: '无新增', items: [['说明', '无记录']] },
          support: { summary: '"记下来就不慌"', items: [['患者原话', '把每次的数记下来，去医院就不慌了']] },
        },
      },
    ],
  }
}

/** 纯函数：被 import 时只返回数据，不写盘。 */
export function buildDemoProfiles() {
  const A = buildProfileA()
  const B = buildProfileB()
  A.labs = makeLabs('A', 20241101, {
    ca: [1.78, 1.95], p: [2.10, 1.82], pth: [6.2, 9.5], vd: [12, 14],
    mg: [0.82, 0.82], uca: [2.1, 2.2], up: [18, 19], alb: [44, 44],
    cr: [64, 64], egfr: [98, 98],
  }, MONTHS_A)
  B.labs = makeLabs('B', 20241102, {
    ca: [2.20, 2.26, 2.30, 2.34, 2.36, 2.38], p: [1.35, 1.42, 1.48, 1.54, 1.58, 1.62],
    pth: [8, 8.5, 9, 10, 10.5, 11], vd: [24, 25, 27, 28, 30, 31],
    mg: [0.88, 0.88, 0.88, 0.88, 0.88, 0.88], uca: [6.8, 6.9, 7.0, 7.1, 7.3, 7.4],
    up: [20, 20, 21, 22, 22, 23], alb: [43, 43, 43, 43, 43, 43],
    cr: [58, 60, 62, 64, 68, 72], egfr: [105, 103, 101, 99, 95, 92],
  }, MONTHS_B)
  /* 补齐读模型会返回、而上面手写数据里想省掉的列（形状由 demo-data 决定）。 */
  for (const p of [A, B]) {
    p.comorbidity = p.comorbidity.map((c) => ({ ...c, dept: c.dept ?? null, visibility: c.visibility ?? 'shared' }))
    p.meds = p.meds.map((m) => ({ ...m, inUse: m.inUse ?? true }))
    p.symptoms = p.symptoms.map((x) => ({ ...x, visibility: x.visibility ?? 'shared' }))
    p.episodes = (p.episodes ?? []).map((x) => ({ ...x, end: x.end ?? null, actionPlan: x.actionPlan ?? null, visibility: x.visibility ?? 'shared' }))
    p.screening = p.screening.map((x) => ({ ...x, sectionTitle: x.sectionTitle ?? screeningTitle(x.type) }))
    p.documents = p.documents.map((d) => ({ ...d, parseState: d.parseState ?? (d.parsed ? 'parsed' : 'unparsed') }))
  }
  return [A, B]
}

/* ------------------------------- 产物 1：ESM ------------------------------- */
const HEADER = `/* 由 demo/build-demo-data.mjs 生成，勿手改。重跑：npm run demo:data */\n`

/* 快照元信息（设置 · 临床数据库 tab 与临床页卡头共用的同一口径，读 research/hypoparathyroidism/manifest）。
   relevant = 标题/研究类型里含本病关键词的条数——「已载 N」不等于「相关 N」，两数分开写。 */
function snapshotMetaFromManifest() {
  const manifestPath = join(ROOT, 'research', 'hypoparathyroidism', 'manifest.json')
  if (!existsSync(manifestPath)) return null
  try {
    const m = JSON.parse(readFileSync(manifestPath, 'utf8'))
    let relevant = null
    try {
      const lines = readFileSync(join(ROOT, 'research', 'hypoparathyroidism', 'trials-2026.jsonl'), 'utf8').split('\n').filter(Boolean)
      const RE = /甲状旁腺功能减退|hypoparathyroidism/i
      relevant = lines.filter((l) => { try { return RE.test(JSON.parse(l).title || '') } catch { return false } }).length
    } catch { relevant = null }
    return {
      snapshotDate: m.snapshotDate ?? null,
      recordCount: m.recordCount ?? null,
      relevant,
      sources: (m.sourceStates ?? []).map((s) => ({ id: s.source_id, state: s.state, queried: s.queried ?? null })),
      honestyNote: m.honesty?.queriedMeaning ?? '只有 SUCCESS 与 NO_RESULTS 表示该来源真的被查询并给出答案；其余终态不代表「没有试验」',
    }
  } catch { return null }
}

export function renderDemoModule(profiles, snapshotMeta) {
  const trialMatch = Object.fromEntries(profiles.map((p) => [
    p.key,
    matchAll((p.trials ?? []).map((t) => ({ ...t, criteria: criteriaOf(t) })), factsOf(p)),
  ]))
  const payload = JSON.stringify({ generatedAt: 'fixed-for-reproducibility', profiles, trialMatch, snapshotMeta: snapshotMeta ?? null }, null, 2)
  return `${HEADER}(function (root) {\n  const DEMO = ${payload}\n  root.DEMO = DEMO\n})(typeof window !== 'undefined' ? window : globalThis)\n`
}

/* ------------------------------ 产物 2：SQLite ----------------------------- */
/* 用真实 schema + 真实播种器。dsh/demo.js 在 M3 接入；缺席时跳过并如实输出 skipped。 */
export async function buildDemoDatabase(file, profiles) {
  if (!existsSync(join(ROOT, 'dsh/demo.js'))) {
    return { skipped: 'dsh/demo.js 未就绪（M3 接入后产出演示库）' }
  }
  const { DatabaseSync } = await import('node:sqlite')
  const { readdirSync, readFileSync } = await import('node:fs')
  const { seedDemo } = await import('../dsh/demo.js')
  mkdirSync(dirname(file), { recursive: true })
  try { rmSync(file, { force: true }) } catch { /* 首次构建 */ }
  const db = new DatabaseSync(file)
  db.exec('PRAGMA foreign_keys = ON')
  db.exec('PRAGMA journal_mode = WAL')
  const dir = join(ROOT, 'schema')
  for (const name of readdirSync(dir).filter((x) => /^\d{4}_[a-z0-9_]+\.sql$/.test(x)).sort()) {
    db.exec(readFileSync(join(dir, name), 'utf8'))
  }
  try {
    seedDemo(db, profiles)
  } finally {
    db.close()
  }
  return { ok: true }
}

async function main() {
  const profiles = buildDemoProfiles()
  const jsOut = join(ROOT, 'prototypes/v0.2/demo-data.js')
  const dbOut = join(ROOT, 'demo/demo-data.sqlite')
  mkdirSync(dirname(jsOut), { recursive: true })
  writeFileSync(jsOut, renderDemoModule(profiles, snapshotMetaFromManifest()))
  const dbResult = await buildDemoDatabase(dbOut, profiles)
  console.log(JSON.stringify({ ok: true, js: jsOut, db: dbOut, dbResult, profiles: profiles.length }, null, 2))
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
