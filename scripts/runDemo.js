import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateThreeWayDraft } from '../src/t1Assistant.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const EXPORT_DIR = path.resolve(__dirname, '../data/exports');
fs.mkdirSync(EXPORT_DIR, { recursive: true });

const drafts = [
  generateThreeWayDraft({
    caseId: 'Case_A01',
    timeStr: '15:30',
    isStableElder: true,
    deltaNote: '下午茶多喝水 150cc，主動參與懷舊唱歌'
  }),
  generateThreeWayDraft({
    caseId: 'Case_B04',
    timeStr: '14:20',
    isStableElder: false,
    rawInput: '午睡起床後表示頭暈，已協助坐姿休息並飲用溫開水'
  })
];

const outPath = path.join(EXPORT_DIR, '2026-12-09_T1三方草稿輸出.json');
fs.writeFileSync(outPath, JSON.stringify(drafts, null, 2), 'utf8');

console.log('=== T1 單獨版：一次輸入三方輸出測試 ===');
drafts.forEach((d) => {
  console.log(`\n[${d.caseId}] (${d.mode})`);
  console.log('  照顧日誌：', d.careLogDraft);
  console.log('  護理紀錄：', d.nursingNoteDraft);
  console.log('  交班事項：', d.shiftHandoverDraft);
});
console.log('\n✅ 已匯出至：', outPath);
