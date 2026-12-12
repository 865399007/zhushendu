# 诸神渡 · 批量模拟与参数分析

使用 Node.js 18 或更高版本，从项目根目录运行。批量模拟与浏览器客户端共用状态更新逻辑，按 1/30 秒的固定步长执行，无需加载三维渲染器。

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

本机分析界面仅监听 `127.0.0.1`，默认地址为 http://127.0.0.1:8361/ 。可运行 `npm run balance:lab -- 8362` 更换端口。静态站点构建不包含分析后台和实验报告。

一般命令使用 `key=value` 参数。快速检查 `balance:smoke` 按顺序接收样本总数、工作线程数、输出目录和起始种子。样本总数须为偶数。浏览器测试可用 `CHROME_PATH` 指定 Chrome，或安装 Playwright Chromium。

## 复现实验

- 每个种子运行两次，第二次交换双方位置。比较两套参数时保持种子、输入和策略一致，并使用不同的输出目录。
- 按 Ctrl+C 中断后，使用原命令和原目录恢复。保留 `manifest.json` 中的核心指纹及运行配置，避免混用不同版本的数据。
- 使用 `replay` 指定输出目录和样本编号，按 `replays/N.json` 记录的操作序列复现。单个样本的执行上限为 60 秒或 5402 步。
- 对比报告通过 1000 次 bootstrap 重采样估计置信区间。筛选参数后，使用独立种子再次验证。结论仅适用于实际抽取的输入和策略组合。
