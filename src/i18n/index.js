// 非官方台灣繁體中文 i18n：預設 zh-TW，?lang=en 切回英文。
// 以批次 MutationObserver 翻譯介面文字節點與 aria-label/title/placeholder；
// 任務/專案/里程碑/標籤/成員名稱、留言、說明、簡報、附件名、搜尋片段、
// 範例內容與程式碼一律跳過，不翻譯使用者內容。
import { zhTW } from "./zh-TW.js";
import { en } from "./en.js";

const catalogs = { "zh-TW": zhTW, en };
let locale = "zh-TW";

export function setLocale(next) {
  locale = catalogs[next] ? next : "zh-TW";
  if (typeof document !== "undefined") {
    document.documentElement.lang = locale === "en" ? "en" : "zh-Hant-TW";
    document.title = locale === "en" ? "Project Management" : "專案管理（非官方台灣繁體中文版）";
  }
}
export function getLocale() { return locale; }

// 動態字串（數量、名稱插入）的語意翻譯規則；名稱本身不翻譯。
const col = (s) => zhTW[s] || s;
const patterns = [
  [/^(\d+) tasks?$/, (m) => `${m[1]} 個任務`],
  [/^(\d+) projects?$/, (m) => `${m[1]} 個專案`],
  [/^(\d+) columns?$/, (m) => `${m[1]} 個欄位`],
  [/^(\d+) labels?$/, (m) => `${m[1]} 個標籤`],
  [/^(\d+) members?$/, (m) => `${m[1]} 位成員`],
  [/^(\d+) milestones?$/, (m) => `${m[1]} 個里程碑`],
  [/^(\d+) comments?$/, (m) => `${m[1]} 則留言`],
  [/^(\d+) attachments?$/, (m) => `${m[1]} 個附件`],
  [/^(\d+) checklist items$/, (m) => `${m[1]} 個檢查清單項目`],
  [/^(\d+) selected$/, (m) => `已選取 ${m[1]} 個`],
  [/^(\d+) overdue$/, (m) => `${m[1]} 個已逾期`],
  [/^(\d+) of (\d+) tasks done$/, (m) => `${m[2]} 個任務中已完成 ${m[1]} 個`],
  [/^(\d+)\/(\d+) tasks done$/, (m) => `${m[1]}/${m[2]} 個任務已完成`],
  [/^Checklist: (\d+) of (\d+) done$/, (m) => `檢查清單：${m[2]} 項中已完成 ${m[1]} 項`],
  [/^Checklist (\d+) of (\d+) done\.$/, (m) => `檢查清單 ${m[2]} 項中已完成 ${m[1]} 項。`],
  [/^\((\d+) of (\d+) tasks\)$/, (m) => `（${m[2]} 個任務中的 ${m[1]} 個）`],
  [/^(\d+) of (\d+) tasks \(filter applied\)$/, (m) => `${m[2]} 個任務中的 ${m[1]} 個（已套用篩選）`],
  [/^(\d+) of (\d+) tasks match the filter$/, (m) => `${m[2]} 個任務中有 ${m[1]} 個符合篩選`],
  [/^Showing the first (\d+) of (\d+) matching tasks\.$/, (m) => `顯示 ${m[2]} 個符合任務中的前 ${m[1]} 個。`],
  [/^(\d+) matches\. Showing the first (\d+)\.$/, (m) => `${m[1]} 個符合結果。顯示前 ${m[2]} 個。`],
  [/^Archived \((\d+)\)$/, (m) => `已封存（${m[1]}）`],
  [/^Archived tasks \((\d+)\)$/, (m) => `已封存的任務（${m[1]}）`],
  [/^Trash \((\d+)\)$/, (m) => `垃圾桶（${m[1]}）`],
  [/^Unscheduled \((\d+)\)$/, (m) => `未排程（${m[1]}）`],
  [/^Open \((\d+)\)$/, (m) => `開啟（${m[1]}）`],
  [/^Due (.+)$/, (m) => `截止 ${m[1]}`],
  [/^due (.+)$/, (m) => `截止 ${m[1]}`],
  [/^Due (.+)\. Change the due date$/, (m) => `截止 ${m[1]}。變更截止日期`],
  [/^In (\d+) days?$/, (m) => `${m[1]} 天後`],
  [/^(\d+) days? overdue$/, (m) => `逾期 ${m[1]} 天`],
  [/^(\d+)m ago$/, (m) => `${m[1]} 分鐘前`],
  [/^(\d+)h ago$/, (m) => `${m[1]} 小時前`],
  [/^(\d+)d ago$/, (m) => `${m[1]} 天前`],
  [/^Assigned to (.+)$/, (m) => `指派給 ${m[1]}`],
  [/^Assigned to (.+)\.$/, (m) => `指派給 ${m[1]}。`],
  [/^Milestone: (.+)$/, (m) => `里程碑：${m[1]}`],
  [/^Label (.+)$/, (m) => `標籤 ${m[1]}`],
  [/^Member (.+)$/, (m) => `成員 ${m[1]}`],
  [/^Column (.+)$/, (m) => `欄位 ${col(m[1])}`],
  [/^Column for (.+)$/, (m) => `${m[1]} 的欄位`],
  [/^Columns in (.+)$/, (m) => `${m[1]} 中的欄位`],
  [/^New task in (.+)$/, (m) => `在「${col(m[1])}」新增任務`],
  [/^Options for (.+)$/, (m) => `「${m[1]}」的選項`],
  [/^Open (.+)$/, (m) => `開啟 ${m[1]}`],
  [/^Delete (.+)$/, (m) => `刪除 ${m[1]}`],
  [/^Delete "(.+)"\?$/, (m) => `要刪除「${m[1]}」嗎？`],
  [/^Delete “(.+)”\?$/, (m) => `要刪除「${m[1]}」嗎？`],
  [/^Delete label "(.+)"\?$/, (m) => `要刪除標籤「${m[1]}」嗎？`],
  [/^Delete label (.+)$/, (m) => `刪除標籤 ${m[1]}`],
  [/^Delete template (.+)$/, (m) => `刪除範本 ${m[1]}`],
  [/^Delete (.+) forever$/, (m) => `永久刪除 ${m[1]}`],
  [/^Delete "(.+)" forever\?$/, (m) => `要永久刪除「${m[1]}」嗎？`],
  [/^Remove (.+)$/, (m) => `移除 ${m[1]}`],
  [/^Remove (.+)\?$/, (m) => `要移除 ${m[1]} 嗎？`],
  [/^Rename (.+)$/, (m) => `重新命名 ${m[1]}`],
  [/^Restore (.+)$/, (m) => `還原 ${m[1]}`],
  [/^Unarchive (.+)$/, (m) => `取消封存 ${m[1]}`],
  [/^Select (.+)$/, (m) => `選取 ${m[1]}`],
  [/^Show (.+)$/, (m) => `顯示 ${m[1]}`],
  [/^Export (.+)$/, (m) => `匯出 ${m[1]}`],
  [/^Download (.+)$/, (m) => `下載 ${m[1]}`],
  [/^Sort by (.+)$/, (m) => `依${col(m[1])}排序`],
  [/^grouped by (.+)$/, (m) => `依${col(m[1])}分組`],
  [/^sorted by (.+)$/, (m) => `已依${col(m[1])}排序`],
  [/^(.+) priority$/, (m) => `${col(m[1])}優先順序`],
  [/^Priority for (.+)$/, (m) => `「${m[1]}」的優先順序`],
  [/^Due date for (.+)$/, (m) => `「${m[1]}」的截止日期`],
  [/^Set a due date for (.+)$/, (m) => `為「${m[1]}」設定截止日期`],
  [/^Keep (.+) as text$/, (m) => `將 ${m[1]} 保留為文字`],
  [/^Keep “(.+)” as text$/, (m) => `將「${m[1]}」保留為文字`],
  [/^New label “(.+)”$/, (m) => `新標籤「${m[1]}」`],
  [/^No project matches “(.+)”$/, (m) => `沒有專案符合「${m[1]}」`],
  [/^No task title matches “(.+)”\.$/, (m) => `沒有任務標題符合「${m[1]}」。`],
  [/^Nothing matches “(.+)”\.$/, (m) => `沒有任何內容符合「${m[1]}」。`],
  [/^Saved “(.+)”$/, (m) => `已儲存「${m[1]}」`],
  [/^Saved to (.+)$/, (m) => `已儲存到 ${m[1]}`],
  [/^Uploading (.+)…$/, (m) => `正在上傳 ${m[1]}…`],
  [/^Could not upload "(.+)"$/, (m) => `無法上傳「${m[1]}」`],
  [/^"(.+)" is over 20 MB$/, (m) => `「${m[1]}」超過 20 MB`],
  [/^"(.+)" moved to (.+)$/, (m) => `「${m[1]}」已移到 ${col(m[2])}`],
  [/^Moved "(.+)" to (.+), position (\d+) of (\d+)$/, (m) => `已將「${m[1]}」移到 ${col(m[2])}，位置 ${m[3]}/${m[4]}`],
  [/^Moved column "(.+)" to position (\d+)$/, (m) => `已將欄位「${m[1]}」移到位置 ${m[2]}`],
  [/^Column deleted\. (\d+) tasks? moved to (.+)$/, (m) => `欄位已刪除。${m[1]} 個任務已移到 ${col(m[2])}`],
  [/^Milestone deleted\. (\d+) tasks? kept, without a milestone$/, (m) => `里程碑已刪除。保留 ${m[1]} 個任務，但無里程碑`],
  [/^It is removed from (\d+) tasks?\.$/, (m) => `它會從 ${m[1]} 個任務中移除。`],
  [/^They are unassigned from (\d+) tasks?\.$/, (m) => `他們會從 ${m[1]} 個任務中取消指派。`],
  [/^(\d+) tasks? archived$/, (m) => `已封存 ${m[1]} 個任務`],
  [/^(\d+) done tasks? archived$/, (m) => `已封存 ${m[1]} 個已完成任務`],
  [/^Archives tasks after (\d+) days$/, (m) => `${m[1]} 天後封存任務`],
  [/^Tasks that have sat here for (\d+) days? are archived$/, (m) => `在此停留 ${m[1]} 天的任務會被封存`],
  [/^Limit (\d+)$/, (m) => `上限 ${m[1]}`],
  [/^(\d+) tasks, over the limit of (\d+)$/, (m) => `${m[1]} 個任務，超過上限 ${m[2]}`],
  [/^The header will read (\d+) \/ (\d+) in a warning tone\. Nothing is blocked\.$/, (m) => `標頭會以警告色調顯示 ${m[1]} / ${m[2]}。不會阻擋任何操作。`],
  [/^Every (\d+) (.+)$/, (m) => `每 ${m[1]} ${col(m[2])}`],
  [/^Repeats (.+), when done\.$/, (m) => `完成時重複（${m[1]}）。`],
  [/^Reminds you on (.+), while the app is open\.$/, (m) => `在 ${m[1]} 提醒你（應用程式開啟時）。`],
  [/^Restorable for (\d+) days after deletion$/, (m) => `刪除後 ${m[1]} 天內可還原`],
  [/^Items are removed for good (\d+) days after deletion\.$/, (m) => `項目會在刪除後 ${m[1]} 天永久移除。`],
  [/^The project moves to the trash, where it can be restored for (\d+) days\.$/, (m) => `專案會移到垃圾桶，${m[1]} 天內可還原。`],
  [/^About (\d+) daily and (\d+) weekly copies are kept\.$/, (m) => `約保留 ${m[1]} 份每日副本與 ${m[2]} 份每週副本。`],
  [/^Imported (\d+) tasks?$/, (m) => `已匯入 ${m[1]} 個任務`],
  [/^Imported (.+)$/, (m) => `已匯入 ${m[1]}`],
  [/^Not imported: (.+)$/, (m) => `未匯入：${m[1]}`],
  [/^(\d+) rows? skipped \(no title\)$/, (m) => `略過 ${m[1]} 列（無標題）`],
  [/^(\d+) attachments came across as links to Trello, not copies$/, (m) => `${m[1]} 個附件以 Trello 連結形式匯入，而非副本`],
  [/^(\d+) cards went to the archive$/, (m) => `${m[1]} 張卡片已進入封存`],
  [/^(\d+) filters? no longer applies$/, (m) => `${m[1]} 個篩選條件已不再適用`],
  [/^(\d+) tasks are due$/, (m) => `${m[1]} 個任務到期`],
  [/^(\d+) tasks need attention$/, (m) => `${m[1]} 個任務需要留意`],
  [/^(\d+) tasks? due or overdue$/, (m) => `${m[1]} 個任務到期或已逾期`],
  [/^All (\d+) tasks, ignoring the filter on screen$/, (m) => `全部 ${m[1]} 個任務，忽略畫面上的篩選`],
  [/^Only the (\d+) tasks?$/, (m) => `僅 ${m[1]} 個任務`],
  [/^Type to search (\d+) tasks? across$/, (m) => `輸入以搜尋 ${m[1]} 個任務，範圍涵蓋`],
  [/^Reading (\d+) projects?…$/, (m) => `正在讀取 ${m[1]} 個專案…`],
  [/^Offline\. (\d+) projects? saved on this device,$/, (m) => `離線中。${m[1]} 個專案已儲存在此裝置，`],
  [/^(\d+) projects? could not be loaded\.$/, (m) => `${m[1]} 個專案無法載入。`],
  [/^(\d+) projects? skipped$/, (m) => `略過 ${m[1]} 個專案`],
  [/^(\d+) restore points? across$/, (m) => `${m[1]} 個還原點，涵蓋`],
  [/^Undid (.+)$/, (m) => `已復原：${m[1]}`],
  [/^Redid (.+)$/, (m) => `已重做：${m[1]}`],
  [/^Undo (.+)$/, (m) => `復原：${m[1]}`],
  [/^Redo (.+)$/, (m) => `重做：${m[1]}`],
  [/^move of “(.+)” to (.+)$/, (m) => `將「${m[1]}」移到 ${col(m[2])}`],
  [/^move of “(.+)”$/, (m) => `移動「${m[1]}」`],
  [/^rename of (.+)$/, (m) => `重新命名 ${m[1]}`],
  [/^sort of (.+) by (.+)$/, (m) => `依${col(m[2])}排序 ${m[1]}`],
  [/^(.+) is already sorted by (.+)$/, (m) => `${m[1]} 已依${col(m[2])}排序`],
  [/^(.+) is no longer there$/, (m) => `${m[1]} 已不存在`],
  [/^(.+) cannot be empty\.$/, (m) => `${m[1]} 不可空白。`],
  [/^Switch theme to (.+)$/, (m) => `切換主題為${col(m[1])}`],
  [/^Press \? anywhere, or (.+)\+K for the command palette$/, (m) => `在任何地方按 ?，或按 ${m[1]}+K 開啟指令面板`],
  [/^Reorder (.+)\. Alt with up or down arrow moves it\.$/, (m) => `重新排序 ${m[1]}。Alt 加上下方向鍵可移動它。`],
  [/^(.+) \(copy\)$/, (m) => `${m[1]}（副本）`],
  [/^(.+) \(in your Puter Drive\)$/, (m) => `${m[1]}（在你的 Puter Drive 中）`],
  [/^Attachments: (.+)$/, (m) => `附件：${m[1]}`],
  [/^Labels: (.+)\.$/, (m) => `標籤：${m[1]}。`],
  [/^Done: (.+)$/, (m) => `已完成：${m[1]}`],
  [/^Item: (.+)$/, (m) => `項目：${m[1]}`],
  [/^(.+), due (.+)$/, (m) => `${m[1]}，截止 ${m[2]}`],
  [/^(.+): (\d+) selected$/, (m) => `${m[1]}：已選取 ${m[2]} 個`],
  [/^· (\d+)\/(\d+) done$/, (m) => `· 已完成 ${m[1]}/${m[2]}`],
];

export function t(text) {
  if (typeof text !== "string" || locale === "en") return text;
  const hit = catalogs[locale][text];
  if (hit) return hit;
  for (const [re, fn] of patterns) {
    const m = text.match(re);
    if (m) return fn(m);
  }
  return text;
}

// 使用者內容不翻譯：任務/專案/里程碑名稱、留言與作者、說明/簡報 Markdown、
// 附件名、檢查清單文字、搜尋片段、範例內容、程式碼區塊。
const SKIP_SELECTOR =
  ".card-title, .list-title, .agenda-title, .comment-body, .comment-author, " +
  ".md, .brief-body, .desc-view, .milestone-desc, .project-card-brief, " +
  ".search-snippet, .qa-recent-title, .attach-name, .archived-name, " +
  ".recover-title, .template-name, .manage-name, .label-chip, " +
  ".list-group-name, .tl-diamond-name, .milestone-title-row .grow, " +
  ".check-title, .search-main, pre, code, [data-no-i18n]";
const ATTRS = ["aria-label", "title", "placeholder"];

function isSkipped(node) {
  const el = node.nodeType === 1 ? node : node.parentElement;
  return !!el?.closest?.(SKIP_SELECTOR);
}

export function observeTranslations(rootNode = document.body) {
  if (locale === "en" || typeof MutationObserver === "undefined" || !rootNode) return null;
  const translateText = (node) => {
    if (isSkipped(node)) return;
    const raw = node.nodeValue;
    if (!raw) return;
    const trimmed = raw.trim();
    if (!trimmed) return;
    const v = t(trimmed);
    if (v !== trimmed) node.nodeValue = raw.replace(trimmed, v);
  };
  const translateAttrs = (node) => {
    if (node.nodeType !== 1 || isSkipped(node)) return;
    for (const a of ATTRS) {
      const v = node.getAttribute?.(a);
      if (v) {
        const nv = t(v.trim());
        if (nv !== v.trim()) node.setAttribute(a, nv);
      }
    }
  };
  const walk = (node) => {
    if (node.nodeType === 3) { translateText(node); return; }
    if (node.nodeType !== 1 || isSkipped(node)) return;
    translateAttrs(node);
    node.childNodes?.forEach(walk);
  };
  // 批次處理 mutation 並在斷開 observer 時套用翻譯：翻譯節點本身
  // 不會再次觸發 observer，大容器屬性變更也不會逐次重走整棵子樹
  // （那會讓首次渲染變成二次方複雜度、頁面看似空白）。
  const pendingAdded = new Set();
  const pendingSelf = new Set();
  let scheduled = false;
  const obs = new MutationObserver((ms) => {
    for (const m of ms) {
      if (m.type === "childList") m.addedNodes.forEach((n) => pendingAdded.add(n));
      else pendingSelf.add(m.target);
    }
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      const added = [...pendingAdded]; pendingAdded.clear();
      const self = [...pendingSelf]; pendingSelf.clear();
      obs.disconnect();
      try {
        for (const n of added) if (n.isConnected) walk(n);
        for (const n of self) {
          if (!n.isConnected) continue;
          if (n.nodeType === 3) translateText(n);
          else if (n.nodeType === 1) translateAttrs(n);
        }
      } finally {
        obs.observe(rootNode, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
      }
    });
  });
  walk(rootNode);
  obs.observe(rootNode, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  return obs;
}
