# COMPASS 協作指南

> **本 repo 已封存為唯讀** —— 不再接受 pull request 與 issue，也不會再更新。
> 這份文件保留下來，是因為其中的**資料欄位規格與資料紀律**（下方「維護資料」一節）
> 才是這份存檔真正值錢的部分；想接手的人請 **fork 到自己的 repo** 繼續維護，
> 下面的流程說明都已改寫成「在你自己的 fork 裡怎麼做」。

這份文件說明 COMPASS（台灣國立大學資訊領域教授查詢）的資料格式、資料紀律與開發慣例。

## 環境設置

先在 GitHub 上 fork `JelyFishhhhhh/compass`（本 repo 唯讀，無法直接 push），再：

```bash
git clone https://github.com/<你的帳號>/compass.git
cd compass
npm install
npm run dev        # http://localhost:5173
```

需要 Node.js 22+（`npm test` 依賴 `node --test` 的 glob 展開）。無其他相依（僅 react / react-dom / vite）。

## 專案結構

| 路徑 | 內容 |
|---|---|
| `src/data/<school>.json` | 教授資料，一校一檔（檔名用學校英文縮寫小寫） |
| `src/App.jsx` | 查詢 UI（搜尋、篩選、卡片、最愛、主題） |
| `src/filter.mjs` | 純篩選函式（有測試 `src/filter.test.mjs`） |
| `src/data.js` | 資料載入（`import.meta.glob` 打包全部 JSON） |
| `scripts/validate.mjs` | 資料格式驗證 |

## 維護資料

### 教授欄位

```json
{
  "name": "王小明",
  "title": "教授",
  "dept": "資訊工程學系",
  "deptType": "資工",
  "areas": ["機器學習", "電腦視覺"],
  "lab": "智慧視覺實驗室",
  "labWebsite": "https://...（選填）",
  "website": "https://...",
  "email": "wang@example.edu.tw",
  "nameEn": "Wang Hsiao-Ming（選填）",
  "institutes": ["資訊安全碩士學位學程"],
  "highlights": "近年研究方向 1-3 行",
  "notes": "個人筆記"
}
```

規則（violate 會被 `npm run validate` 擋下或 review 退回）：

- `deptType` 只有四值：`資工`／`偏所`／`資管`／`電機`
- **查無資料留空字串或空陣列，絕不臆測**——每一筆都要能對回官方頁面
- 不收兼任、名譽、退休教授；電機／電子系只收資訊相關領域（計算機系統、網路、多媒體、AI/ML、嵌入式/EDA）
- 合聘教授只在主聘系所記一筆
- 切割「專長」字串時，**括號內的頓號不可切開**：`類比/數位系統(車用電子、生醫電子)` 是一個標籤
- `labWebsite` 為選填欄位，有值時必須是 http(s) 連結
- `nameEn` 為選填欄位，**只收官方刊載的英文姓名，不得音譯猜測**；查不到就不要這個欄位
- `institutes` 為選填陣列，記錄該教授兼屬的偏所／學位學程（推甄是分所招生）。
  它同時影響兩件事：「偏所」篩選會納入 `institutes` 非空者，以及時程資料
  `depts[].dept` 的反查範圍——`scripts/validate.mjs` 會檢查每一筆系所分則的
  `dept` 是否真的存在於該校教授資料的 `dept` ∪ `institutes`，拼錯會直接擋下

### 新增／修改流程（在你自己的 fork 裡）

1. 在你的 fork 開 branch：`git checkout -b data/<school>`
2. 編輯 `src/data/<school>.json`（新學校請照上方格式建檔，含 `school`／`schoolFull`）
3. `npm run validate` 必須通過
4. `npm run dev` 目視確認顯示正常
5. commit 時在訊息裡附上資料來源（各系所官方師資頁 URL）——
   這是本專案最重要的慣例：**每一筆資料都要能對回官方頁面**

## 改程式

1. `npm test`（`node:test`，70 項，涵蓋篩選／時程／月曆／標籤／匯出／儲存）與 `npm run build` 必須通過
2. 不新增相依套件；樣式用純 CSS（`src/style.css`，主題色都在 CSS variables）
3. UI 文字一律繁體中文

## 授權相關

- 本專案採 [MIT License](LICENSE)，著作權人為 JelyF1shhhhhh（w1nter 個人工作室）
- MIT 允許你 fork、修改、再發布，只要保留著作權聲明與授權條款
- 資料來源皆為各校公開刊載的師資頁面，收錄範圍限於姓名、職稱、系所、研究領域、
  個人網頁與公開聯絡信箱等職務相關的公開學術資訊
- **資料移除**：本存檔已凍結為唯讀，原本的「開 issue 標註 takedown」管道已停用。
  若您是被收錄的教授本人、希望移除或更正自己的資料，可依
  [GitHub 的內容檢舉流程](https://support.github.com/contact/report-content)提出；
  fork 本專案的人亦請自行確認並尊重這類請求。

## 接手這個專案

README 的「未完成」段落列有尚未做完的事項，「接手指南」說明了換下一個學年度要改什麼。
因為本 repo 已唯讀，接手方式是 fork 後在自己的 repo 繼續 —— 不需要（也無法）向這裡認領。
