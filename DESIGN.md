---
version: alpha
name: michixsa
description: 1本の道と、ロゴの x の草だけで見せる、少人数の Web 制作チームのサイト。
colors:
  primary: "#18212B"
  light:
    paper: "#F6F8F7"
    ink: "#18212B"
    ink-soft: "#4B5763"
    hairline: "#D3DAD7"
    road: "#D8CCAA"
    leaf-back: "#11573F"
    leaf-front: "#3F8F2E"
    leaf-text: "#11573F"
    sky-top: "#B3D9F3"
    sky-bottom: "#E4F2FB"
  dark:
    paper: "#161A1E"
    ink: "#ECEFED"
    ink-soft: "#AEB8B4"
    hairline: "#30373D"
    road: "#464133"
    leaf-back: "#3F8F2E"
    leaf-front: "#9BE07A"
    leaf-text: "#9BE07A"
    sky-top: "#0A1530"
    sky-bottom: "#1A2540"
    star: "#F2E6C4"
typography:
  display-sm:
    fontFamily: Hiragino Sans
    fontSize: 40px
    fontWeight: 800
    lineHeight: 1.28
    letterSpacing: 0.02em
  headline-lg-sm:
    fontFamily: Hiragino Sans
    fontSize: 28px
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: 0.02em
  headline-md-sm:
    fontFamily: Hiragino Sans
    fontSize: 24px
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: 0.02em
  title-sm:
    fontFamily: Hiragino Sans
    fontSize: 20px
    fontWeight: 800
    lineHeight: 1.4
  body-lg-sm:
    fontFamily: Hiragino Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.85
  body-md-sm:
    fontFamily: Hiragino Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.85
  label-sm:
    fontFamily: Hiragino Sans
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.3
  caption-sm:
    fontFamily: Hiragino Sans
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.6
  display-lg:
    fontFamily: Hiragino Sans
    fontSize: 72px
    fontWeight: 800
    lineHeight: 1.28
    letterSpacing: 0.02em
  headline-lg-lg:
    fontFamily: Hiragino Sans
    fontSize: 40px
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: 0.02em
  headline-md-lg:
    fontFamily: Hiragino Sans
    fontSize: 30px
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: 0.02em
  title-lg:
    fontFamily: Hiragino Sans
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.4
  body-lg-lg:
    fontFamily: Hiragino Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.85
  body-md-lg:
    fontFamily: Hiragino Sans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.85
  label-lg:
    fontFamily: Hiragino Sans
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.3
  caption-lg:
    fontFamily: Hiragino Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
spacing:
  2xs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  measure: 34em
  max-width: 1200px
  gutter-sm: 16px
  gutter-lg: 32px
  road-sm: 44px
  road-md: 56px
  road-lg: 72px
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 24px
  full: 9999px
components:
  page:
    backgroundColor: "{colors.light.paper}"
    textColor: "{colors.light.ink}"
    typography: "{typography.body-md-sm}"
  page-lg:
    typography: "{typography.body-md-lg}"
  page-dark:
    backgroundColor: "{colors.dark.paper}"
    textColor: "{colors.dark.ink}"
  note:
    textColor: "{colors.light.ink-soft}"
    typography: "{typography.caption-sm}"
  note-lg:
    typography: "{typography.caption-lg}"
  note-dark:
    textColor: "{colors.dark.ink-soft}"
  divider:
    backgroundColor: "{colors.light.hairline}"
    height: 1px
  divider-dark:
    backgroundColor: "{colors.dark.hairline}"
  hero-title:
    typography: "{typography.display-sm}"
  hero-title-lg:
    typography: "{typography.display-lg}"
  hero-lead:
    typography: "{typography.body-lg-sm}"
  hero-lead-lg:
    typography: "{typography.body-lg-lg}"
  section-title:
    typography: "{typography.headline-lg-sm}"
  section-title-lg:
    typography: "{typography.headline-lg-lg}"
  stretch-title:
    typography: "{typography.headline-md-sm}"
  stretch-title-lg:
    typography: "{typography.headline-md-lg}"
  place-title:
    typography: "{typography.title-sm}"
  place-title-lg:
    typography: "{typography.title-lg}"
  button-primary:
    backgroundColor: "{colors.light.ink}"
    textColor: "{colors.light.paper}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 48px
    padding: 24px
  button-primary-lg:
    typography: "{typography.label-lg}"
  button-primary-dark:
    backgroundColor: "{colors.dark.ink}"
    textColor: "{colors.dark.paper}"
  button-mail:
    backgroundColor: "{colors.light.ink}"
    textColor: "{colors.light.paper}"
    typography: "{typography.title-lg}"
    rounded: "{rounded.lg}"
    padding: 24px
  details-summary:
    textColor: "{colors.light.ink}"
    typography: "{typography.label-sm}"
    height: 48px
  focus-ring:
    rounded: "{rounded.sm}"
  road:
    backgroundColor: "{colors.light.road}"
    width: "{spacing.road-sm}"
  road-md:
    width: "{spacing.road-md}"
  road-lg:
    width: "{spacing.road-lg}"
  road-dark:
    backgroundColor: "{colors.dark.road}"
  grass-back:
    backgroundColor: "{colors.light.leaf-back}"
  grass-front:
    backgroundColor: "{colors.light.leaf-front}"
  grass-back-dark:
    backgroundColor: "{colors.dark.leaf-back}"
  grass-front-dark:
    backgroundColor: "{colors.dark.leaf-front}"
  grass-text:
    textColor: "{colors.light.leaf-text}"
  grass-text-dark:
    textColor: "{colors.dark.leaf-text}"
  sky:
    backgroundColor: "{colors.light.sky-top}"
  sky-horizon:
    backgroundColor: "{colors.light.sky-bottom}"
  sky-dark:
    backgroundColor: "{colors.dark.sky-top}"
  sky-horizon-dark:
    backgroundColor: "{colors.dark.sky-bottom}"
  sky-star-dark:
    backgroundColor: "{colors.dark.star}"
  picture-frame:
    rounded: "{rounded.md}"
  detour:
    rounded: "{rounded.none}"
---

# michixsa のデザインの決まり

michixsa.com のデザインの決まりです。トップページ（`src/pages/index.astro` と `src/styles/top.css`）と、サイト全体の色・文字・ヘッダー・フッター（`src/styles/global.css`）は、この決まりに沿って作っています。見た目を変えたくなったら、先にこのファイルを直し、それからコードを直します。

## Overview

**主役は1つ、道と草だけ。ほかは静かに整えます。**

- **誰のためのサイトか**：Web の専門家ではない、小さなお店や会社の人です。リンク1つで「どんなチームか」「料金の目安」「作例」がわかり、メールで相談できることが目的です。
- **目指す印象（3つの言葉）**：「落ち着いている」「手ざわりがある」「少しだけ遊ぶ」。【要確認】オーナーの言葉で決め直します。
- **いちばん目立たせるもの**：ページ全体を通る1本の道と、ロゴの x と同じ形の草です。道が横切るところが内容の区切りです。そこに人が歩いている小さな場面を置きます。
- **ほかのすべて**：文字は1つの列にそろえ、枠・影・カード・色付きの帯は使いません。目立たせる場所を道と草のほかに増やすと、どれも目立たなくなるためです。
- **迷ったとき**：シャネルの「出かける前に鏡を見て、アクセサリーを1つ外しなさい」に従い、足すより外します。

サイト全体の配色も、下の Colors に合わせました（`AGENTS.md` の配色の決まりも同じです）。

## Colors

ロゴの色をそのまま使います。強い色は墨の1色だけで、ボタンもリンクも墨です。

- **紙（paper）**：背景です。ロゴを置いてよい色（明るい表示 `#F6F8F7`、暗い表示 `#161A1E`）に限ります。
- **墨（ink）**：文字とボタンです。紙に対して、明るい表示で 15.25:1、暗い表示で 15.11:1 あります。空の上でも 10.95:1 以上です。
- **薄墨（ink-soft）**：補足の文字です。紙に対して、明るい表示で 6.93:1、暗い表示で 8.59:1 あるので、小さな文字にも使えます。
- **道（road）**：淡いわら色の土の道です。確認用ページで「少し濃く」を選んだ色です。文字は載せません。
- **草（leaf-back・leaf-front）**：奥の葉が濃く、手前の葉が明るい順です。ロゴと同じ順で、入れ替えません。
- **緑は草だけに使います。** 見出し・ボタン・リンクに緑を使うと、草が主役でなくなります。文字に緑がどうしても要るときだけ leaf-text を使います。
- **空（sky-top・sky-bottom）**：ヒーローの上だけに使います。昼は青空、夜は紺の空に星（star）です。

## Typography

端末に入っているゴシック体だけを使います。Web フォントは読み込みません。先頭はロゴと同じ系統のヒラギノ角ゴシックで、ない端末では次の順に代わりを使います：`"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans JP", "Noto Sans CJK JP", "BIZ UDPGothic", Meiryo, sans-serif`。

- **大きさは上の段階からだけ選びます。** 名前の最後が `-sm` はスマートフォン、`-lg` はパソコン（幅 64rem 以上）で、それぞれ8段階です。段階にない大きさ（17.5px など）は作りません。
- **個性は文字の大きさの差で出します。** フォントを選べない分、ヒーローの見出し（display）は本文の4倍以上にし、ほかの見出しとはっきり差をつけます。
- スマートフォンのヒーローの見出しだけは、幅の狭い端末で折り返さないよう、画面幅に合わせて 40px より小さくなってかまいません（`min(10.4vw, 40px)`）。
- 3列に並べる短い見出し（「大事にしていること」）は、title では列に収まらないので body-lg の大きさを太字で使います。
- **太さは3つだけです。** 見出しは 800、ボタン・ラベルは 700、本文は 400 です。
- 見出しには `font-feature-settings: "palt"` をかけ、字間を詰めます。本文にはかけません。
- 1行は 34 文字（`spacing.measure`）までにします。
- 見出しの句の途中や、段落の最後の1〜2文字だけで改行しないよう、`.phrase` で句をまとめます。

## Layout

モバイルファーストで作ります。狭い画面のスタイルを先に書き、`min-width` で広げます。

- **余白は 4px を単位にした9段階**（`2xs` 4px 〜 `4xl` 96px）から選びます。段階にない値（14px、22px など）は使いません。
- **画面の左右の余白**は、スマートフォンで 16px、タブレット（48rem）以上で 32px です。中身の最大幅は 1200px です。
- **道の位置を決める値**（道の中心までの距離、道側の文字の余白、寄り道の脇道の張り出しなど）は、道の太さから決まるので、余白の段階の外です。
- **道の太さ**は、スマートフォンで 44px、タブレット（48rem 以上）で 56px、パソコン（64rem 以上）で 72px です。
- **区間の並び**：道は区間の片側を縦に走り、区切りで反対側へ横切ります。文字はいつも道の内側の1列にそろえます。パソコンでは、左に見出し、右に本文を置きます。
- **区切りと区切りの間**は 64px（sm）〜 96px（lg）空けます。詰めると道が描けず、空けすぎると間延びするためです。

## Elevation & Depth

影は使いません。奥行きは、重なりの順番で出します。

1. 空（ヒーローだけ）
2. 奥の草（道の後ろ）
3. 道
4. 人の絵
5. 手前の草（道の前。人の足元は隠さない）

文字のまわりに枠や色付きの板は置きません。

## Shapes

形の基本は、道の曲線と草の葉の曲線です。四角い部品の角は、次の4つだけです。

- **ボタン**：丸い端（`full`）。押せるものは、すべてこの形です。
- **メールで相談する**：ページの最後の大きなボタンだけ `lg`（24px）。
- **絵の仮の枠など、小さな部品**：`md`（8px）。
- **キーボードで選んだときの枠**：`sm`（4px）。

寄り道の脇道の曲線は、道の形として描くので、この段階の外です。

## Motion & Micro-interaction

動くのは草だけです。

- 草は、ページを開いたときに一度だけ、左から風が吹いて揺れます。ページの中で、見る人の動作なしに動くのはこの1回だけです。
- それ以外は、見る人の動作（スクロール、カーソルでなでる、「くわしく」の開け閉め）への返事としてだけ揺れます。勝手に揺れ続けることはしません。
- 揺れはばねの動きで、いちばん大きく傾いても約17度です。時間ではなく、ばねの強さと止まりやすさで決めています（PR #1 の `script.js`）。
- 動きを減らす設定（`prefers-reduced-motion: reduce`）の人には、草も動かしません。
- ボタンやリンクの見た目の変化は 100ms、`ease-out` だけです。スクロールで文字を浮かび上がらせる演出は使いません。

## Voice & Content Strategy

- **話し方**：です・ます調で、ていねいに、短く。感嘆符（！）や大げさな言葉（「最高の」「圧倒的」など）は使いません。
- **専門用語**：使わずに言い換えます。プログラミング言語の名前は出しません。
- **金額**：税込の目安として「80,000円〜」と書き、「〜」を外しません。金額は `src/data/offer.ts` からだけ読み込みます。
- **ボタンの言葉**：押すと何が起きるかを書きます（「メールで相談する」）。「送信」「こちら」は使いません。
- **約束しないこと**：障害対応を「24時間」「夜間・休日も」とは書きません。受付時間と範囲は「ご相談のうえ決めます」と書きます。
- **相談の窓口**：`info@michixsa.com` へのメールだけです。入力フォームは置かず、対面の打ち合わせはしないと書きます。

## Components

上の `components` では、名前の最後が `-lg` の部品はパソコンでの値、`-dark` の部品は暗い表示での値だけを書いています。書いていない値は、元の部品と同じです。

- **ボタン（button-primary）**：墨の地に紙の色の文字、丸い端、高さ 48px 以上です。暗い表示では色が入れ替わります。
- **メールで相談する（button-mail）**：ページの最後に1つだけ置く大きなボタンです。
- **仕事の項目（place）**：名前・金額・1文だけを見せ、続きは「くわしく」で開きます。目印は草の株で、番号やアイコンは付けません。
- **金額（place-price）**：title の大きさで、見出しと同じ太さにします。
- **くわしく（details-summary）**：押せる高さを 48px 以上にします。
- **道（road・road-lg）**：太さは Layout の3段階です。中央の線は引きません。車道に見えるためです。
- **人の絵（picture-frame）**：道の上に立たせ、足元は手前の草で隠しません。AI で生成した絵を、ビルドのときに AVIF に変えて軽くしています（`index.astro` の `pics`）。
- **ファビコン（`public/favicon.svg`・`favicon.ico`）**：ロゴの x の草だけを、角の丸い紙の上に置きます。紙と草の色は端末の表示に合わせて切り替わり、明るい表示では白っぽい紙、暗い表示では黒っぽい紙になります。背景を付けるのは、タブの色に関係なく同じ見え方にするためです。`favicon.ico` は SVG を読めないブラウザ向けで、明るい表示の絵を 16px と 32px にしたものです。
- **サンプルのカード**：「できること」のすぐあとの区間に、架空のサンプルを横に並べます。スマートフォンでは横にずらして見ます。別のサイトの画面を見せるものなので、ここだけは枠のあるカードにします。どのカードにも「架空のサンプル」の札を付けます。

## Do's and Don'ts

- Do：目立たせるのは道と草だけにする
- Do：絵は1つの区切りに1つまでにする（人か景色のどちらか）。ヒーローだけは、人1人と空を置いてよい
- Do：文字の大きさ・余白・角の丸みは、上の段階から選ぶ
- Do：文字と背景のコントラストを 4.5:1 以上にする（大きな見出しは 3:1 以上）
- Do：明るい表示・暗い表示・幅 390px・幅 1280px の4通りで、画面を見て確かめる
- Don't：見出しの1語だけ色や太さを変える
- Don't：見出しの上に英語のラベル（「SERVICE」など）を置く
- Don't：番号（01・02・03）を、順番のない内容に付ける。番号は「進め方」だけ
- Don't：同じ形のカードを並べる（サンプルの区間だけは例外）、影を付ける、グラデーションで飾る
- Don't：緑を草のほかに使う
- Don't：ページ全体の背景を空・地面・草原にする（下の「試してやめたこと」）
- Don't：文字の後ろに模様や絵を置く

## 試してやめたこと

同じことを繰り返し試さないための記録です。

| 試したこと | 結果 | やめた理由 |
|---|---|---|
| ページ全体を空にする | やめた | 道が空に浮いて見える。ロゴを置ける背景色の決まりを守れない |
| 空・砂色の地面・夕焼け | やめた | オーナーの好みに合わなかった |
| 余白を x の草で埋めた草原 | やめた | にぎやかになり、道と草が目立たなくなった |
| 道ばたの草を3倍にする | やめた | 道の外側で草どうしが重なる。2倍に決めた |
| 道ばたの景色の絵（山、ベンチ、道しるべ、岩） | やめた | 「絵は1つの区切りに1つまで」に合わせた。景色はヒーローの空の鳥と、終点のテントだけ |

## 未決事項

- 目指す印象の3つの言葉（Overview）
- 人の絵が AI で生成したものであることを、サイトに書くかどうか
- 実機（iPhone の Safari など）では、まだ見ていない
