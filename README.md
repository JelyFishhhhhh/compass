# COMPASS

**Comprehensive Professor and School Search System** — 台灣國立大學資訊領域教授查詢。

推甄用：整理國立大學資工所、資訊相關偏所、資管所、電機所（資訊相關組）教授資料的查詢網站。純靜態 Vite + React，資料以 JSON 隨站打包，無後端。

線上站台：<https://compass.w1nter.cc>　協作方式見 [CONTRIBUTING.md](CONTRIBUTING.md)。

> **專案狀態：已封存（唯讀）**
> 116 學年度（2027 年入學）的推甄資料於 2026-10-06 收錄完成，31 校全數到齊，
> 並於 2026-12-15 推甄季尾聲凍結。本 repo 不再更新，也不再受理回報。
> 內容僅反映 116 學年度當時的官方簡章；**要用於後續年度請務必重新核對官方簡章**。
> 絕大多數時程附有官方簡章連結，部分學校季末撤檔後連結已失效 ——
> 封存前已把 28/31 個官方連結推送 Internet Archive 永久保全，見下方「官方簡章快照」。
> 要接手下一屆（117 學年度）請見下方「接手指南」，並 fork 到自己的 repo 進行。

## 開發

    npm install
    npm run dev        # 開發伺服器
    npm test           # 單元測試（篩選／時程解析／月曆版面／標籤索引／.ics 匯出／儲存，共 70 項）
    npm run validate   # 資料格式驗證
    npm run build      # 產出 dist/

## 更新資料

編輯 `src/data/<school>.json`（一校一檔），欄位格式見
[CONTRIBUTING.md](CONTRIBUTING.md) 的「教授欄位」段落，改完跑 `npm run validate`。
（`docs/superpowers/specs/2026-07-17-prof-summary-design.md` 是 2026-07-17 當時的設計快照，
schema 已不完整且部署段落過時，僅供了解設計脈絡，不要當成欄位權威來源。）
個人筆記寫在教授的 `notes` 欄位；實驗室網頁可加選填欄位 `labWebsite`（http(s) 連結，
有值時實驗室名稱會變成連結）。

## 資料範圍（封存時）

| 項目 | 數量 |
|---|---|
| 國立大學 | 31 校 |
| 教授 | 1547 位 / 43 個系所、學程 |
| 推甄時程 | 31 校，全部為 116 學年度 |
| 系所分則（各系所甄試日期／報名費／名額） | 233 筆 |
| 研究領域受控詞彙 | 141 節點、11 大類 |
| 領域中英對照 | 3381 條（涵蓋 3660 種原始領域字串） |

四大四中台科北科＋各國立大學資工／偏所／資管／電機資訊相關。每一筆時程與分則都取自
當時實際抓取的官方簡章內文，未經推測；查不到的欄位一律留空而非填入猜測值。

**封存時的已知缺口**（刻意記錄，讓讀者知道是已知狀態而非程式錯誤）：

- 教授總數 1547 筆紀錄／1546 位：台大陳炳宇於資工、資管各列一筆
- 12 位教授的 `areas` 為空（查無官方研究領域），以研究領域搜尋不會命中
- 教授個人網頁為 2026 年收錄當時狀態；封存前抽樣 100/917 筆實測約 13% 已失效
  （台大資管 im.ntu.edu.tw 整段最集中）。連結打不開請改用卡片上的 email
- 英文姓名覆蓋 784/1547，英文模式下未收錄者顯示中文姓名

## 封存時的完成狀態

- [x] 教授資料：31 校 1547 位，含系所、研究領域、個人網頁、email
- [x] 研究領域標籤體系：受控詞彙 `src/tags.json`（141 節點、11 大類）、同義詞折疊、
      上位擴展（選子類不上擴）、兩層分類樹 UI
- [x] 長尾標籤中英對照：`src/data/area-i18n/` 共 3381 條，標籤 100% 覆蓋
- [x] 中英文切換：介面、研究領域、學校縮寫（台大→NTU）、系所名、職稱
- [x] 推甄時程：31 校 116 學年度，存於 `src/data/schedule/<school>.json`
- [x] 系所分則：各系所自己的甄試／面試日期、報名費、名額，存於 round 的 `depts` 陣列，
      共 233 筆；清單檢視可依系所類型篩選
- [x] 時程 UI：月曆／時間軸／清單三種檢視，學校、事件類型、系所類型篩選
- [x] 行事曆匯出：整批 .ics（可匯入 Google 日曆後分享）、單一事件加入 Google 日曆
- [x] 我的最愛（localStorage）、亮色／暗色主題

## 未完成（接手者可從這裡開始）

- [ ] **教授 profile card**：點教授開啟詳細頁，列出經歷、學術研究、學歷、照片
      （照片需確認各校授權與個資考量，可能改為連結至官方頁）
- [ ] 教授英文姓名補完：全站 784/1547（50%）。完全完成 6 校（中正、中興、中央、台大、台科大、北科大）；
      部分缺漏 4 校（清大 36/75、陽明交大 73/98、成大 108/110、中山 55/56）；**21 校尚未開始，共 696 位**。
      **不得音譯猜測**，只收官方英文名
- [ ] 標籤體系擴充：related 關聯推薦、facet 多分面
- [ ] `labWebsite`（各實驗室網頁連結）、`highlights`（近年研究亮點 1-3 行）欄位補充
- [ ] 第 3 批資料（政大等 16 校）人工抽查覆核
- [ ] 補完剩餘學校：澎湖科大

## 官方簡章快照

每一筆推甄時程都附有官方簡章連結，但各校 CMS 換屆時會把舊簡章撤檔 ——
收錄完成後短短三個月內就已經死掉兩筆。封存前把全部 31 個官方連結推送到
[Internet Archive](https://web.archive.org/) 做永久保全，**28/31 成功**：

| 學校 | 永久快照 |
|---|---|
| 中正 | [快照](http://web.archive.org/web/20260930132631/https://exams.ccu.edu.tw/var/file/32/1032/img/1133/s2_anno116.pdf) |
| 政大 | [快照](http://web.archive.org/web/20261214091904/https://www.nccu.edu.tw/p/406-1000-23721,r125.php?Lang=zh-tw) |
| 中興 | [快照](http://web.archive.org/web/20261214091939/https://recruit.nchu.edu.tw/grade-exam/sele/116/116sele_PAPER.pdf) |
| 成大 | [快照](http://web.archive.org/web/20261214092001/https://adms-acad.ncku.edu.tw/var/file/44/1044/img/375725349.pdf) |
| 暨南 | [快照](https://web.archive.org/web/20261214092025/https://exam.ncnu.edu.tw/doc/R116/116NCNUaud.pdf) |
| 彰師大 | [快照](http://web.archive.org/web/20261214092158/https://acadaff.ncue.edu.tw/p/406-1002-34643,r440.php?Lang=zh-tw) |
| 勤益科大 | [快照](http://web.archive.org/web/20261214092225/https://exam.ncut.edu.tw/WebApi/Tools/GetAttach/84e06ca6-2923-46ce-801a-b67c31ce69ce) |
| 嘉義 | [快照](http://web.archive.org/web/20261214092242/https://admissions.ncyu.edu.tw/announce/116_aada_2026091401.pdf) |
| 東華 | [快照](http://web.archive.org/web/20261214092303/https://exam.ndhu.edu.tw/p/406-1104-261956,r2365.php) |
| 虎尾科大 | [快照](https://web.archive.org/web/20261214092341/https://enrollstudents.nfu.edu.tw/content/10002/download/116/28021) |
| 高師大 | [快照](http://web.archive.org/web/20261214092445/https://c.nknu.edu.tw/aca/UploadFile/userfiles/4/files/%E6%8B%9B%E7%94%9F%E7%9B%AE%E9%8C%84/08%E6%AD%B7%E5%B1%86%E7%B0%A1%E7%AB%A0/06%E7%A2%A9%E5%8D%9A%E7%94%84%E8%A9%A6/116M1.pdf) |
| 高科大 | [快照](http://web.archive.org/web/20260521203033/https://ada.nkust.edu.tw/p/405-1057-95367,c2392.php) |
| 屏東 | [快照](https://web.archive.org/web/20261214114121/https://admission.nptu.edu.tw/p/405-1005-198815,c21.php?Lang=zh-tw) |
| 屏科大 | [快照](https://web.archive.org/web/20261214114231/https://adas.npust.edu.tw/wp-content/uploads/2026/08/116%E7%A2%A9%E7%94%84%E7%B0%A1%E7%AB%A011508_v1.pdf) |
| 金門 | [快照](https://web.archive.org/web/20261214114329/https://teach.nqu.edu.tw/p/406-1001-31551,r525.php?Lang=zh-tw) |
| 清大 | [快照](https://web.archive.org/web/20261214114840/https://adms.site.nthu.edu.tw/p/406-1207-314011,r1249.php?Lang=zh-tw) |
| 台師大 | [快照](http://web.archive.org/web/20261019112257/https://www.aa.ntnu.edu.tw/zh_tw/admission/116%E5%AD%B8%E5%B9%B4%E5%BA%A6%E7%A2%A9%E5%A3%AB%E7%8F%AD%E7%94%84%E8%A9%A6%E5%85%A5%E5%AD%B8%E6%8B%9B%E7%94%9F%E7%B0%A1%E7%AB%A0%E6%9A%A8%E9%99%84%E4%BB%B6-19495647) |
| 海大 | [快照](http://web.archive.org/web/20260911144154/https://admission.ntou.edu.tw/info.aspx?v=2949) |
| 台北大 | [快照](https://web.archive.org/web/20261214114951/https://cms-carrier.ntpu.edu.tw/uploads/116_V2_0e5a713022.pdf) |
| 台東 | [快照](https://web.archive.org/web/20261214115046/https://enrl.nttu.edu.tw/p/406-1040-179470,r1588.php?Lang=zh-tw) |
| 台大 | [快照](http://web.archive.org/web/20260914171206/https://exam.aca.ntu.edu.tw/graf/brochure/116/first.pdf) |
| 台科大 | [快照](https://web.archive.org/web/20261214115208/https://www.admission.ntust.edu.tw/var/file/52/1052/img/876390610.pdf) |
| 北科大 | [快照](http://web.archive.org/web/20261015100832/https://graduate.ntut.edu.tw/var/file/135/1135/img/753759896.pdf) |
| 高雄 | [快照](https://web.archive.org/web/20261214115306/https://admissions.nuk.edu.tw/p/406-1006-5204,r144.php?Lang=zh-tw) |
| 台南 | [快照](https://web.archive.org/web/20261214115416/https://campus.nutn.edu.tw/newsPost3/postFiles/105614_116%E5%AD%B8%E5%B9%B4%E5%BA%A6%E7%A2%A9%E5%A3%AB%E7%8F%AD%E7%94%84%E8%A9%A6%E6%8B%9B%E7%94%9F%E7%B0%A1%E7%AB%A0.pdf) |
| 聯合 | [快照](https://web.archive.org/web/20261214115525/https://enroll.nuu.edu.tw/p/412-1065-7902.php) |
| 陽明交大 | [快照](http://web.archive.org/web/20261122135802/https://exam.nycu.edu.tw/ma-md.html) |
| 雲科大 | [快照](https://web.archive.org/web/20261214115633/https://examweb.yuntech.edu.tw/Exams/Docs/Exam_S/116/GenlReg.pdf) |

無法保全的 3 筆（封存時已確認）：

- **中央**：原始頁面已 404，Internet Archive 亦無任何歷史快照
- **宜蘭**：該校主機對封存爬蟲回應 403，拒絕存檔
- **中山**：原始頁面已 404，Internet Archive 亦無任何歷史快照

若 JSON 裡的 `source` 連結已打不開，請改用上表的快照。

## 接手指南（下一屆）

1. 把 `src/schedule.js` 的 `TARGET_YEAR` 改成下一屆民國年（例如 `'117'`）。
   改完之後，所有仍是舊年度的學校會自動在清單上出現「參考往年」標籤，
   月曆會跳過沒有事件的空月份，排序也會把舊年度的學校壓到最後 —— 不需要改程式。
2. 各校簡章約在 9 月中到 10 月上旬陸續公告，`src/data/schedule/<school>.json` 的
   `source` 欄位就是上一屆的官方簡章連結，多數學校把網址裡的年份加一就能找到新版。
3. 新年度資料寫入後，**把該校的舊年度 rounds 整個刪掉**（本專案不保留歷史年度）。
4. 改完跑 `npm run validate`：它會檢查日期格式、`depts[].dept` 是否真的存在於該校
   教授資料（拼錯會直接擋下來）、以及標籤體系的完整性。

**資料紀律（請務必延續）**：每一個日期、金額、資格、名額都必須來自實際抓取到的官方
簡章內文，不得用記憶或推測，也不得抄搜尋引擎的摘要片段。抓不到就留空字串，
不要猜 —— 報名費或資格寫錯會害人做錯決定。某系所若本來就不辦面試，`interview` 留空
但要在 `note` 寫明「僅資料審查，無面試」，才不會看起來像資料缺漏。

**遇到解不出文字的 PDF**：部分學校（如清大）的簡章用 Type 3 字型且無 ToUnicode，
`pdftotext` 只會輸出亂碼。改用 `pdftoppm -r 130 -png` 渲染成圖片後直接閱讀；頁數多時
可先把各頁上緣裁切拼成長圖，快速定位系所所在頁碼。

## 部署

線上站台 <https://compass.w1nter.cc> 由 **Cloudflare Pages** 從 `master` 自動建置部署
（build command `npm run build`，輸出目錄 `dist/`）。`vite.config.js` 已設 `base: './'`，
純靜態、無後端，換到任何靜態主機（GitHub Pages、Netlify…）都能直接用。

## License

[MIT](LICENSE) © 2026 JelyF1shhhhhh（w1nter 個人工作室）。
