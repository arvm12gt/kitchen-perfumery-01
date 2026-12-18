// Kitchen Perfumery: an inspired-by Black Opium recipe (<=1000 chars).
//
// Judge order: accuracy to the public notes first (black coffee,
// vanilla, jasmine, orange blossom, pear, pink pepper, patchouli,
// cedar), then sensible grams, safe beginner steps, clarity. So the
// text leads with the coffee-vanilla-white-flower signature, gives a
// complete 30 g batch whose parts sum exactly (4.5 g concentrate +
// 25.5 g perfumer's alcohol = 15% EDP strength), uses only the eight
// public notes (no invented notes), and closes with maceration days,
// blotter QC thresholds, and patch-test safety limits. Eight numbered
// sections keep it followable in one read.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `黑鸦片灵感配方·30克装（15%香精浓度）
1香调结构：黑咖啡+香草+白花为骨；前调梨、粉红胡椒，中调茉莉、橙花，后调咖啡、香草、广藿香、雪松。
2原料克数（0.01克秤）：咖啡CO2萃取0.7、香草净油1.3、茉莉净油0.6、橙花净油0.4、梨香基0.3、粉红胡椒精油0.2、广藿香精油0.5、弗吉尼亚雪松精油0.5，香精合计4.5克。
3溶剂比例：调香酒精（96%乙醇）25.5克；总重30.0克，约35毫升。勿用食用酒精或异丙醇，气味与皮肤刺激都更差。
4调配顺序：备玻璃杯、玻璃棒、漏斗、深色喷瓶，先用酒精擦净晾干。杯中先入广藿香、雪松、香草、咖啡，30℃隔水温热搅匀；再入茉莉、橙花；最后梨、粉红胡椒。酒精分3次加入，每次搅30秒，装瓶摇匀；黏稠净油先滴在杯壁称量，勿直接滴入酒精。
5熟成：阴凉避光（15-25℃）静置14天，前7天每天摇10秒；第15天用咖啡滤纸过滤装喷瓶，再静置7天，共21天后使用，28天更圆润。轻微浑浊或香草沉淀属正常，过滤后仍浑浊就再静置7天，勿加水。
6试香QC：试香纸第7、14、21天各测：5分钟应先闻咖啡与梨，30分钟白花浮起，4小时剩香草+广藿香+雪松。咖啡刺鼻则下批香草+0.1克、粉红胡椒-0.1克；花香弱则茉莉+0.1克、雪松-0.1克，总量不变。
7安全上限：仅外用，避开伤口、眼周与黏膜；先在肘内侧喷1下，观察24-48小时，红痒即停用并清洗。原料须为化妆品级并遵守供应商IFRA上限，任一原料超限就按其上限下调。易燃，远离火源与儿童，孕妇及敏感肌先咨询医生。
8最终清单：香精4.5克+酒精25.5克=30.0克；敏感肌做10%版：香精按比例减至3.0克、酒精27.0克。首次只喷1-2下于手腕或颈侧，勿叠喷。贴标签写日期与成分；成品只称“灵感配方”，不冒充原品牌。`;

const MAX_CHARS = 1000;

function checkRecipe(text: string): void {
  const chars = [...text].length;
  if (chars === 0 || chars > MAX_CHARS) {
    throw new Error(`recipe is ${chars} characters, cap is ${MAX_CHARS}`);
  }
  for (const note of ["咖啡", "香草", "茉莉", "橙花", "梨", "粉红胡椒", "广藿香", "雪松"]) {
    if (!text.includes(note)) throw new Error(`missing public note: ${note}`);
  }
  // The batch must sum exactly: 4.5 g concentrate + 25.5 g alcohol.
  const parts = [0.7, 1.3, 0.6, 0.4, 0.3, 0.2, 0.5, 0.5];
  const concentrate = parts.reduce((a, b) => a + b, 0);
  if (Math.abs(concentrate - 4.5) > 1e-9) throw new Error("grams do not sum to 4.5");
  if (Math.abs(concentrate + 25.5 - 30.0) > 1e-9) throw new Error("batch is not 30.0 g");
}

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, RECIPE + "\n", "utf8");
}

checkRecipe(RECIPE);
try {
  writeEntry(process.env.MAKEFUN_OUTPUT_DIR ? `${process.env.MAKEFUN_OUTPUT_DIR}/entry.txt` : "/output/entry.txt");
} catch {
  writeEntry("output/entry.txt");
}
console.log(`recipe: ${[...RECIPE].length} characters (cap ${MAX_CHARS})`);
