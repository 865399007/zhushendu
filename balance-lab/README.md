# 诸神渡 · 数值平衡实验室

从项目根目录运行，Node 18+。批量模拟使用 Node 内置模块，无需浏览器。后台仅监听 127.0.0.1，不属于正式站点构建。

## 仓库审计与共享边界

| 入口 | 实际行为与复用 |
| --- | --- |
| battle.js | 仅保留 62 张卡牌定义；沿用 0–113 中的历史 ID，删除的 ID 留空，8 文明、40 英雄、10 兵种、5 建筑、7 消耗。文明是标签，正式卡组允许混编。实验中用 3 本文明英雄＋5 中立卡定义文明样本，不能外推为该文明所有牌组。 |
| game.js | Three.js 场景、预览、输入、音效、顿帧均在表现层。正式客户端按 1/30 秒调用 step；实验室直接调用 battle、valid、play、step，正式 decide 用作战术 AI。额外伤害与治疗观察钩子只采集结算值。 |
| battle.js / battle() | 3 张地图，双方各 1 城 2 塔；8 张不重复卡、4 张手牌、初始 6 能量、上限 10。常规 120 秒，必要时加时 60 秒。胜负直接读取正式 result。自动双方决策时关闭内部敌方计时器，避免敌方重复行动。 |
| campaign-stages.js / lobby.js | 8 章共 48 个节点，「群雄逐鹿」与「奥林匹斯」各六关可玩。campaign 命令通过正式 stageBattle 和 step 运行关卡开局、敌军及玩家策略，并记录各套牌的实际胜负。其余 36 关显示 N/A。 |
| campaign-rules.js / local-campaign.js / campaign-server.js | 存档、货币、联网和战后结算不参与模拟。浏览器回归使用临时存档。 |
| balance-sampling.mjs / balance.test.mjs | 现有抽样已有换边和固定步长，但没有完整命令回放、断点和对比报告。原有回归继续保留。 |

## 命令

```sh
npm run balance:smoke -- 10 2 reports/smoke 42
npm run balance -- sim pairs=50 seed=42 map=0 level=1 policy=fixed ai=strategic workers=4 dir=reports/fixed
npm run balance -- matrix pairs=50 ai=tactical workers=4 dir=reports/civilizations
npm run balance -- scenario mode=equal-cost a=0 b=11 map=0 dir=reports/equal-cost
npm run balance -- counter mode=duel a=0 map=0 dir=reports/card-counter
npm run balance -- synergy a=0 b=4 pairs=16 workers=4 dir=reports/interaction
npm run balance -- campaign dir=reports/stages
npm run balance -- replay dir=reports/civilizations id=100
npm run balance -- optimize a=0 key=hp seed=440 pairs=8 workers=4 dir=reports/candidates
npm run balance -- compare dir=reports/candidates/validation-base candidate=reports/candidates/validation-candidate
npm run balance:lab
npm test
npm run balance:test
node balance-lab/browser.test.mjs
```

后台地址为 http://127.0.0.1:8361/ 。端口可用 `npm run balance:lab -- 8362` 修改。命令参数采用 key=value，唯独 smoke 使用位置参数「总场数 worker 输出目录 起始种子」。smoke 总场数必须为偶数。浏览器测试可通过 CHROME_PATH 指定已安装 Chrome，或先安装 Playwright Chromium。使用 npm run build:pages 只构建正式客户端，不发布。

## 运行与复现

- 每个种子换边两局；矩阵的 pairs 指每个无序文明对的种子数。50 对 × 2 局 × 36 组合为 Quick 的 3,600 局。固定实验可选择正式默认敌我套牌；随机模式从启用池无放回采样。矩阵轮换随机、低费、高费、人海、远程、防守、建筑、分兵构筑偏好。
- RandomAI 每秒从合法候选落点、等待中抽选。TacticalAI 调用正式 decide。StrategicAI 评估可见兵力、两路威胁、近期敌方公开支出和己方下次轮转可负担的配合；是浅层策略估值，没有读取对手手牌或未来随机数。对局可配置 AI、地图、费用构筑、等级、种子。
- manifest 保存核心指纹、实际卡组、地图、种子及隔离参数；replays/N.json 保存部署命令、事件摘要、状态哈希、单位与交战统计。按 seed 重新采样和按命令重放是两条不同的验收路径。回放按 engine 指纹校验，并比对逐 tick 事件摘要与关键状态。跨引擎不保证复现。
- 支持 Ctrl+C 或后台取消。每场原子写入，复用相同输出目录和参数可续跑；出现错误时保留失败配置与原因并在下次重试。目录指纹不符时请使用新目录。多 worker 独立运行，最终结果按 match ID 排序。硬超时为单局 60 秒墙钟时间，正常步数上限 5,402。
- 实验候选仅在独立 worker 的卡牌对象上临时生效，finally 恢复。P3 在同一批种子上比较 ±5%、±10% 生命或伤害，再在独立种子上验证入选值。该目标只衡量限定场景得分率，样本小或无法保持克制关系时，结果只用于排查。禁止据此自动覆盖正式卡牌。

## 数据口径与限制

- 伤害来自实际 HP 扣减，溢出单列；盾值记本击实际阻挡的潜在伤害。不把盾、治疗、控制折算成同一伤害分数。命令的 playIndex 可连接卡牌、单位、击杀、城塔伤害及费用。回放帧包含采样位置和观察到的打击记录；同卡召唤的各实体有独立回放 ID。units 存活时间按 tick 累加，人海的有效 DPS 分母是总单位秒，不是单张卡的墙钟时间。
- scenario 模式有 duel、equal-cost、distance、swarm、siege、spell、support、split。使用正式城塔、初始资源、有效位置和索敌，测试包含互换阵地。记录残血、命中与首杀时刻、伤害、吸收、费用和正式交战结算。60 秒观察窗后仍存活按删失解读。equal-cost 只比较两张同费用卡，不自动凑一队等费兵。支援有同核心单位的有/无支援对照和预热；无法合法部署则 N/A。
- counter 扫描指定卡对全部 62 张的场景，格子显示平均有效伤害，可钻取双方原始记录。它不是整局胜率。synergy 比较两个同类型同费替换位的四组牌，用 A+B − A − B + 基线计算得分增量；没有合法替换位返回 N/A。同类型同费尚不能保证技能定位完全相同。
- 文明矩阵报告有效 W/N、D/N、得分率和正方位置得分。95% 区间按成对种子进行 1,000 次 bootstrap；低置信度及异常阈值见 thresholds.json。单元格来自共享对手/构筑样本，发现是多重筛查结果，建议用独立种子复验。civilizations.json 对非镜像对手等权平均，镜像单列。
- summary.json 记录本次执行数量、墙钟耗时、吞吐、进程定时采样 RSS 峰值（含 worker）、有效/异常局；cards.csv 记录真实部署使用、击杀、塔伤与费用收益。matches.jsonl 和 findings.json 可用于版本比较与证据定位。
- 目前对击退持续时间、能量、非有限状态、单位/事件增长与 tick 上限有检查。减速不等于硬控；对牵引「避免了多少塔伤」等反事实量不能从一次回放直接得出。synergy 加 c=卡牌ID 可运行三卡八组换位对照。三卡以上组合、真人胜率目标和所有独立对照尚未验证。
- P3 工作流仅在本地编写和测试；推送后才会运行托管 CI。完整/Deep 规模测试按需执行。后台、CI 和实验报告不加入玩家菜单或 Pages。
