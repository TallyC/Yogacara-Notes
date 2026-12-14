# Yogacara-Notes

<img src="icons/logo.svg" width="96" alt="唯識自學站">

唯識自學站。

## 版本

- v2.0.0（2026-12-13）：改成「百法島」新架構。只有島、讀、查、記四個分頁；13 站各自先放原文、解說收起；書架放七部論的 CBETA 全文（百法、三十頌、成唯識論、攝大乘論，以及廣五蘊論、唯識二十論三譯、八識規矩頌附補註），可離線讀。打開時會自動搬入 v1.3.6 存在同一瀏覽器的進度、每節筆記和一念紀錄（舊資料不刪）。
- v2.0.1（2026-12-13）：每節筆記；「記」分頁可貼上舊 claude.ai 自學站的備份碼合併進來（一念紀錄、每週筆記、八週打卡）；查的首頁加回「各家切入點不同」提醒。
- v2.1.1（2026-12-14）：手機字放大時頁底多留空間，捲得到第 12、13 站；底部「站」分頁改成一列三站，十三站一頁放下。
- v2.1.0（2026-12-14）：讀書頁改「經本式」排版（頌一句一行、四句一頌、頌號小圓圈、經典編號小字放段尾），各站原文區同樣排法；唯識二十論三個譯本逐頌對照；攝大乘論各分對到島上各站；名相的生活例子直接放在原文下一行；12/19 課前預習卡（可收起）；「讀過」要在畫面上累計 60 秒才上色；站號 1–13 與「站」分頁；修正島上色法／不相應行兩區畫錯、第六識頌一處連結。
- v1.3.6：舊版，保留在 tag `v1.3.6` 和分支 `backup-v1.3.6`。

## 圖示與加到主畫面

網頁的 `<head>` 內加入下面幾行，手機「加到主畫面」時會使用這個圖示：

```html
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="icons/logo.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="theme-color" content="#3C4A52">
<meta name="apple-mobile-web-app-title" content="唯識">
```
