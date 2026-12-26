# T1 一次輸入多處輸出照顧紀錄助理

照服員只需輸入一次照顧事件，本工具即自動同時產出「照顧日誌」、「護理紀錄」、「交班事項」三份草稿，解決長照現場多處重複登打的問題；針對狀況穩定的長輩另提供「差異式紀錄（Delta Logging）」，平日只需記錄與基準的差異，大幅減少重複鍵入。本工具對應 115 智慧雨林人才培育計畫之技術痛點 1（多處登打）、痛點 2（穩定長輩重複鍵入）、痛點 4（突發事件回溯）。

> ⚠️ 重要聲明：本工具產出之內容皆為草擬稿，須由專業照服員／護理師／社工審閱確認後方可入檔；護理紀錄草稿不做醫療診斷，僅建議護理師評估是否需複測生命徵象並追蹤後續變化。

## 檔案說明

| 檔案 | 說明 |
| --- | --- |
| `src/t1Assistant.js` | 核心邏輯：`generateThreeWayDraft()`，一次輸入產出三方草稿；內含穩定長輩平日基準（`BASELINE_TEMPLATES`，目前為 Case_A01、Case_A02）與免責聲明常數 |
| `scripts/runDemo.js` | 示範腳本：執行兩筆範例（穩定長輩 Case_A01 差異式紀錄、一般事件 Case_B04），將結果印出並寫入 `data/exports/` |
| `package.json` | 專案設定（ESM、零依賴），提供 `npm run demo` 指令 |
| `data/exports/2026-12-09_T1三方草稿輸出.json` | 2026-12-09 執行 `runDemo.js` 產出的三方草稿範例輸出 |
| `docs/程式及步驟.md` | 原始程式及步驟說明文件 |
| `index.html` | 瀏覽器版：不需安裝 Node.js，直接以瀏覽器開啟即可使用的網頁介面，核心邏輯與 `src/t1Assistant.js` 相同 |

## 使用方式 / 安裝步驟

本專案為純軟體、零依賴的 Node.js（ESM）專案，不需安裝任何套件。

### 方式一：命令列（Node.js）

1. 確認已安裝 Node.js（建議 v18 以上；本機測試為 v24.22.1）。
2. 進入專案目錄後直接執行示範腳本：

```bash
node scripts/runDemo.js
# 或
npm run demo
```

執行後會在終端機印出兩筆範例的三方草稿，並將結果寫入 `data/exports/2026-12-09_T1三方草稿輸出.json`（同名檔案會被覆寫）。

### 方式二：瀏覽器（不需安裝）

直接以瀏覽器開啟專案根目錄的 `index.html`，即可在網頁上輸入個案編號、時間與照顧事件，產生三方草稿。網頁版不需伺服器、不需安裝，資料皆在本機瀏覽器內處理，不會上傳。

### 在程式中使用

```js
import { generateThreeWayDraft } from './src/t1Assistant.js';

// 一般事件：一次輸入，三方輸出
const draft = generateThreeWayDraft({
  caseId: 'Case_B04',
  timeStr: '14:20',
  isStableElder: false,
  rawInput: '午睡起床後表示頭暈，已協助坐姿休息並飲用溫開水'
});

// 穩定長輩：差異式紀錄，只需補充今日異動
const deltaDraft = generateThreeWayDraft({
  caseId: 'Case_A01',
  timeStr: '15:30',
  isStableElder: true,
  deltaNote: '下午茶多喝水 150cc，主動參與懷舊唱歌'
});
```

`generateThreeWayDraft()` 回傳物件包含 `mode`（紀錄模式）、`caseId`、`timeStr`、`reviewStatus`（固定為 `DRAFT（待人工審閱）`）、`careLogDraft`（照顧日誌草稿）、`nursingNoteDraft`（護理紀錄草稿）、`shiftHandoverDraft`（交班事項草稿）與 `disclaimer`（免責聲明）。

## 技術棧

- Node.js（ESM，`type: "module"`）
- JavaScript（零依賴，無第三方套件）
- 瀏覽器版：純 HTML + CSS + JavaScript（無框架、無外部資源，可離線開啟）

## 台語語音模組（Breeze 4 整合方向）

老人長照場域很多長輩習慣講台語。本專案規劃整合 **Breeze 4** 台語語音辨識（台大學生發起、聯發創新基地與聯發科教育基金會支持的台語 ASR 共創計畫）：長輩用台語口述身體狀況與需求，辨識成文字後直接當照顧紀錄的輸入，一次產出照顧／護理紀錄與交班草稿，照護者不用逐字抄寫。

- 計畫介紹：https://mashdigi.com/breeze-4-taiwanese-ai-project/
- **整合方式**：模型本體不塞進本 repo，改用 API 呼叫或官方下載連結取得模型後推論；本專案只負責錄音、接收辨識文字與後續處理。
- **狀態**：待 Breeze 4 釋出可用模型／API 後接上，目前功能不受影響。

## 展示與下載

- 線上展示（GitHub Pages）：https://tsengmo.github.io/t1-care-record-assistant/
- 下載最新版（APK／EXE）：https://github.com/tsengmo/t1-care-record-assistant/releases/latest
