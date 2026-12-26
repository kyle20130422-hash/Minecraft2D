# Scratch 2D Minecraft 技術參考筆記

本文件記錄 Minecraft2D 研究 Scratch 2D Minecraft 專案時可借鑑的工程方法。目標是學習架構與演算法，再移植到目前的 HTML5 Canvas / JavaScript 引擎；不直接複製其他作品的原始積木、素材或整個專案。

## 使用者提供的參考作品

- https://scratch.mit.edu/projects/1451718596/fullscreen/

目前的檢視環境無法讀取這個特定 Scratch 專案頁面，因此尚未驗證它的實際畫面、內部積木與素材。這次先研究可公開檢索的 Scratch 2D Minecraft 專案與技術討論；若後續能取得該作品的 .sb3 專案檔，便可逐個精靈、清單與自訂積木作更精確的結構比對。

## 可借鑑的作品與方法

### Griffpatch：Tile Scrolling / Paper Minecraft

Griffpatch 的 Tile Scrolling 教學使用固定數量的方塊顯示格，藉由格子循環移動來呈現連續捲動畫面，避免持續建立大量複製物。教學介紹格子對齊、建立顯示格、鏡頭捲動與循環捲動；作者也提到這套技術用於 Paper Minecraft 等作品。

參考：
- https://www.youtube.com/watch?v=Fl-LX94Z4Cc

### Mattant：2D Minecraft 系列

Mattant 的 Scratch 個人頁列出多個 2D Minecraft 版本與 Tilecraft、Tile Scrolling 相關作品；其 2D Minecraft Easy 教學介紹靜態複製系統的基礎概念。

參考：
- https://scratch.mit.edu/users/Mattant/
- https://www.youtube.com/watch?v=m-69geRUpQY

### Scratch 社群：地圖資料與畫面顯示分離

社群討論提到，方塊資料應存於清單或地圖資料結構，畫面複製物只負責顯示。可視範圍以外的顯示物可被回收，重新進入畫面時再依穩定的格子 ID 還原。如此即使回收顯示物，地圖資料也不會遺失。

另有討論建議把方塊、地板實體、玩家手持物品分成不同職責；顯示物可依「靜態方塊」「需要碰撞更新的實體」「純視覺元素」分組。

參考：
- https://scratch.mit.edu/discuss/post/5353051/
- https://scratch.mit.edu/discuss/post/6491587/

## 移植到 Minecraft2D 的設計決策

Scratch 的 300 個複製物限制不是 Canvas 的限制，因此不直接照搬 Scratch 的 clone 系統。採用等價但更適合 JavaScript 的架構：

1. **世界資料是唯一真實來源**：生成地形放在可重建的 Chunk 資料中；玩家挖掘與放置的差異存入世界編輯資料。畫面快取不承擔存檔責任。
2. **只處理鏡頭附近的區域**：根據鏡頭座標算出可見 Chunk 範圍，不遍歷整個世界。
3. **靜態地形分層快取**：每個水平 Chunk 再切成 16 × 8 方塊的渲染區段，先畫進離屏 Canvas，再把整張區段貼到主畫布。
4. **修改時精準失效**：挖掘或放置方塊，只使對應的渲染區段快取失效；下一幀重建該區段。
5. **限制快取記憶體**：鏡頭離開後，回收遠處離屏 Canvas 與生成 Chunk 記憶體；世界編輯紀錄仍保存，所以之後可以重新生成。
6. **動態內容分開繪製**：玩家、生物、掉落物、粒子、手持物品與 HUD 不烘焙進靜態地形快取，避免每次動畫都重繪整張地圖。

## 這次已移植到程式的部分

- 新增可見範圍的 16 × 8 方塊渲染區段。
- 以離屏 Canvas 快取靜態方塊材質。
- 鏡頭移動時只繪製可見區段。
- 方塊修改時只清除對應區段的快取。
- 回收遠離鏡頭的渲染快取及程序生成 Chunk。
- 玩家與生物仍在靜態地形之上獨立繪製。

## 待後續研究

- 取到使用者提供的精確 Scratch 專案 .sb3 後，逐一檢查它的方塊 ID、地圖清單、玩家碰撞、物品欄、操作與鏡頭管理方式。
- 地表、背景、方塊、實體、掉落物、粒子與光照拆成正式渲染層。
- 改用版本化世界生成器；相同 Seed 與相同生成器版本要穩定重現。
- 引入 Chunk 邊界鄰接更新，確保樹葉、流體與光照跨 Chunk 時一致。
