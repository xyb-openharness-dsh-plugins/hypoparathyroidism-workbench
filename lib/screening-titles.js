/* 并发症筛查的分节定义 —— 唯一来源（hypoparathyroidism-workbench 甲旁减版）。
 * 播种、读模型、演示数据三处共用；顺序即库里 ord 的顺序。
 * 甲旁减边界：长期并发症（肾钙质沉着/肾结石、骨密度、白内障、基底节钙化）相关条目
 * 只以「医生已安排的筛查随访」口径呈现，无风险判读。 */
export const SCREENING_KEYS = Object.freeze(['uca24', 'renal2', 'bmd', 'eye', 'brain'])

export const SCREENING_TITLES = Object.freeze({
  uca24: '24小时尿钙',
  renal2: '肾功能与肾脏超声',
  bmd: '骨密度（DXA）',
  eye: '眼科检查',
  brain: '颅脑影像',
})

export function screeningTitle(key) {
  return SCREENING_TITLES[key] ?? key
}
