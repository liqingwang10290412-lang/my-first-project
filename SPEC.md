# RUNNER'S OUTLET 二手跑步用品網站規格

## 專案目的

本專案為跑步用品二手網站首頁 UI/UX 版型，使用 Bootstrap 5 作為主要前端框架，參考 2nd STREET 首頁的簡潔分區、二手商品服務感與 BUY / SELL 導向，延伸成跑步用品主題網站。

目前網站為靜態多頁網站，可直接以瀏覽器開啟 `index.html` 預覽，不需要後端或建置流程。

## 技術架構

- HTML：`index.html`、`products.html`、`product-detail.html`、`sell.html`、`login.html`
- CSS Framework：Bootstrap 5.3.8，本地端引用
- 自定樣式：`css/style.css`、`css/products.css`、`css/responsive.css`
- 圖片素材：`images/`
- 商品資料：`data/products.json`
- JavaScript：`js/main.js`、`js/products.js`、`js/sell.js` 與 Bootstrap bundle

## 資料夾結構

```text
web2/
├─ index.html
├─ products.html
├─ product-detail.html
├─ sell.html
├─ login.html
├─ SPEC.md
├─ bootstrap-5.3.8-dist/
│  ├─ css/
│  │  └─ bootstrap.min.css
│  └─ js/
│     └─ bootstrap.bundle.min.js
├─ css/
│  ├─ style.css
│  ├─ products.css
│  └─ responsive.css
├─ js/
│  ├─ main.js
│  ├─ products.js
│  └─ sell.js
├─ data/
│  └─ products.json
└─ images/
   ├─ 跑鞋.jpg
   ├─ 跑步服飾.jpg
   ├─ 運動跑表.jpg
   └─ 補給品.jpg
```

## 頁面區塊順序

1. 選單導覽列
2. 運動輪播圖三張
3. 跑鞋模塊
4. 跑步服飾模塊
5. 運動跑表模塊
6. 補給品模塊
7. 頁尾資訊

## HTML 維護規格

### Bootstrap 引用

Bootstrap 必須使用本地端檔案，不使用 CDN。

```html
<link href="bootstrap-5.3.8-dist/css/bootstrap.min.css" rel="stylesheet">
<script src="bootstrap-5.3.8-dist/js/bootstrap.bundle.min.js"></script>
```

### 自定 CSS 引用

所有自定樣式集中維護於 `css/style.css`，避免在 `index.html` 內新增大型 `<style>` 區塊。

```html
<link href="css/style.css" rel="stylesheet">
```

若未來新增頁面，建議同樣引用 Bootstrap 與 `css/style.css`，以保持整站視覺一致。

## 首頁內容規格

### 選單

導覽列使用 Bootstrap navbar，商品分類會前往 `products.html` 並以 query string 篩選：

- 跑鞋：`products.html?category=shoes`
- 跑步服飾：`products.html?category=apparel`
- 運動跑表：`products.html?category=watch`
- 補給品：`products.html?category=fuel`
- SELL 我想賣：`sell.html`
- BUY 我想買：`products.html`

## 商品瀏覽頁

`products.html` 讀取 `data/products.json` 並依網址的 `category` 參數顯示商品；每張商品卡片會連至 `product-detail.html?id=商品ID`。為支援直接以瀏覽器開啟靜態檔案，`js/products.js` 在 JSON 無法載入時會使用內建的相同備援資料。

導覽列的搜尋框會將關鍵字帶到 `products.html?q=關鍵字`，並在商品品牌、名稱與分類中進行篩選；可與 `category` 參數同時使用。

`data/products.json` 的每筆商品至少包含 `id`、`brand`、`name`、`category`、`condition`、`price` 與 `image`；跑鞋可額外提供 `type`、`size`、`mileage` 與 `location`。圖片路徑需指向 `images/` 中實際存在的檔案。

`sell.html` 提供靜態商品刊登預覽流程，包含分類、商品名稱、售價、商品描述與多張照片預覽。照片使用瀏覽器本次操作的暫存 URL，不會上傳或永久儲存。

### 輪播圖

輪播使用 Bootstrap carousel，結構包含：

- `.carousel`
- `.carousel-indicators`
- `.carousel-inner`
- 三個 `.carousel-item`
- 上一張 / 下一張控制按鈕

目前輪播圖片仍可依需求替換。若要改成本地圖片，建議放入 `images/hero-1.jpg`、`images/hero-2.jpg`、`images/hero-3.jpg`，再修改對應 `img src`。

### 四個商品模塊

四個分類區塊皆使用 Bootstrap card，外層 class 為 `.card.category-card`，版型為左圖右文。

| 區塊 | section id | 圖片路徑 |
| --- | --- | --- |
| 跑鞋 | `shoes` | `images/跑鞋.jpg` |
| 跑步服飾 | `apparel` | `images/跑步服飾.jpg` |
| 運動跑表 | `watch` | `images/運動跑表.jpg` |
| 補給品 | `fuel` | `images/補給品.jpg` |

維護時請盡量保留以下結構，避免響應式版面跑版：

```html
<section class="card category-card mb-4">
  <div class="row g-0 align-items-stretch">
    <div class="col-md-5">
      <img src="images/example.jpg" alt="圖片說明">
    </div>
    <div class="col-md-7">
      <div class="card-body h-100 d-flex flex-column justify-content-center">
        <!-- 文字內容 -->
      </div>
    </div>
  </div>
</section>
```

### 頁尾

頁尾包含三類資訊：

- 社群鏈接：Instagram、Facebook、LINE
- 咨詢服務：商品收購估價、尺寸與品況詢問、配送與門市取貨、客服信箱
- 公司咨詢：公司名稱、服務時間、地址、電話
- 版權宣告：網站圖片與商品資訊僅供 UI/UX 練習展示使用

## CSS 維護規格

`css/style.css` 主要管理：

- 色彩變數：`:root`
- navbar 視覺
- BUY / SELL 按鈕樣式
- carousel 高度、圖片裁切、文字位置
- `.category-card` 卡片樣式
- `.tag` 商品標籤
- footer 視覺
- mobile breakpoint 響應式調整

新增樣式時建議：

- 優先沿用現有 CSS 變數，如 `--ink`、`--accent`、`--leaf`
- 新增頁面共用樣式放在 `css/style.css`
- 單一頁面專用樣式可用清楚命名的 class 管理
- 不要直接修改 Bootstrap 原始檔，避免升級或維護困難

## 圖片維護規格

商品分類圖片放置於 `images/`，目前使用中文檔名。若未來需要跨系統或上線部署，建議改用英文小寫命名，例如：

- `shoes.jpg`
- `apparel.jpg`
- `watch.jpg`
- `fuel.jpg`

替換圖片時請注意：

- 建議使用橫式或接近 4:3 的圖片
- 主體需清楚，避免過暗或過度裁切
- 檔案大小建議壓縮後再放入專案
- 更新檔名後需同步修改 `index.html` 的 `img src`

## 後續擴充建議

可依需求新增以下頁面：

- `products.html`：商品列表頁
- `product-detail.html`：商品詳情頁
- `sell.html`：二手收購表單頁
- `about.html`：品牌與公司介紹
- `contact.html`：客服與門市資訊

新增頁面時建議共用同一組 navbar、footer、Bootstrap 本地引用與 `css/style.css`。

## 驗收清單

交接或修改後建議確認：

- `index.html` 可直接用瀏覽器開啟
- Bootstrap CSS 與 JS 都使用本地路徑
- `css/style.css` 有成功載入
- 四個分類圖片都能顯示
- 手機寬度下 navbar 可展開與收合
- carousel 可正常切換
- 四個 card 在手機版會由上下排列呈現
- footer 社群鏈接可點擊

## 目前限制

- 本專案目前為靜態 UI，尚未串接商品資料庫
- BUY / SELL 按鈕目前為頁內錨點，尚未連到實際功能頁
- 輪播圖若仍使用外部圖片，離線時可能無法顯示；建議後續改成本地圖片
