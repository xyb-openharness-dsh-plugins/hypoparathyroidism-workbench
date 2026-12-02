/* 由 demo/build-demo-data.mjs 生成，勿手改。重跑：npm run demo:data */
(function (root) {
  const DEMO = {
  "generatedAt": "fixed-for-reproducibility",
  "profiles": [
    {
      "key": "A",
      "label": "档案 A · 刚确诊",
      "name": "虚构患者甲",
      "age": 47,
      "sex": "男",
      "diagnosedAt": "2026-10-14",
      "startedAt": "2026-10-21",
      "weightKg": 72,
      "genetics": {
        "casr": "untested",
        "gcm2": "untested",
        "note": "2026-10 首诊报告抄录；基因检测（CaSR/GCM2/22q11 等）尚未做，医生已开单"
      },
      "bmd": null,
      "family": {
        "type": "unknown",
        "note": "家系成员筛查尚未做，医生已建议",
        "lastScreen": null
      },
      "comorbidity": [
        {
          "name": "未见合并症记录",
          "since": null,
          "note": "刚确诊，还没排查完",
          "dept": null,
          "visibility": "shared"
        }
      ],
      "meds": [
        {
          "name": "碳酸钙D3片",
          "doseText": "元素钙 600 mg × 2 片/日 + 骨化三醇 0.25µg × 2/日（医生医嘱原文抄录）",
          "freq": "每日 2 次",
          "startDate": "2026-10-21",
          "approval": "unverified",
          "inUse": true
        }
      ],
      "adherence": [
        {
          "month": "2026-10",
          "missed": 0
        },
        {
          "month": "2026-11",
          "missed": 1
        }
      ],
      "episodes": [],
      "symptoms": [
        {
          "date": "2026-11-01",
          "itch": 3,
          "nightWorse": false,
          "scratch": false,
          "sleepBreaks": 0,
          "fatigue": 2,
          "note": "手指尖发麻，说不上来，就是没劲",
          "visibility": "shared"
        },
        {
          "date": "2026-10-25",
          "itch": 2,
          "nightWorse": false,
          "scratch": false,
          "sleepBreaks": 0,
          "fatigue": 1,
          "note": "",
          "visibility": "shared"
        }
      ],
      "screening": [
        {
          "type": "uca24",
          "date": null,
          "result": null,
          "detail": "医生已安排（滴定期），待做",
          "sectionTitle": "24小时尿钙"
        },
        {
          "type": "renal2",
          "date": "2026-10-14",
          "result": "肾功能：肌酐 64 µmol/L，eGFR 98；肾脏超声未见结石（报告原文抄录）",
          "detail": "确诊评估的一部分",
          "sectionTitle": "肾功能与肾脏超声"
        },
        {
          "type": "bmd",
          "date": null,
          "result": null,
          "detail": "医生已安排，待做",
          "sectionTitle": "骨密度（DXA）"
        }
      ],
      "questions": [
        {
          "id": "q1",
          "text": "血钙多少算补上来了？我的目标值是什么？",
          "done": false
        },
        {
          "id": "q2",
          "text": "24 小时尿钙什么时候做？要提前准备什么？",
          "done": false
        },
        {
          "id": "q3",
          "text": "如果再次出现手麻抽筋，我应该怎么处理？",
          "done": false
        }
      ],
      "documents": [
        {
          "id": "d1",
          "name": "2026-10 基因检测开单与知情同意.pdf",
          "date": "2026-10-14",
          "parsed": false,
          "parseState": "unparsed"
        },
        {
          "id": "d2",
          "name": "2026-11 生化全套（钙磷PTH）.pdf",
          "date": "2026-11-08",
          "parsed": true,
          "parseState": "parsed"
        }
      ],
      "trials": [
        {
          "id": "t1",
          "title": "【虚构示例】甲旁减 PTH 替代治疗随访研究",
          "source": "ctgov",
          "phase": "登记",
          "status": "登记状态，未核实",
          "area": "上海"
        }
      ],
      "pathway": [
        {
          "d": "2026-10-14",
          "phase": "确诊（三联征+基因确诊路径）",
          "text": "手足搐搦急诊查血钙 1.78、血磷 2.10、PTH 6.2 后确诊",
          "detail": {
            "regimen": {
              "summary": "尚未开始用药",
              "items": [
                [
                  "方案",
                  "无"
                ],
                [
                  "说明",
                  "确诊当次未开药"
                ]
              ]
            },
            "metrics": {
              "summary": "血钙 1.78 mmol/L、血磷 2.10 mmol/L、PTH 6.2 pg/mL（单据未印下限）",
              "items": [
                [
                  "血钙 Ca",
                  "1.78 mmol/L"
                ],
                [
                  "血磷 P",
                  "2.10 mmol/L"
                ],
                [
                  "PTH",
                  "6.2 pg/mL"
                ]
              ]
            },
            "imaging": {
              "summary": "本阶段未做影像",
              "items": [
                [
                  "说明",
                  "无记录，不等于没做"
                ]
              ]
            },
            "ae": {
              "summary": "无记录",
              "items": [
                [
                  "说明",
                  "此阶段未开始用药，未记副作用"
                ]
              ]
            },
            "support": {
              "summary": "\"这个病我第一次听说\"",
              "items": [
                [
                  "患者原话",
                  "这个病名字太长记不住，医生说就是甲状旁腺坏了"
                ]
              ]
            }
          }
        },
        {
          "d": "2026-10-21",
          "phase": "开始补钙补D",
          "text": "医生开了碳酸钙D3 与骨化三醇，医嘱原文如记录",
          "detail": {
            "regimen": {
              "summary": "碳酸钙D3（元素钙 600 mg × 2/日）+ 骨化三醇 0.25µg × 2/日",
              "items": [
                [
                  "药名",
                  "碳酸钙D3片、骨化三醇软胶囊"
                ],
                [
                  "剂量原文",
                  "元素钙 600 mg × 2/日；骨化三醇 0.25µg × 2/日"
                ],
                [
                  "频次",
                  "每日 2 次"
                ],
                [
                  "获批状态",
                  "未核实"
                ]
              ]
            },
            "metrics": {
              "summary": "2026-11 复查血钙 1.95 mmol/L、PTH 9.5 pg/mL",
              "items": [
                [
                  "2026-11 血钙 Ca",
                  "1.95 mmol/L"
                ],
                [
                  "2026-11 PTH",
                  "9.5 pg/mL"
                ]
              ]
            },
            "imaging": {
              "summary": "本阶段未复查影像",
              "items": [
                [
                  "说明",
                  "无记录"
                ]
              ]
            },
            "ae": {
              "summary": "无记录",
              "items": [
                [
                  "说明",
                  "未记录"
                ]
              ]
            },
            "support": {
              "summary": "\"记下来就不慌\"",
              "items": [
                [
                  "患者原话",
                  "把每次的数记下来，去医院就不慌了"
                ]
              ]
            }
          }
        }
      ],
      "labs": [
        {
          "date": "2026-10-08",
          "items": [
            {
              "code": "Ca",
              "value": 1.8,
              "unit": "mmol/L",
              "refLow": null,
              "refHigh": 2.52,
              "lab": "外院报告（未印下限）"
            },
            {
              "code": "P",
              "value": 2.09,
              "unit": "mmol/L",
              "refLow": 0.81,
              "refHigh": 1.45,
              "lab": "市一院检验科"
            },
            {
              "code": "PTH",
              "value": 6.1,
              "unit": "pg/mL",
              "refLow": 15,
              "refHigh": 65,
              "lab": "市一院检验科"
            },
            {
              "code": "VD",
              "value": 12.1,
              "unit": "ng/mL",
              "refLow": 20,
              "refHigh": 60,
              "lab": "市一院检验科"
            },
            {
              "code": "Mg",
              "value": 0.81,
              "unit": "mmol/L",
              "refLow": 0.7,
              "refHigh": 1.1,
              "lab": "市一院检验科"
            },
            {
              "code": "uCa",
              "value": 2.1,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 7.5,
              "lab": "市一院检验科"
            },
            {
              "code": "uP",
              "value": 18,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 25,
              "lab": "市一院检验科"
            },
            {
              "code": "Alb",
              "value": 44,
              "unit": "g/L",
              "refLow": 40,
              "refHigh": 55,
              "lab": "市一院检验科"
            },
            {
              "code": "Cr",
              "value": 65,
              "unit": "µmol/L",
              "refLow": 41,
              "refHigh": 81,
              "lab": "市一院检验科"
            },
            {
              "code": "eGFR",
              "value": 97,
              "unit": "mL/min/1.73m²",
              "refLow": 90,
              "refHigh": 120,
              "lab": "市一院检验科"
            }
          ]
        },
        {
          "date": "2026-11-08",
          "items": [
            {
              "code": "Ca",
              "value": 1.95,
              "unit": "mmol/L",
              "refLow": 2.11,
              "refHigh": 2.52,
              "lab": "市一院检验科"
            },
            {
              "code": "P",
              "value": 1.79,
              "unit": "mmol/L",
              "refLow": 0.81,
              "refHigh": 1.45,
              "lab": "市一院检验科"
            },
            {
              "code": "PTH",
              "value": 9.5,
              "unit": "pg/mL",
              "refLow": 15,
              "refHigh": 65,
              "lab": "市一院检验科"
            },
            {
              "code": "VD",
              "value": 14,
              "unit": "ng/mL",
              "refLow": 20,
              "refHigh": 60,
              "lab": "市一院检验科"
            },
            {
              "code": "Mg",
              "value": 0.82,
              "unit": "mmol/L",
              "refLow": 0.7,
              "refHigh": 1.1,
              "lab": "市一院检验科"
            },
            {
              "code": "uCa",
              "value": 2.2,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 7.5,
              "lab": "市一院检验科"
            },
            {
              "code": "uP",
              "value": 19.1,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 25,
              "lab": "市一院检验科"
            },
            {
              "code": "Alb",
              "value": 44,
              "unit": "g/L",
              "refLow": 40,
              "refHigh": 55,
              "lab": "市一院检验科"
            },
            {
              "code": "Cr",
              "value": 64,
              "unit": "µmol/L",
              "refLow": 41,
              "refHigh": 81,
              "lab": "市一院检验科"
            },
            {
              "code": "eGFR",
              "value": 100,
              "unit": "mL/min/1.73m²",
              "refLow": 90,
              "refHigh": 120,
              "lab": "市一院检验科"
            }
          ]
        }
      ]
    },
    {
      "key": "B",
      "label": "档案 B · 长期随访",
      "name": "虚构患者乙",
      "age": 55,
      "sex": "女",
      "diagnosedAt": "2018-09-05",
      "startedAt": "2018-09-18",
      "weightKg": 64,
      "genetics": {
        "casr": "negative",
        "gcm2": "untested",
        "note": "2021 年基因检测报告抄录：CaSR 阴性；GCM2/22q11 未检测"
      },
      "bmd": {
        "method": "DXA 双能X线",
        "value": "腰椎 T −1.2",
        "date": "2026-03-11",
        "note": "报告原文抄录，未判读"
      },
      "family": {
        "type": "unknown",
        "note": "家系成员筛查尚未做，医生已建议",
        "lastScreen": null
      },
      "comorbidity": [
        {
          "name": "甲状腺功能减退",
          "since": "2021",
          "note": "内分泌科，左甲状腺素 50 µg",
          "dept": null,
          "visibility": "shared"
        }
      ],
      "meds": [
        {
          "name": "碳酸钙D3片",
          "doseText": "元素钙 600 mg × 2 片/日（医生医嘱原文抄录）",
          "freq": "每日 2 次",
          "startDate": "2018-09-18",
          "approval": "unverified",
          "inUse": true
        },
        {
          "name": "骨化三醇软胶囊",
          "doseText": "0.5 µg × 2 粒/日",
          "freq": "每日 2 次",
          "startDate": "2018-09-18",
          "approval": "unverified",
          "inUse": true
        },
        {
          "name": "左甲状腺素钠片",
          "doseText": "50 µg 每日 1 次（共病甲减，另一科开）",
          "freq": "每日 1 次",
          "startDate": "2021-05-01",
          "approval": "unverified",
          "inUse": true
        }
      ],
      "adherence": [
        {
          "month": "2026-05",
          "missed": 0
        },
        {
          "month": "2026-06",
          "missed": 1
        },
        {
          "month": "2026-07",
          "missed": 0
        },
        {
          "month": "2026-08",
          "missed": 3
        },
        {
          "month": "2026-09",
          "missed": 0
        },
        {
          "month": "2026-10",
          "missed": 1
        }
      ],
      "episodes": [
        {
          "id": "e1",
          "start": "2020-03-10",
          "end": "2020-03-13",
          "hospital": "市一院",
          "signs": "手足搐搦、口周麻木",
          "labsNote": "血钙 1.52 mmol/L（当时化验原件未存）",
          "treatment": "急诊静脉葡萄糖酸钙后收入内分泌科（医生处置原文大意）",
          "actionPlan": null,
          "note": "第一次发作，当时不知道这就是急性低钙发作",
          "visibility": "shared"
        },
        {
          "id": "e2",
          "start": "2024-11-18",
          "end": "2024-11-22",
          "hospital": "区中心医院",
          "signs": "口周麻木、手指抽筋",
          "labsNote": "血钙 1.68 mmol/L",
          "treatment": "静脉补钙后调整口服剂量；漏服+腹泻诱发（医生处置原文大意）",
          "actionPlan": "医生给的计划原文：若再次出现口周麻木或手指抽筋加重，当天联系内分泌值班电话，不要等到复诊",
          "note": "这次记住了先打电话",
          "visibility": "shared"
        },
        {
          "id": "e3",
          "start": "2026-06-05",
          "end": "2026-06-09",
          "hospital": "市一院",
          "signs": "口周麻木、乏力加重",
          "labsNote": "血钙 1.74 mmol/L",
          "treatment": "门诊调整补钙补D方案后好转；医生调了复查节奏",
          "actionPlan": "同上次医生计划（2024-11 记录）",
          "note": "",
          "visibility": "shared"
        }
      ],
      "symptoms": [
        {
          "date": "2026-10-05",
          "itch": 3,
          "nightWorse": false,
          "scratch": false,
          "sleepBreaks": 0,
          "fatigue": 3,
          "note": "下午就没劲了",
          "visibility": "shared"
        },
        {
          "date": "2026-09-18",
          "itch": 2,
          "nightWorse": false,
          "scratch": false,
          "sleepBreaks": 0,
          "fatigue": 3,
          "note": "",
          "visibility": "shared"
        },
        {
          "date": "2026-08-22",
          "itch": 4,
          "nightWorse": true,
          "scratch": false,
          "sleepBreaks": 1,
          "fatigue": 2,
          "note": "",
          "visibility": "shared"
        },
        {
          "date": "2026-07-11",
          "itch": 2,
          "nightWorse": false,
          "scratch": false,
          "sleepBreaks": 0,
          "fatigue": 2,
          "note": "",
          "visibility": "shared"
        },
        {
          "date": "2026-06-09",
          "itch": 5,
          "nightWorse": true,
          "scratch": true,
          "sleepBreaks": 2,
          "fatigue": 3,
          "note": "手指抽筋，写字都费劲",
          "visibility": "shared"
        },
        {
          "date": "2026-05-16",
          "itch": 3,
          "nightWorse": false,
          "scratch": false,
          "sleepBreaks": 0,
          "fatigue": 2,
          "note": "",
          "visibility": "shared"
        }
      ],
      "screening": [
        {
          "type": "uca24",
          "date": "2026-09-12",
          "result": "24小时尿钙 7.2 mmol/24h（报告原文）",
          "detail": "贴近上限，医生说补D剂量要在下一次复查再定【待核：具体节奏以医生安排为准】",
          "sectionTitle": "24小时尿钙"
        },
        {
          "type": "renal2",
          "date": "2026-04-18",
          "result": "肾功能：肌酐 72 µmol/L，eGFR 92；肾脏超声未见结石（报告原文）",
          "detail": "医生说尿钙贴近上限时要盯肾脏超声",
          "sectionTitle": "肾功能与肾脏超声"
        },
        {
          "type": "bmd",
          "date": "2026-03-11",
          "result": "DXA：腰椎 T −1.2（报告原文）",
          "detail": "未判读",
          "sectionTitle": "骨密度（DXA）"
        },
        {
          "type": "eye",
          "date": "2025-11-07",
          "result": "眼科：晶状体周边少量混浊，暂不影响视力（报告原文）",
          "detail": "医生说按他的节奏复查",
          "sectionTitle": "眼科检查"
        },
        {
          "type": "brain",
          "date": "2025-05-20",
          "result": "颅脑CT：双侧基底节区少量钙化灶（报告原文）",
          "detail": "只记医生安排与报告原文，不做判读",
          "sectionTitle": "颅脑影像"
        }
      ],
      "questions": [
        {
          "id": "q1",
          "text": "尿钙贴近上限了，补D剂量要不要调？调了骨密度会不会受影响？",
          "done": false
        },
        {
          "id": "q2",
          "text": "基底节钙化灶要不要紧？",
          "done": false
        },
        {
          "id": "q3",
          "text": "甲减的药和补钙补D的药一起吃要注意什么？",
          "done": false
        },
        {
          "id": "q4",
          "text": "下次 24 小时尿钙什么时候做？",
          "done": true
        }
      ],
      "documents": [
        {
          "id": "d1",
          "name": "2026-03 DXA 骨密度.pdf",
          "date": "2026-03-11",
          "parsed": true,
          "parseState": "parsed"
        },
        {
          "id": "d2",
          "name": "2026-09 24小时尿钙.pdf",
          "date": "2026-09-12",
          "parsed": true,
          "parseState": "parsed"
        },
        {
          "id": "d3",
          "name": "2021 基因检测报告.pdf",
          "date": "2021-06-02",
          "parsed": false,
          "parseState": "unparsed"
        }
      ],
      "trials": [
        {
          "id": "t1",
          "title": "【虚构示例】甲旁减长期随访观察研究",
          "source": "ictrp",
          "phase": "观察性",
          "status": "登记状态，未核实",
          "area": "广州"
        },
        {
          "id": "t2",
          "title": "【虚构示例】甲旁减急性低钙发作频率研究",
          "source": "ctgov",
          "phase": "登记",
          "status": "登记状态，未核实",
          "area": "北京"
        }
      ],
      "pathway": [
        {
          "d": "2018-09-18",
          "phase": "确诊（三联征+基因确诊路径）",
          "text": "手足搐搦查血钙 1.62、血磷 2.35、PTH 5 后确诊，开始补钙补D",
          "detail": {
            "regimen": {
              "summary": "碳酸钙D3（元素钙 600 mg × 2/日）",
              "items": [
                [
                  "药名",
                  "碳酸钙D3片"
                ],
                [
                  "剂量原文",
                  "元素钙 600 mg × 2/日"
                ],
                [
                  "获批状态",
                  "未核实"
                ]
              ]
            },
            "metrics": {
              "summary": "确诊时血钙 1.62 mmol/L、PTH 5 pg/mL",
              "items": [
                [
                  "2018-09 血钙 Ca",
                  "1.62 mmol/L"
                ],
                [
                  "2018-09 PTH",
                  "5 pg/mL"
                ]
              ]
            },
            "imaging": {
              "summary": "本阶段未做影像",
              "items": [
                [
                  "说明",
                  "无记录"
                ]
              ]
            },
            "ae": {
              "summary": "无记录",
              "items": [
                [
                  "说明",
                  "无记录"
                ]
              ]
            },
            "support": {
              "summary": "无记录",
              "items": [
                [
                  "说明",
                  "无记录"
                ]
              ]
            }
          }
        },
        {
          "d": "2020-03-10",
          "phase": "第一次发作",
          "text": "手足搐搦急诊，才知道这叫急性低钙发作",
          "detail": {
            "regimen": {
              "summary": "维持原用药",
              "items": [
                [
                  "方案",
                  "未变更"
                ]
              ]
            },
            "metrics": {
              "summary": "血钙 1.52 mmol/L（原件未存）",
              "items": [
                [
                  "说明",
                  "当时化验原件未留存，只有口头转述"
                ]
              ]
            },
            "imaging": {
              "summary": "住院期间肾脏超声",
              "items": [
                [
                  "说明",
                  "报告未存档"
                ]
              ]
            },
            "ae": {
              "summary": "无新增",
              "items": [
                [
                  "说明",
                  "无记录"
                ]
              ]
            },
            "support": {
              "summary": "\"医生给了发作时的电话\"",
              "items": [
                [
                  "患者原话",
                  "这次医生给了值班电话，心里踏实多了"
                ]
              ]
            }
          }
        },
        {
          "d": "2024-11-18",
          "phase": "剂量调整（尿钙升高）",
          "text": "漏服+腹泻诱发口周麻木；医生下调维生素D",
          "detail": {
            "regimen": {
              "summary": "骨化三醇 0.5 µg × 2/日（医生下调后维持）",
              "items": [
                [
                  "药名",
                  "骨化三醇软胶囊"
                ],
                [
                  "剂量原文",
                  "0.5 µg × 2/日"
                ],
                [
                  "获批状态",
                  "未核实"
                ]
              ]
            },
            "metrics": {
              "summary": "发作时血钙 1.68 mmol/L；缓解后血磷 1.35 mmol/L",
              "items": [
                [
                  "发作时血钙 Ca",
                  "1.68 mmol/L"
                ],
                [
                  "缓解后血磷 P",
                  "1.35 mmol/L"
                ]
              ]
            },
            "imaging": {
              "summary": "缓解后肾脏超声",
              "items": [
                [
                  "报告原文",
                  "双肾未见结石，未见肾钙质沉着"
                ]
              ]
            },
            "ae": {
              "summary": "发作当天口周麻木",
              "items": [
                [
                  "记录",
                  "当天联系内分泌值班，静脉补钙后缓解"
                ]
              ]
            },
            "support": {
              "summary": "\"根本不知道漏服和腹泻会连在一起\"",
              "items": [
                [
                  "患者原话",
                  "根本不知道漏服药和拉肚子会把手麻招回来"
                ]
              ]
            }
          }
        },
        {
          "d": "2026-03-11",
          "phase": "骨密度随访",
          "text": "按医生节奏做 DXA 与化验",
          "detail": {
            "regimen": {
              "summary": "维持原用药",
              "items": [
                [
                  "方案",
                  "未变更"
                ]
              ]
            },
            "metrics": {
              "summary": "血钙 2.20 mmol/L，24h 尿钙 6.8 mmol/24h（贴近上限）",
              "items": [
                [
                  "2026-03 血钙 Ca",
                  "2.20 mmol/L"
                ],
                [
                  "2026-03 24h尿钙 uCa",
                  "6.8 mmol/24h"
                ]
              ]
            },
            "imaging": {
              "summary": "DXA 腰椎 T −1.2",
              "items": [
                [
                  "报告原文",
                  "腰椎 T −1.2（未判读）"
                ]
              ]
            },
            "ae": {
              "summary": "无新增",
              "items": [
                [
                  "说明",
                  "无记录"
                ]
              ]
            },
            "support": {
              "summary": "\"记下来就不慌\"",
              "items": [
                [
                  "患者原话",
                  "把每次的数记下来，去医院就不慌了"
                ]
              ]
            }
          }
        }
      ],
      "labs": [
        {
          "date": "2026-05-08",
          "items": [
            {
              "code": "Ca",
              "value": 2.22,
              "unit": "mmol/L",
              "refLow": null,
              "refHigh": 2.5,
              "lab": "外院报告（未印下限）"
            },
            {
              "code": "P",
              "value": 1.35,
              "unit": "mmol/L",
              "refLow": 0.8,
              "refHigh": 1.5,
              "lab": "区中心医院"
            },
            {
              "code": "PTH",
              "value": 8.1,
              "unit": "pg/mL",
              "refLow": 14,
              "refHigh": 70,
              "lab": "区中心医院"
            },
            {
              "code": "VD",
              "value": 24.2,
              "unit": "ng/mL",
              "refLow": 20,
              "refHigh": 60,
              "lab": "区中心医院"
            },
            {
              "code": "Mg",
              "value": 0.89,
              "unit": "mmol/L",
              "refLow": 0.66,
              "refHigh": 1.12,
              "lab": "区中心医院"
            },
            {
              "code": "uCa",
              "value": 6.8,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 7.5,
              "lab": "区中心医院"
            },
            {
              "code": "uP",
              "value": 20.3,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 26,
              "lab": "区中心医院"
            },
            {
              "code": "Alb",
              "value": 42,
              "unit": "g/L",
              "refLow": 39,
              "refHigh": 54,
              "lab": "区中心医院"
            },
            {
              "code": "Cr",
              "value": 58,
              "unit": "µmol/L",
              "refLow": 40,
              "refHigh": 84,
              "lab": "区中心医院"
            },
            {
              "code": "eGFR",
              "value": 105,
              "unit": "mL/min/1.73m²",
              "refLow": 90,
              "refHigh": 120,
              "lab": "区中心医院"
            }
          ]
        },
        {
          "date": "2026-06-08",
          "items": [
            {
              "code": "Ca",
              "value": 2.3,
              "unit": "mmol/L",
              "refLow": 2.1,
              "refHigh": 2.5,
              "lab": "区中心医院"
            },
            {
              "code": "P",
              "value": 1.43,
              "unit": "mmol/L",
              "refLow": 0.8,
              "refHigh": 1.5,
              "lab": "区中心医院"
            },
            {
              "code": "PTH",
              "value": 8.5,
              "unit": "pg/mL",
              "refLow": 14,
              "refHigh": 70,
              "lab": "区中心医院"
            },
            {
              "code": "VD",
              "value": 25,
              "unit": "ng/mL",
              "refLow": 20,
              "refHigh": 60,
              "lab": "区中心医院"
            },
            {
              "code": "Mg",
              "value": 0.88,
              "unit": "mmol/L",
              "refLow": 0.66,
              "refHigh": 1.12,
              "lab": "区中心医院"
            },
            {
              "code": "uCa",
              "value": 6.9,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 7.5,
              "lab": "区中心医院"
            },
            {
              "code": "uP",
              "value": 20.2,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 26,
              "lab": "区中心医院"
            },
            {
              "code": "Alb",
              "value": 43,
              "unit": "g/L",
              "refLow": 39,
              "refHigh": 54,
              "lab": "区中心医院"
            },
            {
              "code": "Cr",
              "value": 61,
              "unit": "µmol/L",
              "refLow": 40,
              "refHigh": 84,
              "lab": "区中心医院"
            },
            {
              "code": "eGFR",
              "value": 104,
              "unit": "mL/min/1.73m²",
              "refLow": 90,
              "refHigh": 120,
              "lab": "区中心医院"
            }
          ]
        },
        {
          "date": "2026-07-08",
          "items": [
            {
              "code": "Ca",
              "value": 2.32,
              "unit": "mmol/L",
              "refLow": 2.1,
              "refHigh": 2.5,
              "lab": "区中心医院"
            },
            {
              "code": "P",
              "value": 1.48,
              "unit": "mmol/L",
              "refLow": 0.8,
              "refHigh": 1.5,
              "lab": "区中心医院"
            },
            {
              "code": "PTH",
              "value": 9.1,
              "unit": "pg/mL",
              "refLow": 14,
              "refHigh": 70,
              "lab": "区中心医院"
            },
            {
              "code": "VD",
              "value": 27.4,
              "unit": "ng/mL",
              "refLow": 20,
              "refHigh": 60,
              "lab": "区中心医院"
            },
            {
              "code": "Mg",
              "value": 0.87,
              "unit": "mmol/L",
              "refLow": 0.66,
              "refHigh": 1.12,
              "lab": "区中心医院"
            },
            {
              "code": "uCa",
              "value": 7,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 7.5,
              "lab": "区中心医院"
            },
            {
              "code": "uP",
              "value": 21.3,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 26,
              "lab": "区中心医院"
            },
            {
              "code": "Alb",
              "value": 43,
              "unit": "g/L",
              "refLow": 39,
              "refHigh": 54,
              "lab": "区中心医院"
            },
            {
              "code": "Cr",
              "value": 61,
              "unit": "µmol/L",
              "refLow": 40,
              "refHigh": 84,
              "lab": "区中心医院"
            },
            {
              "code": "eGFR",
              "value": 100,
              "unit": "mL/min/1.73m²",
              "refLow": 90,
              "refHigh": 120,
              "lab": "区中心医院"
            }
          ]
        },
        {
          "date": "2026-08-08",
          "items": [
            {
              "code": "Ca",
              "value": 2.3,
              "unit": "mmol/L",
              "refLow": 2.1,
              "refHigh": 2.5,
              "lab": "区中心医院"
            },
            {
              "code": "P",
              "value": 1.54,
              "unit": "mmol/L",
              "refLow": 0.8,
              "refHigh": 1.5,
              "lab": "区中心医院"
            },
            {
              "code": "PTH",
              "value": 9.9,
              "unit": "pg/mL",
              "refLow": 14,
              "refHigh": 70,
              "lab": "区中心医院"
            },
            {
              "code": "VD",
              "value": 28.4,
              "unit": "ng/mL",
              "refLow": 20,
              "refHigh": 60,
              "lab": "区中心医院"
            },
            {
              "code": "Mg",
              "value": 0.87,
              "unit": "mmol/L",
              "refLow": 0.66,
              "refHigh": 1.12,
              "lab": "区中心医院"
            },
            {
              "code": "uCa",
              "value": 7,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 7.5,
              "lab": "区中心医院"
            },
            {
              "code": "uP",
              "value": 21.7,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 26,
              "lab": "区中心医院"
            },
            {
              "code": "Alb",
              "value": 43,
              "unit": "g/L",
              "refLow": 39,
              "refHigh": 54,
              "lab": "区中心医院"
            },
            {
              "code": "Cr",
              "value": 63,
              "unit": "µmol/L",
              "refLow": 40,
              "refHigh": 84,
              "lab": "区中心医院"
            },
            {
              "code": "eGFR",
              "value": 99,
              "unit": "mL/min/1.73m²",
              "refLow": 90,
              "refHigh": 120,
              "lab": "区中心医院"
            }
          ]
        },
        {
          "date": "2026-09-08",
          "items": [
            {
              "code": "Ca",
              "value": 2.38,
              "unit": "mmol/L",
              "refLow": 2.1,
              "refHigh": 2.5,
              "lab": "区中心医院"
            },
            {
              "code": "P",
              "value": 1.57,
              "unit": "mmol/L",
              "refLow": 0.8,
              "refHigh": 1.5,
              "lab": "区中心医院"
            },
            {
              "code": "PTH",
              "value": 10.5,
              "unit": "pg/mL",
              "refLow": 14,
              "refHigh": 70,
              "lab": "区中心医院"
            },
            {
              "code": "VD",
              "value": 30.3,
              "unit": "ng/mL",
              "refLow": 20,
              "refHigh": 60,
              "lab": "区中心医院"
            },
            {
              "code": "Mg",
              "value": 0.87,
              "unit": "mmol/L",
              "refLow": 0.66,
              "refHigh": 1.12,
              "lab": "区中心医院"
            },
            {
              "code": "uCa",
              "value": 7.2,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 7.5,
              "lab": "区中心医院"
            },
            {
              "code": "uP",
              "value": 22.1,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 26,
              "lab": "区中心医院"
            },
            {
              "code": "Alb",
              "value": 44,
              "unit": "g/L",
              "refLow": 39,
              "refHigh": 54,
              "lab": "区中心医院"
            },
            {
              "code": "Cr",
              "value": 69,
              "unit": "µmol/L",
              "refLow": 40,
              "refHigh": 84,
              "lab": "区中心医院"
            },
            {
              "code": "eGFR",
              "value": 93,
              "unit": "mL/min/1.73m²",
              "refLow": 90,
              "refHigh": 120,
              "lab": "区中心医院"
            }
          ]
        },
        {
          "date": "2026-10-08",
          "items": [
            {
              "code": "Ca",
              "value": 2.42,
              "unit": "mmol/L",
              "refLow": 2.1,
              "refHigh": 2.5,
              "lab": "区中心医院"
            },
            {
              "code": "P",
              "value": 1.59,
              "unit": "mmol/L",
              "refLow": 0.8,
              "refHigh": 1.5,
              "lab": "区中心医院"
            },
            {
              "code": "PTH",
              "value": 11.1,
              "unit": "pg/mL",
              "refLow": 14,
              "refHigh": 70,
              "lab": "区中心医院"
            },
            {
              "code": "VD",
              "value": 30.8,
              "unit": "ng/mL",
              "refLow": 20,
              "refHigh": 60,
              "lab": "区中心医院"
            },
            {
              "code": "Mg",
              "value": 0.87,
              "unit": "mmol/L",
              "refLow": 0.66,
              "refHigh": 1.12,
              "lab": "区中心医院"
            },
            {
              "code": "uCa",
              "value": 7.4,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 7.5,
              "lab": "区中心医院"
            },
            {
              "code": "uP",
              "value": 23.3,
              "unit": "mmol/24h",
              "refLow": 0,
              "refHigh": 26,
              "lab": "区中心医院"
            },
            {
              "code": "Alb",
              "value": 43,
              "unit": "g/L",
              "refLow": 39,
              "refHigh": 54,
              "lab": "区中心医院"
            },
            {
              "code": "Cr",
              "value": 72,
              "unit": "µmol/L",
              "refLow": 40,
              "refHigh": 84,
              "lab": "区中心医院"
            },
            {
              "code": "eGFR",
              "value": 93,
              "unit": "mL/min/1.73m²",
              "refLow": 90,
              "refHigh": 120,
              "lab": "区中心医院"
            }
          ]
        }
      ]
    }
  ],
  "trialMatch": {
    "A": [
      {
        "pct": 50,
        "band": "needs_info",
        "bandLabel": "需补充信息",
        "hardUnmet": 0,
        "hardUnmetRules": [],
        "recordId": "t1",
        "title": "【虚构示例】甲旁减 PTH 替代治疗随访研究",
        "sourceId": "ctgov",
        "recruitmentStatus": "登记状态，未核实",
        "statusNote": "登记 ≠ 有效 ≠ 安全 ≠ 可入组",
        "healthyVolunteer": false,
        "counts": {
          "satisfied": 1,
          "conflict": 0,
          "undetermined": 1
        },
        "decidable": 1,
        "total": 2,
        "rows": [
          {
            "tier": "satisfied",
            "rule": "入选：登记病种与本人诊断一致",
            "mine": "甲状旁腺功能减退症（甲旁减）",
            "hard": true,
            "source": "本工作台只服务甲旁减患者",
            "why": "条目要求\"有这一项\"，本机记录：甲状旁腺功能减退症（甲旁减）"
          },
          {
            "tier": "undetermined",
            "rule": "纳入 / 排除标准原文",
            "mine": null,
            "source": null,
            "why": "本项目采集只到标题/登记号/状态，未抓纳入排除原文——这一条必须回去看登记页"
          }
        ]
      }
    ],
    "B": [
      {
        "pct": 50,
        "band": "needs_info",
        "bandLabel": "需补充信息",
        "hardUnmet": 0,
        "hardUnmetRules": [],
        "recordId": "t1",
        "title": "【虚构示例】甲旁减长期随访观察研究",
        "sourceId": "ictrp",
        "recruitmentStatus": "登记状态，未核实",
        "statusNote": "登记 ≠ 有效 ≠ 安全 ≠ 可入组",
        "healthyVolunteer": false,
        "counts": {
          "satisfied": 1,
          "conflict": 0,
          "undetermined": 1
        },
        "decidable": 1,
        "total": 2,
        "rows": [
          {
            "tier": "satisfied",
            "rule": "入选：登记病种与本人诊断一致",
            "mine": "甲状旁腺功能减退症（甲旁减）",
            "hard": true,
            "source": "本工作台只服务甲旁减患者",
            "why": "条目要求\"有这一项\"，本机记录：甲状旁腺功能减退症（甲旁减）"
          },
          {
            "tier": "undetermined",
            "rule": "纳入 / 排除标准原文",
            "mine": null,
            "source": null,
            "why": "本项目采集只到标题/登记号/状态，未抓纳入排除原文——这一条必须回去看登记页"
          }
        ]
      },
      {
        "pct": 50,
        "band": "needs_info",
        "bandLabel": "需补充信息",
        "hardUnmet": 0,
        "hardUnmetRules": [],
        "recordId": "t2",
        "title": "【虚构示例】甲旁减急性低钙发作频率研究",
        "sourceId": "ctgov",
        "recruitmentStatus": "登记状态，未核实",
        "statusNote": "登记 ≠ 有效 ≠ 安全 ≠ 可入组",
        "healthyVolunteer": false,
        "counts": {
          "satisfied": 1,
          "conflict": 0,
          "undetermined": 1
        },
        "decidable": 1,
        "total": 2,
        "rows": [
          {
            "tier": "satisfied",
            "rule": "入选：登记病种与本人诊断一致",
            "mine": "甲状旁腺功能减退症（甲旁减）",
            "hard": true,
            "source": "本工作台只服务甲旁减患者",
            "why": "条目要求\"有这一项\"，本机记录：甲状旁腺功能减退症（甲旁减）"
          },
          {
            "tier": "undetermined",
            "rule": "纳入 / 排除标准原文",
            "mine": null,
            "source": null,
            "why": "本项目采集只到标题/登记号/状态，未抓纳入排除原文——这一条必须回去看登记页"
          }
        ]
      }
    ]
  },
  "snapshotMeta": null
}
  root.DEMO = DEMO
})(typeof window !== 'undefined' ? window : globalThis)
