# Minecraft2D

Minecraft 風格的 2D 單人沙盒實驗專案。此版本以 HTML5 Canvas + 原生 JavaScript 製作，可在瀏覽器執行，並以 IndexedDB 儲存世界。

## 執行

直接以瀏覽器開啟 `index.html`，或將 GitHub Pages 的發布來源設為 `main` 分支根目錄。

## 第一個可遊玩版本

- 主選單、世界選擇、建立世界。
- 種子碼（Seed）、預設／平坦世界、生存／創造／冒險模式及難度選項。
- 程式化生成地形、森林、沙漠、雪地、洞穴、煤礦與鐵礦。
- 無限水平延伸的 Chunk 載入方式；目前只建立玩家附近實際查詢到的 Chunk，樹木生成會跨越 Chunk 邊界。
- 玩家左右移動、跳躍、碰撞、依方塊硬度／工具速度／等級累積進度的挖掘、放置方塊、快捷欄與物品欄。
- 箱子及每個箱子的本機內容物。
- 隨身合成與工作台配方：木材、木棒、工作台、木鎬／木斧／木劍、石鎬／石斧、鐵鎬、熔爐、火把；石頭採集後掉落鵝卵石。
- 熔爐投入鐵礦與煤炭後可在遊戲背景冶煉，完成的鐵錠可取出；熔爐內容與進度資料會存入世界。
- 生物生成、殭屍與苦力怕的初步行為。
- 世界時間、日夜、玩家生命與飢餓度。
- 本機 IndexedDB 存檔、自動存檔、手動存檔、世界匯入／匯出。
- 世界規則介面，包括 Bedrock 風格 Gamerule 和本遊戲擴充規則。
- 內建外掛：儲物箱、夜間安全、苦力怕和平、地形保護、死亡不掉落、永久白天、晴空萬里、建築和平模式。
- 指令列：`/help`、`/gamemode`、`/difficulty`、`/time`、`/weather`、`/gamerule`、`/give`、`/tp`、`/summon`、`/kill`、`/setblock`、`/fill`、`/seed`、`/save`、`/spawnpoint`。

## 操作

| 按鍵／操作 | 功能 |
|---|---|
| A / D 或方向鍵 | 移動 |
| Space | 跳躍（創造模式可持續上升） |
| 滑鼠左鍵 | 挖掘方塊 |
| 滑鼠右鍵 | 放置方塊／開啟箱子／使用食物 |
| 1–9 | 選擇快捷欄 |
| E | 物品欄 |
| T 或 / | 開啟指令列 |
| Esc | 暫停選單 |

## 本機資料與模組

世界存檔留在目前瀏覽器的 IndexedDB。清除網站資料或更換瀏覽器可能導致存檔遺失，請使用世界清單的「匯出」功能備份。

第一版 `.pmod` 是 JSON 宣告式模組，不執行匯入檔中的 JavaScript。可透過 `rules` 修改本遊戲支援的世界規則。壓縮封裝、完整資源包／行為包、模組製作器與腳本 API 尚待後續開發。

## 尚未完成

此版本是可玩的引擎垂直切片，不代表已完成完整 Minecraft 功能。完整配方與合成介面、熔爐燃料種類及更多冶煉配方、完整生物 AI／動畫、紅石、村莊、更多生態域、地獄／終界、附魔、藥水、完整 Bedrock 指令相容性、完整 Gamerule 效果，以及圖形化模組製作器都需要後續階段完成。部分已列出的規則目前只有設定介面，遊戲效果仍待逐項實作。

## 技術

- 無後端、無帳號、無 Supabase。
- 無多人連線。
- Canvas PNG 方塊材質與 Steve 五格行走精靈表（CC0 網路素材）；保留原創 SVG 作為玩家載入失敗時的備援。方塊與物品定義集中於 `src/data/registry.js`。
- 玩家與生物動畫目前為第一批短循環，後續還需要補齊跳躍、受傷、死亡、攻擊等正式動作。
- 世界生成版本：2。既有世界會保留玩家資料與方塊覆寫，但未修改的基礎地形會依目前生成器重建。

## 圖像素材來源

本次改用 OpenGameArt 上的 CC0 2D Minecraft 素材：草、泥土、石頭、沙、原木、樹葉、木板、鵝卵石及 Steve 行走精靈表。來源與檔案對照見 [assets/ATTRIBUTION.md](assets/ATTRIBUTION.md)。主選單已改為 Minecraft 風格的全螢幕方塊世界場景與石材按鈕；使用的是 CC0 社群素材，不是 Mojang 官方介面圖片。

## Paper Minecraft 架構研究

已實際檢查使用者提供的 `Minecraft paper.sb3`，並參考其中 `Generator`、`Processor`、`Tiles`、`Cursor` 與 `Save Game` 等系統的責任分工。第一輪已加入共用方塊／物品／配方登錄表、工具與硬度挖掘進度、重力方塊更新佇列，以及跨 Chunk 樹冠生成。這些是逐步移植的架構方向，不代表照搬整個 Scratch 作品，也不代表目前原型已成為定稿。

架構紀錄：[docs/engine-architecture.md](docs/engine-architecture.md)。早期 Tile Scrolling 研究：[docs/scratch-2d-minecraft-reference.md](docs/scratch-2d-minecraft-reference.md)。
