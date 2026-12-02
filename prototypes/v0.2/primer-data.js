/* 36 号 · 疾病概要数据（window.DISEASE_PRIMER）—— hypoparathyroidism-workbench 甲旁减版
 *
 * 内容口径：
 *   - 四段固定顺序 definition → evidence → landscape → trend，缺段不删；
 *   - 病种内容只写本仓 README 与 docs/（含 docs/CLINICAL-DATA-2026-11-14.md）已写明的说法，
 *     不写判定、不复制指南条文；非肿瘤固定出口「按受累器官与病情轻重排列」；
 *   - 指南链接按「官方指南页 / 期刊全文页 / 未取得原件」三态如实标注；
 *   - 本版链接由夜班研究轮给出 URL，尚未跑 verify-links 脚本逐条验活——如实标注「待验活」。
 * 数据来源：docs/CLINICAL-DATA-2026-11-14.md（M1 十主题清单）、docs/CLINICAL-DATA.md、README.md。
 */
window.DISEASE_PRIMER = {
  brand: '小钙宝 CalPal（品牌占位）',
  name: '甲状旁腺功能减退症',
  en: 'Hypoparathyroidism（甲旁减）',
  updated: '2026-11-14',
  sections: [
    {
      id: 'definition',
      title: '定义',
      intro: '甲状旁腺功能减退症（甲旁减）是甲状旁腺激素（PTH）分泌不足或作用障碍导致的慢性内分泌疾病：PTH 不足使血钙降低、血磷升高（低钙高磷），可出现手麻麻木、手足搐搦等表现；遗传型病因谱包括 CaSR、GCM2、AIRE/APS-1、22q11 缺失等。本工作台围绕钙-磷-PTH 化验、急性低钙发作与缓解、钙剂与活性维生素D剂量滴定、长期并发症筛查整理病程记录。',
      points: [
        '本台面向已确诊甲旁减的成人患者本人，家属照护者可选用同一套记录（含代记）。',
        '化验按每张化验单自带的方法、单位与机构分组——不同方法/机构不合并、不连线、不做差。',
        '发作与缓解作为独立功能线记录区间事实；手麻麻木与乏力按天记录，与同日化验只并列、不推断。',
        '长期并发症（肾钙质沉着/肾结石、骨质疏松、白内障、基底节钙化）的监测条目，只以「医生已安排的筛查随访」口径呈现；本台不做风险判读。',
        '本段只写仓内已写明的疾病事实；不复制指南条文、不做定义或分型判定。',
      ],
      sources: [
        { org: '本仓 README', doc: '疾病概要 · 定义', version: '0.1.0', nolink: true, note: '仓内文档，无公开 URL' },
        { org: '本仓 docs/CLINICAL-DATA-2026-11-14.md', doc: 'M1 十主题核数清单（2026-11-14）', nolink: true, note: '仓内文档；病因谱与诊断口径只列事实，界值一律【待核】' },
      ],
    },
    {
      id: 'evidence',
      title: '医学资料规范和指南情况',
      intro: '本台把可公开点开的指南页 / 期刊全文页与「未取得原件」分开标注；不写页码、不复制条文，也不把栏目页冒充原件。诊断靠「低血钙 + 高血磷 + PTH 不足」三联与（可行时的）基因检测，判读归医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件', '本台用途'],
        rows: [
          [
            '中华医学会骨质疏松和骨矿盐疾病分会等',
            '原发性甲状旁腺功能减退症诊疗指南（中文指南，具体版本年份【待核】）',
            '【待核】',
            {
              text: '未取得原件，据二次来源',
              kind: 'hub',
              nolink: true,
              note: '官方原件未取得；版本/年份待核，据二次来源，不引用具体条文',
            },
            '中文指南版本事实与条目背景',
          ],
          [
            '国家卫生健康委员会等',
            '第二批罕见病目录（收录甲状旁腺功能减退症相关条目）',
            '2023-09',
            {
              text: '目录转载页（待验活）',
              kind: 'hub',
              url: 'https://www.gov.cn/zhengce/zhengceku/202309/content_6905304.htm',
              note: '政府公开页；本仓未取得原件（待验活）',
            },
            '罕见病目录收录事实',
          ],
          [
            '美国 FDA',
            'Yorvipath（palopegteride）获批公告（成人甲旁减首个 PTH 替代治疗）',
            '2024-08-09',
            {
              text: '官方新闻页（待验活）',
              kind: 'hub',
              url: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-treatment-adult-hypoparathyroidism',
              note: 'FDA 官方新闻页；本仓未取得原件（待验活）',
            },
            '趋势段：已发生的审批事实（只记日期与事实）',
          ],
          [
            '美国国家癌症研究所（NCI）',
            'CTCAE v5.0 Quick Reference（5x7）',
            'v5.0（2017）',
            {
              text: '官方 CTCAE 文档页（HTML）',
              kind: 'hub',
              url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/ctc.htm',
              note: 'NCI CTEP 官方页；Quick Reference PDF/XLSX 在页内下载',
            },
            '化验分级对照（仅启用有绝对数值界限的项）',
          ],
          [
            'ClinicalTrials.gov',
            'Hypoparathyroidism 公开检索入口',
            '持续更新',
            {
              text: '官方检索页',
              kind: 'registry',
              url: 'https://clinicaltrials.gov/search?cond=Hypoparathyroidism',
              note: '官方检索入口；登记状态未核实',
            },
            '试验登记事实的公开核验入口（不引频率数字进界面）',
          ],
        ],
      },
      sources: [
        { org: '中华医学会骨质疏松和骨矿盐疾病分会等', doc: '原发性甲状旁腺功能减退症诊疗指南（版本【待核】）', nolink: true, note: '未取得原件，据二次来源' },
        { org: '国家卫生健康委员会等', doc: '第二批罕见病目录（2023-09）', original: false, secondaryUrl: 'https://www.gov.cn/zhengce/zhengceku/202309/content_6905304.htm', note: '公开转载页，原件未取得（待验活）' },
        { org: '美国 FDA', doc: 'Yorvipath 获批公告 2024-08-09', original: false, secondaryUrl: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-treatment-adult-hypoparathyroidism', note: '官方新闻页（hub），原件未取得（待验活）' },
        { org: '美国国家癌症研究所（NCI）', doc: 'CTCAE v5.0 Quick Reference（5x7）', version: '2017', nolink: true, note: '官方 HTML 文档页见本段表格' },
        { org: 'ClinicalTrials.gov', doc: 'Hypoparathyroidism 检索入口', original: false, secondaryUrl: 'https://clinicaltrials.gov/search?cond=Hypoparathyroidism', note: '官方检索页，登记状态未核实' },
      ],
    },
    {
      id: 'landscape',
      title: '目前治疗全景概要',
      intro: '以下只写本仓文档里已经写明的手段与记录范围，按受累器官与病情轻重排列；不排序、不比优劣。',
      groups: [
        {
          label: '随访与监测（本仓文档已写明）',
          points: [
            '钙-磷-PTH 化验定期复查；复查节奏由主诊医生确定，本台只按起点与间隔显示参考节点，不排计划、不发提醒。',
            '24 小时尿钙与肾功能/肾脏超声按医生安排记录——长期补钙补D要盯尿钙：肾钙质沉着/肾结石风险；本台不做滴定判读。',
            '骨密度（DXA）、眼科（白内障）、颅脑影像（基底节钙化）等长期并发症筛查条目只呈现「医生已安排的筛查随访」，不呈现频率数字或风险数值。',
          ],
        },
        {
          label: '症状与日常记录',
          points: [
            '手麻麻木与乏力没有客观指标可替代，本台按天记录强度与影响，不换算成评分结论。',
            '发作（口周麻木、手足搐搦等）只记录已发生事实与医生行动计划原文；发作是不是急性低钙发作、该怎么处理，归医生。',
          ],
        },
        {
          label: '用药与治疗手段',
          points: [
            '用药只留医生医嘱原文（药名、剂量、频次、起止）：钙剂与活性维生素D 剂量滴定只抄原文，不推荐剂量。',
            'PTH 替代治疗（如 Yorvipath / TransCon PTH 等）的适应证与可及性属医生与监管口径，本台只整理医生要求的事实材料，不做指征判断。',
          ],
        },
      ],
      points: [
        '以上是文献与指南里列出的手段与记录范围，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。',
      ],
      sources: [
        { org: '本仓 docs/SPEC.md', doc: '项目规格 §问题、用户与最小闭环', nolink: true, note: '仓内文档，无公开 URL' },
        { org: '本仓 docs/CLINICAL-DATA.md', doc: '医学约束与临床数据台账 · 随访与筛查条目', nolink: true, note: '仓内文档；节律数字一律【待核】' },
        { org: '本仓 docs/CLINICAL-DATA-2026-11-14.md', doc: 'M1 十主题核数清单（2026-11-14）', nolink: true, note: '仓内文档，无公开 URL' },
      ],
    },
    {
      id: 'trend',
      title: '发展趋势',
      intro: '只记已发生的事实与日期，不预测、不评价。',
      points: [
        '2024-08-09：美国 FDA 批准 Yorvipath（palopegteride）用于成人甲旁减（官方新闻页，待验活）。',
        '2024 年末：Natpara（rhPTH(1-84)）全球停产（据二次来源；具体日期口径【待核】）。',
        '2025-10：TransCon PTH 在中国博鳌乐城先行区先行先试（据二次来源；官方原件未取得，【待核】）。',
        '截至 2026-11-14：NMPA 对甲旁减 PTH 替代治疗的正式批准未取得（在华状态以 NMPA 官方公示为准）。',
        '本台当前化验分级只对照 CTCAE v5.0；不生成疾病活动度或预后评分（那是医生的判定工具）。',
        '公开二次核验入口：ClinicalTrials.gov 的 Hypoparathyroidism 检索页（检索于 2026-11-14）；本台试验库快照（research/ 快照未采集前为空）另行落库对账。',
      ],
      sources: [
        { org: '本仓 docs/CLINICAL-DATA-2026-11-14.md', doc: '新药与试验通道（M1 十主题之十）', nolink: true, note: '仓内文档，无公开 URL' },
        { org: 'ClinicalTrials.gov', doc: 'Hypoparathyroidism 检索页', original: false, secondaryUrl: 'https://clinicaltrials.gov/search?cond=Hypoparathyroidism', note: '公开检索入口；登记状态未核实' },
        { org: '美国 FDA', doc: 'Yorvipath 获批公告（2024-08-09）', original: false, secondaryUrl: 'https://www.fda.gov/news-events/press-announcements/fda-approves-first-treatment-adult-hypoparathyroidism', note: '官方新闻页（待验活）' },
      ],
    },
  ],
}
