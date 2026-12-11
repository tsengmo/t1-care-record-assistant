/**
 * T1 單獨版：一次輸入、多處輸出照顧紀錄助理
 * 對應痛點：痛點 1（多處登打）、痛點 2（穩定長輩重複鍵入）、痛點 4（突發事件回溯）
 */

export const T1_DISCLAIMER =
  '本內容為 AI 草擬稿，須由專業照服員/護理師/社工審閱確認後方可入檔。';

// 穩定長輩預設平日基準（供差異式紀錄 Delta Logging 使用）
const BASELINE_TEMPLATES = {
  Case_A01: '精神佳、進食正常（三餐皆完食）、無跌倒或情緒異常、如廁規律。',
  Case_A02: '日間作息穩定、配合復能活動、情緒平穩、無特殊不適。'
};

/**
 * 單次原始照顧事件 → 同時產出「照顧日誌」、「護理紀錄」、「交班事項」三方草稿
 */
export function generateThreeWayDraft({ caseId, timeStr, rawInput, isStableElder = false, deltaNote = '' }) {
  if (isStableElder) {
    const baseline = BASELINE_TEMPLATES[caseId] || '日間作息與進食、排泄狀況維持平日基準。';
    const delta = deltaNote ? `今日異動補充：${deltaNote}。` : '今日無特殊異動。';
    return {
      mode: 'Delta Logging（差異式紀錄）',
      caseId,
      timeStr,
      reviewStatus: 'DRAFT（待人工審閱）',
      careLogDraft: `${timeStr} ${caseId}：${baseline}${delta}`,
      nursingNoteDraft: `${caseId} 整體狀況與前日基準一致；${delta}`,
      shiftHandoverDraft: `${caseId}：狀況穩定（${delta}），維持常規照護。`,
      disclaimer: T1_DISCLAIMER
    };
  }

  return {
    mode: 'Single-Input Multi-Output（一次輸入三方輸出）',
    caseId,
    timeStr,
    reviewStatus: 'DRAFT（待人工審閱）',
    careLogDraft: `${timeStr} ${caseId}：${rawInput}，照服員已依現場流程協助並持續觀察。`,
    nursingNoteDraft: `${timeStr} ${caseId} 紀錄：${rawInput}。建議護理師評估是否需複測生命徵象並追蹤後續變化（不做醫療診斷）。`,
    shiftHandoverDraft: `[追蹤] ${caseId}（${timeStr}）：${rawInput}，請接班同仁持續留意。`,
    disclaimer: T1_DISCLAIMER
  };
}
