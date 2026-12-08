// ============================================================================
//  店舗データ  stores.js
// ----------------------------------------------------------------------------
//  このファイルだけを編集すれば、店舗ページが自動で作られます。
//  HTML の知識は不要です。" " で囲まれた部分の文字だけを書き換えてください。
//
//  【編集するときの3つの約束】
//   1. " " （ダブルクォート）は消さない。中の文字だけを書き換える
//   2. 行の最後の , （カンマ）は消さない
//   3. 日本語の ” ” ではなく、半角の " " を使う（"" ←これ）
//
//  保存 → GitHub にコミットすると、数分で自動的にサイトに反映されます。
//
//  ※ 項目名は halal-wagyu-burger の stores.js と同じに揃えてあります。
// ============================================================================
//
//  ■ 社内名称 → ページの対応表
//
//      日本橋店   →  /osaka/nipponbashi/   ※閉店（閉店告知ページを表示中）
//
//  ■ 新しい店舗を追加する手順
//
//   1. 下の【コピペ用テンプレート】を丸ごとコピー
//   2. このファイルの一番下、いちばん最後の "];" のすぐ上に貼り付け
//   3. 値を書き換えて保存
//
//  ■【コピペ用テンプレート】ここから ↓（// を外して使ってください）
//
//   {
//     internal_name: "心斎橋",       // 社内での呼び名（自由記入。ページには出ません）
//
//     name: "ここに店名（Googleマップの登録名をそのままコピー）",
//     name_short: "ここに管理用の短い名前（例: Shinsaibashi。ページには出ません）",
//
//     region: "osaka",              // URLの前半
//     slug: "shinsaibashi",         // URLの後半 → /osaka/shinsaibashi/
//
//     area_label: "SHINSAIBASHI · OSAKA",  // ヒーロー下部の帯（大文字で書きます）
//     city: "Osaka",                       // 「Find us in ○○」の○○
//
//     banner: "",                   // 最上部の帯。空 "" にすると消えます
//
//     address_jp: "",               // 日本語住所（管理用。ページには出ません）
//     address_en: "",               // ページに出る住所
//     station_en: "",               // 最寄り駅。空なら行ごと消えます
//     station_note: "",             // 町名・区名
//
//     hours: "11:00 — 23:00",
//     hours_note: "",               // 補足（例: "Open Daily"）。空なら出ません
//     hours_special: "",            // 特定曜日だけ違う場合のみ
//     seats: "",                    // 例: "74 seats"。空なら行ごと消えます
//
//     tel_display: "06-1234-5678",
//     tel_raw: "81612345678",       // 先頭の0を取り、頭に81を付ける
//
//     reserve_system: "tablecheck",
//     tablecheck_url: "",           // 空なら予約ボタンが電話発信に変わります
//     maps_link: "",
//     maps_embed: "",
//     instagram_url: "",
//
//     google_rating: "",            // 例: "4.8"。空ならレビュー欄ごと消えます
//     google_count: "",
//     google_reviews_url: "",
//
//     hero_photos: [],
//     gallery: [],
//     farm_photo: "assets/farm.jpg",
//     courses: [],
//     drinks: null,
//   },
//
//  ■【コピペ用テンプレート】ここまで ↑
//
//  ■ 画像の置き場所
//    画像はこのフォルダではなく、リポジトリ直下の assets/ に入れてください。
//    ファイル名は半角英数字とハイフンのみ（日本語・スペースは使えません）。
//
// ============================================================================

// --- サイト全体の設定 --------------------------------------------------------
const domain = "https://japanese-bbq-yakiniku.halal-food-wagyu.com"; // 末尾のスラッシュは付けない
const brand = "Farm to Table";
const founded = "1962";
const og_image = "assets/og.jpg";

// ロゴ画像（いただいた版下から生成。差し替えるときは同じファイル名で assets/ に置く）
const logo_lockup = "assets/logo-lockup-light.png";        // ヒーロー：ロックアップ全体（暗い背景用）
const logo_wordmark = "assets/logo-wordmark-light-plain.png";  // ヘッダー／フッター／ヒーロー：筆記体だけ
//  ↑ 版下の「to」に重なっていた朱の落款を消したもの。
//    落款ごと出したい場合は "assets/logo-wordmark-light.png" に戻してください。
const logo_lockup_plain = "assets/logo-lockup-light-plain.png"; // 落款なしのロックアップ全体（予備）
const logo_illustration = "assets/logo-illustration.jpg";  // ストーリー欄：イラスト入りのロゴ（台紙ごと）

// Googleタグマネージャーのコンテナ ID（例: "GTM-XXXXXXX"）
// ★空 "" のあいだは計測タグを一切出力しません。
const gtm_id = "";

// 全店舗の共通設定。各店舗で値を書けば、そちらが優先されます。
const defaults = {
  instagram_official: "", // Instagram未設定店のリンク先。★要記入
  google_rating: "",
  google_count: "",
  google_reviews_url: "",
  station_en: "",
  station_note: "",
  hours_note: "",
  hours_special: "",
  seats: "",
  banner: "",
  farm_photo: "assets/farm-01.jpg",
  farmer_photo: "assets/farm-02.jpg",
  reserve_system: "tablecheck",
};

// ============================================================================
//  店舗一覧
// ============================================================================
const stores = [
  // ─────────────────────────────────────────────
  // 日本橋店   →  /osaka/nipponbashi/
  // ─────────────────────────────────────────────
  {
    internal_name: "日本橋",

    // --- 閉店 ---
    //     closed: true のあいだは、通常のLPの代わりに閉店告知ページ（noindex・予約導線なし）を出します。
    //     closed_nearby に書いた店舗へのリンクを告知ページに表示します。
    closed: true,
    closed_nearby: [
      {
        name: "Wagyu Steak & Burger (Halal) — Dotonbori Higashidori",
        note: "1-3-1 Dotonbori, Chuo-ku, Osaka",
        url: "https://steak.halal-food-wagyu.com/osaka/dotonbori-higashidori/",
      },
      {
        name: "Wagyu Burger (Halal) — Dotonbori Higashidori",
        note: "1F, 1-3-24 Dotonbori, Chuo-ku, Osaka",
        url: "https://burger.halal-food-wagyu.com/osaka/dotonbori-higashidori/",
      },
    ],

    // --- 店名（Googleマップ登録名。ヒーローにこのまま表示されます） ---
    name: "Farm to Table 和牛烧肉自助 Wagyu Yakiniku BBQ All-You-Can-Eat Dotonbori Restaurant",
    name_short: "Nipponbashi",

    // --- URL ---
    region: "osaka",
    slug: "nipponbashi",

    // --- ページ内の地名表示 ---
    area_label: "DOTONBORI · OSAKA",
    city: "Osaka",

    // --- 最上部の帯（クリックで予約ページへ飛びます） ---
    banner: "", // 最上部の帯。空 "" で非表示（いまは出していません）

    // --- 住所・最寄り駅 ---
    address_jp: "〒542-0084 大阪府大阪市中央区宗右衛門町３−４ 2F",
    address_en: "2F, 3-4 Soemoncho, Chuo-ku, Osaka 542-0084, Japan",
    station_en: "", // 最寄り駅。記入すると行が出ます
    station_note: "",

    // --- 営業時間 ---
    hours: "11:00 — 23:00",
    hours_note: "", // 例 "Open Daily" や "L.O. 22:00"。記入すると小さく出ます
    hours_special: "",
    seats: "",

    // --- 電話番号 ---
    tel_display: "080-2280-7302",
    tel_raw: "818022807302",

    // --- リンク ---
    reserve_system: "tablecheck",
    // ロケール（/ja/ の部分）はコード側で表示言語に合わせて自動で差し替えます。
    // ここには /ja/ のまま貼っておいてください。
    tablecheck_url: "",
    maps_link: "https://maps.app.goo.gl/fMNHLi2w4oskni6Q9",
    maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d797.9220455923532!2d135.5041388400387!3d34.669381613237995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000e7fc7e5eada3%3A0x495f6f70d66e7141!2zRmFybSB0byBUYWJsZSDlkozniZvng6fogonoh6rliqkgV2FneXUgWWFraW5pa3UgQkJRIEFsbC1Zb3UtQ2FuLUVhdCBEb3RvbmJvcmkgUmVzdGF1cmFudA!5e0!3m2!1sja!2sjp!4v1788766198190!5m2!1sja!2sjp",
    instagram_url: "",

    // --- Googleレビュー ---
    google_rating: "",
    google_count: "",
    google_reviews_url: "",

    // --- 写真 ---
    //     いただいた実写真を使っています。差し替えるときは同じファイル名で assets/ に置く
    hero_photos: [
      "assets/hero-01.jpg", // 盛り合わせの引き
      "assets/hero-02.jpg", // 夜・道頓堀を望む席
      "assets/hero-03.jpg", // 炭火の上の一枚
    ],
    gallery: [
      { src: "assets/guests-01.jpg", caption: "Window seats" },
      { src: "assets/interior-02.jpg", caption: "Booth seating" },
      { src: "assets/interior-03.jpg", caption: "Dining room" },
      { src: "assets/interior-01.jpg", caption: "Over Dotonbori" },
    ],
    farm_photo: "assets/farm-01.jpg",     // ストーリー欄（牧場の牛）
    farmer_photo: "assets/farm-02.jpg",   // 強み欄（生産者と牛）

    // --- 食べ放題コース ---
    //     金額は現在すべて非表示です（price が空 "" のため）。
    //     出したくなったら price に "¥4,980" のように入れるだけで表示されます。
    //     soft_drinks / alcohol を true にすると、そのコースで選べる飲み放題として出ます。
    //     featured: true にすると、そのコースが目立つ表示になります（1つだけ推奨）
    //     courses を空 [] にすると、コース欄がまるごと消えます。
    courses: [
      {
        name: "Wagyu Course",
        name_jp: "和牛焼肉食べ放題",
        price: "", // 空 "" なら金額を表示しません
        duration: "", // 例 "100 min"。空なら出ません
        featured: false,
        soft_drinks: true, // ソフトドリンク飲み放題あり
        alcohol: true, // アルコール飲み放題あり
        items: [], // 内容を出したくなったら "上カルビ / Premium short rib" のように行を足す
      },
      {
        name: "Kobe Beef Course",
        name_jp: "神戸牛焼肉食べ放題",
        price: "",
        duration: "",
        featured: false,
        soft_drinks: true,
        alcohol: true,
        items: [],
      },
    ],

    // --- 飲み放題（出さない場合は null） ---
    drinks: null,
  },
];

// ============================================================================
//  ここから下はプログラムです。編集しないでください。
// ============================================================================
const merged = stores.map((store) => {
  const m = { ...defaults, ...store };
  if (!m.instagram_url) m.instagram_url = m.instagram_official;
  return m;
});

export default {
  domain,
  brand,
  founded,
  og_image,
  logo_lockup,
  logo_lockup_plain,
  logo_wordmark,
  logo_illustration,
  gtm_id,
  defaults,
  stores: merged,
};
