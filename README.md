**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 구조 먼저 그리기 연구실 03 · 얼굴 편 — 같은 기준선, 다른 얼굴

원 하나와 가로선 몇 줄로 정면 얼굴을 세우고, 남성과 여성의 윤곽·눈·부위 높이·귀·목이 어떻게 다른지 실험으로 익힌 뒤, 그 기준선을 AI 얼굴 문장과 가림 영역으로 옮겨 봅니다. 얼굴 그림 실패 8종 진단과 실전 연습장까지.

- 사이트: https://adminmrobo.github.io/drawing_lab_03/
- 글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 구성
| 부 | 페이지 | 내용 |
|---|---|---|
| 목차 | `index.html` | 세 줄 요약, 편 목록, 전체 흐름, 한눈에 보는 기준값, 등장인물, 원리와 출처 |
| 1부 | `01_front_female.html` | 정면 얼굴 — 기준선, 원 깎기, 눈 상자, 부위 다듬기 (모델 모아) |
| 2부 | `02_front_male.html` | 정면 남성 얼굴 — 원 + 장기말, 세 간격, 남녀 위치, 목과 어깨 (모델 박사) |
| 3부 | `03_profile.html` | 옆얼굴 — 기본 도형, 귀 위치, 코~턱 굴곡, 목 기울기 (시아·박사) |
| 4부 | `04_variation.html` | 변형과 점검 — 눈꺼풀, 안경, 정면 자세, 옆얼굴 점검 (하루·박사) |
| 5부 | `05_ai_face.html` | AI로 얼굴 고정하기 — 얼굴 문장, 각도별 기준선, 가림 영역, 화풍 |
| 6부 | `06_failure_lab.html` | 실패 사례 실험실 — 진단 순서, 실패 8종, 나이 쏠림 막기 |
| 7부 | `practice/index.html` | 실전 연습장 — 비율 작업대, 남녀 바꾸기판, 얼굴 문장 공방, 진단 데스크 |

## 원리와 출처
그리기 원리는 YANAMi 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(ホビージャパン, 2018) 1장을 참고해 정리했습니다. 그 밖의 출처(Loomis 1956, Farkas 외 1985, RePaint 2022, 잠재 확산 모델 2022)는 각 페이지 바닥글에 있습니다. 비율 숫자는 모두 설명용 예시값입니다.

## 빌드와 점검
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
작성 방침: `docs/WRITING_POLICY.md` · 그림 36장(`assets/img/`, Genspark): 요청문 `docs/image_requests/`(본문·표지 24장), `docs/image_requests_make/`(비교 12장), 실제 그림 설명 `build/img_notes.py` · 연습 과제 예상 결과 요청문 `docs/image_requests_drill/`(15장) · 페르소나 검사: `docs/persona_review.md`

캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 캐릭터 그림: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 03 · Face Edition — same guidelines, different faces

Set up a front-facing face with one circle and a few horizontal lines, learn through experiments how male and female outlines, eyes, part heights, ears, and necks differ, then carry those guidelines over to AI face sentences and occluded regions. Includes diagnosis of eight face-drawing failures and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_03/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the Korean original and six translations.

- How to choose: Pick a language from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is a supported one, you are moved to that language's version. Opening a translated address opens it as is.
- Adding `?lang=en` (for example) to the end of the address opens that language directly.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, reference values at a glance, characters, principles and sources |
| Part 1 | `01_front_female.html` | Front-facing face — guidelines, carving the circle, eye box, refining parts (model Moa) |
| Part 2 | `02_front_male.html` | Front-facing male face — circle + game piece, three gaps, male and female positions, neck and shoulders (model the Doctor) |
| Part 3 | `03_profile.html` | Profile — basic shapes, ear position, nose-to-chin curve, neck tilt (Sia and the Doctor) |
| Part 4 | `04_variation.html` | Variations and checks — eyelids, glasses, front pose, profile checks (Haru and the Doctor) |
| Part 5 | `05_ai_face.html` | Fixing the face with AI — face sentences, per-angle guidelines, occluded regions, art styles |
| Part 6 | `06_failure_lab.html` | Failure Case Lab — diagnosis order, eight failures, preventing age drift |
| Part 7 | `practice/index.html` | Practice Workshop — Proportion Bench, Swap Board, Face Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are summarized with reference to Chapter 1 of YANAMi's 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』 (Hobby Japan, 2018). Other sources (Loomis 1956, Farkas et al. 1985, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion numbers are illustrative example values.

## Build and checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · 36 pictures (`assets/img/`, Genspark): request texts in `docs/image_requests/` (body and cover, 24 pictures), `docs/image_requests_make/` (comparisons, 12 pictures), descriptions of the actual pictures in `build/img_notes.py` · expected-result request texts for the practice drills in `docs/image_requests_drill/` (15 pictures) · persona review: `docs/persona_review.md`

The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先结构绘画研究室 03 · 脸部篇 — 同一基准线，不同的脸

用一个圆和几条横线搭出正面脸，通过实验掌握男女的轮廓·眼·部位高度·耳·颈有何不同，再把这套基准线带到AI脸部句子与遮挡区域中。包含脸部绘画8种失败的诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_03/index.zh.html
- 作者：安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列提供韩文原版及6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次打开韩文页面时，如果浏览器语言是支持的语言，会跳转到对应语言版本。直接打开译文地址则保持不变。
- 在网址末尾加上 `?lang=en` 等参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话总结、篇目列表、整体流程、一图看懂的基准值、登场人物、原理与出处 |
| 第1部 | `01_front_female.html` | 正面脸 — 基准线、圆的削法、眼框、部位细化（模特 茉雅） |
| 第2部 | `02_front_male.html` | 正面男性脸 — 圆 + 棋子、三段间距、男女位置、颈与肩（模特 博士） |
| 第3部 | `03_profile.html` | 侧脸 — 基本图形、耳位、鼻到下巴的曲线、颈的倾斜（西娅·博士） |
| 第4部 | `04_variation.html` | 变形与检查 — 眼睑、眼镜、正面姿态、侧脸检查（Haru·博士） |
| 第5部 | `05_ai_face.html` | 用AI固定脸 — 脸部句子、各角度基准线、遮挡区域、画风 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、防止年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 比例工作台、男女互换台、脸部句子工坊、诊断台 |

## 原理与出处
绘画原理整理自 YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（Hobby Japan, 2018）第1章。其他出处（Loomis 1956、Farkas 等 1985、RePaint 2022、潜在扩散模型 2022）见各页页脚。比例数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 36张图（`assets/img/`，Genspark）：请求书 `docs/image_requests/`（正文·封面24张），`docs/image_requests_make/`（对比12张），实际图片说明 `build/img_notes.py` · 练习题预期结果请求书 `docs/image_requests_drill/`（15张）· 人设检查：`docs/persona_review.md`

角色名称、设定与画作的版权归作者安相善所有，未经许可不得使用。角色画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室 03 · 顔編 — 同じ基準線、違う顔

円ひとつと横線いくつかで正面の顔を立て、男性と女性の輪郭・目・部位の高さ・耳・首がどう違うかを実験で学んでから、その基準線をAIの顔の文章と隠れた領域へ移してみます。顔の絵の失敗8種の診断と実践演習場まで。

- サイト：https://adminmrobo.github.io/drawing_lab_03/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のときその言語版へ移ります。翻訳版のアドレスから入ったときはそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行の要約、編の一覧、全体の流れ、一目で分かる基準値、登場人物、原理と出典 |
| 1部 | `01_front_female.html` | 正面の顔 — 基準線、円を削る、目の箱、部位を整える（モデル：モア） |
| 2部 | `02_front_male.html` | 正面の男性の顔 — 円＋駒、三つの間隔、男女の位置、首と肩（モデル：博士） |
| 3部 | `03_profile.html` | 横顔 — 基本の図形、耳の位置、鼻〜あごのカーブ、首の傾き（シア・博士） |
| 4部 | `04_variation.html` | 変形と点検 — まぶた、メガネ、正面の姿勢、横顔の点検（ハル・博士） |
| 5部 | `05_ai_face.html` | AIで顔を固定する — 顔の文章、角度別の基準線、隠れた領域、画風 |
| 6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏りを防ぐ |
| 7部 | `practice/index.html` | 実践演習場 — 比率の作業台、男女入れ替え板、顔の文章工房、診断デスク |

## 原理と出典
描き方の原理は YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（ホビージャパン, 2018）1章を参考に整理しました。そのほかの出典（Loomis 1956、Farkas 他 1985、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針：`docs/WRITING_POLICY.md` · 絵36枚（`assets/img/`、Genspark）：依頼文 `docs/image_requests/`（本文・表紙24枚）、`docs/image_requests_make/`（比較12枚）、実際の絵の説明 `build/img_notes.py` · 演習課題の予想結果の依頼文 `docs/image_requests_drill/`（15枚）· ペルソナ検査：`docs/persona_review.md`

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 03 · Yuz bo'limi — bir xil yo'riqchi, boshqa yuz

Bitta doira va bir necha gorizontal chiziq bilan old yuzni quring, erkak va ayol kontur, ko'z, qism balandligi, quloq va bo'yinlari qanday farq qilishini tajribada o'rganing, so'ng bu yo'riqchini AI yuz iboralari va yopilgan qismlarga o'tkazing. Yuz rasmidagi 8 xil nuqsonni tashxislash va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_03/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nashr bilan o'qilishi mumkin.

- Qanday tanlash: yuqori menyudagi 🌐 til tanlash katagi yoki o'ng pastdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganda brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tadi. Tarjima manzili bilan kirilsa, u darhol ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Tildagi fayl nomi `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilma
| Bo'lim | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, bo'limlar ro'yxati, umumiy oqim, bir qarashda mezonlar, qahramonlar, tamoyil va manbalar |
| 1-bo'lim | `01_front_female.html` | Old yuz — yo'riqchi chiziq, doira kesish, ko'z qutisi, qismlarni silliqlash (model Moa) |
| 2-bo'lim | `02_front_male.html` | Old erkak yuzi — doira + shaxmat donasi, uch oraliq, jins joylashuvi, bo'yin va yelka (model Doktor) |
| 3-bo'lim | `03_profile.html` | Yon yuz — asosiy shakllar, quloq joyi, burun–iyak egilishi, bo'yin og'ishi (Sia·Doktor) |
| 4-bo'lim | `04_variation.html` | O'zgarishlar va tekshiruv — qovoq, ko'zoynak, old tomon holati, yon yuz tekshiruvi (Haru·Doktor) |
| 5-bo'lim | `05_ai_face.html` | AI bilan yuzni mustahkamlash — yuz iborasi, burchakka qarab yo'riqchi, yopilgan qism, uslub |
| 6-bo'lim | `06_failure_lab.html` | Xato namunalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh siljishini oldini olish |
| 7-bo'lim | `practice/index.html` | Amaliyot maydoni — nisbat stoli, jins almashtirish taxtasi, yuz ibora ustaxonasi, tashxis stoli |

## Tamoyil va manba
Chizish tamoyillari YANAMi kitobi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(Hobby Japan, 2018) 1-bobi asosida tuzilgan. Boshqa manbalar (Loomis 1956, Farkas va boshq. 1985, RePaint 2022, latent diffusion 2022) har bir sahifa pastki qismida. Barcha nisbat raqamlari — tushuntirish uchun misol qiymatlar.

## Qurilish va tekshiruv
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish siyosati: `docs/WRITING_POLICY.md` · 36 rasm (`assets/img/`, Genspark): so'rovlar `docs/image_requests/` (matn va muqova 24 ta), `docs/image_requests_make/` (taqqoslash 12 ta), haqiqiy rasm tavsifi `build/img_notes.py` · mashq natija so'rovlari `docs/image_requests_drill/` (15 ta) · persona tekshiruvi: `docs/persona_review.md`

Qahramon ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Рисуем сначала структуру — Лаборатория 03 · Часть о лице — одна базовая линия, разные лица

С помощью одного круга и нескольких горизонтальных линий строим анфас, экспериментально изучаем, чем отличаются контуры, глаза, высоты частей, уши и шея у мужчин и женщин, а затем переносим эту базовую линию в фразы для AI-лица и перерисовку закрытых областей. Здесь же — диагностика 8 типов ошибок в рисунке лица и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_03/index.ru.html
- Автор · Ан Сан-сон (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в списке 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автопереход: при первом заходе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли адрес перевода, страница открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки о главном, список частей, общий ход, опорные значения, действующие лица, принципы и источники |
| Часть 1 | `01_front_female.html` | Анфас женского лица — базовая линия, срезание круга, коробка глаз, доработка частей (модель Моа) |
| Часть 2 | `02_front_male.html` | Анфас мужского лица — круг + шахматная фигура, три интервала, положение мужских и женских черт, шея и плечи (модель Доктор) |
| Часть 3 | `03_profile.html` | Профиль — базовые фигуры, положение уха, изгиб от носа до подбородка, наклон шеи (Сия · Доктор) |
| Часть 4 | `04_variation.html` | Вариации и проверка — веки, очки, поза анфас, проверка профиля (Хару · Доктор) |
| Часть 5 | `05_ai_face.html` | Фиксация лица с помощью AI — фразы для лица, базовые линии по ракурсам, перерисовка закрытых областей, стили |
| Часть 6 | `06_failure_lab.html` | Лаборатория ошибок — порядок диагностики, 8 типов ошибок, как не допустить сдвига возраста |
| Часть 7 | `practice/index.html` | Практический полигон — верстак пропорций, переключатель полов, мастерская фраз, диагностический стол |

## Принципы и источники
Принципы рисования систематизированы на основе первой главы YANAMi «男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン» (Hobby Japan, 2018). Прочие источники (Loomis 1956, Farkas и соавт. 1985, RePaint 2022, латентные диффузионные модели 2022) указаны в нижней части каждой страницы. Все числа пропорций — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Правила написания: `docs/WRITING_POLICY.md` · 36 картинок (`assets/img/`, Genspark): запросы `docs/image_requests/` (обложки и основной текст, 24), `docs/image_requests_make/` (сравнения, 12), описания реальных картинок `build/img_notes.py` · запросы для ожидаемых результатов упражнений `docs/image_requests_drill/` (15) · проверка персонажей: `docs/persona_review.md`

Имена, настройки и рисунки персонажей не могут использоваться без разрешения правообладателя Ан Сан-сона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 03 · Phần khuôn mặt — cùng đường chuẩn, khuôn mặt khác

Dựng khuôn mặt chính diện bằng một vòng tròn và vài đường ngang, rồi học bằng thí nghiệm viền, mắt, chiều cao bộ phận, tai và cổ khác nhau thế nào giữa nam và nữ, sau đó chuyển đường chuẩn đó sang câu mô tả khuôn mặt AI và vùng bị che. Gồm cả chẩn đoán tám loại lỗi vẽ khuôn mặt và phòng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_03/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch ngoại ngữ.

- Cách chọn: chọn từ hộp 🌐 Ngôn ngữ ở menu trên cùng hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ, trang sẽ chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì sẽ mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Ba dòng tóm tắt, danh sách các phần, luồng toàn bộ, giá trị chuẩn trong một cái nhìn, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_front_female.html` | Khuôn mặt chính diện — đường chuẩn, cắt vòng tròn, hộp mắt, tinh chỉnh bộ phận (mẫu Moa) |
| Phần 2 | `02_front_male.html` | Khuôn mặt chính diện nam — vòng tròn + quân cờ, ba khoảng cách, vị trí nam nữ, cổ và vai (mẫu Tiến sĩ) |
| Phần 3 | `03_profile.html` | Mặt nghiêng — hình cơ bản, vị trí tai, độ cong mũi~cằm, độ nghiêng cổ (Sia·Tiến sĩ) |
| Phần 4 | `04_variation.html` | Biến thể và kiểm tra — mí mắt, kính, tư thế chính diện, kiểm tra mặt nghiêng (Haru·Tiến sĩ) |
| Phần 5 | `05_ai_face.html` | Cố định khuôn mặt bằng AI — câu mô tả khuôn mặt, đường chuẩn theo góc, vùng bị che, phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm lỗi — thứ tự chẩn đoán, tám loại lỗi, chặn lệch tuổi |
| Phần 7 | `practice/index.html` | Phòng thực hành — bàn tỉ lệ, bàn đổi nam nữ, xưởng cụm khuôn mặt, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên chương 1 của YANAMi 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(ホビージャパン, 2018). Các nguồn khác (Loomis 1956, Farkas và cộng sự 1985, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) được ghi ở chân trang từng bài. Mọi con số tỉ lệ đều là giá trị ví dụ phục vụ giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Nguyên tắc viết: `docs/WRITING_POLICY.md` · 36 hình (`assets/img/`, Genspark): yêu cầu `docs/image_requests/` (24 hình chính và bìa), `docs/image_requests_make/` (12 hình so sánh), mô tả hình thực tế `build/img_notes.py` · yêu cầu kết quả dự kiến bài tập `docs/image_requests_drill/` (15 hình) · kiểm tra persona: `docs/persona_review.md`

Tên, thiết lập và tranh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng khi chưa có sự cho phép. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Structure-First Drawing Lab 03 · Face Edition — same guidelines, different faces

Set up a front-facing face with one circle and a few horizontal lines, learn through experiments how male and female outlines, eyes, part heights, ears, and necks differ, then carry those guidelines over to AI face sentences and occluded regions. Includes diagnosis of eight face-drawing failures and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_03/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the Korean original and six translations.

- How to choose: Pick a language from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is a supported one, you are moved to that language's version. Opening a translated address opens it as is.
- Adding `?lang=en` (for example) to the end of the address opens that language directly.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, reference values at a glance, characters, principles and sources |
| Part 1 | `01_front_female.html` | Front-facing face — guidelines, carving the circle, eye box, refining parts (model Moa) |
| Part 2 | `02_front_male.html` | Front-facing male face — circle + game piece, three gaps, male and female positions, neck and shoulders (model the Doctor) |
| Part 3 | `03_profile.html` | Profile — basic shapes, ear position, nose-to-chin curve, neck tilt (Sia and the Doctor) |
| Part 4 | `04_variation.html` | Variations and checks — eyelids, glasses, front pose, profile checks (Haru and the Doctor) |
| Part 5 | `05_ai_face.html` | Fixing the face with AI — face sentences, per-angle guidelines, occluded regions, art styles |
| Part 6 | `06_failure_lab.html` | Failure Case Lab — diagnosis order, eight failures, preventing age drift |
| Part 7 | `practice/index.html` | Practice Workshop — Proportion Bench, Swap Board, Face Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are summarized with reference to Chapter 1 of YANAMi's 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』 (Hobby Japan, 2018). Other sources (Loomis 1956, Farkas et al. 1985, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion numbers are illustrative example values.

## Build and checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · 36 pictures (`assets/img/`, Genspark): request texts in `docs/image_requests/` (body and cover, 24 pictures), `docs/image_requests_make/` (comparisons, 12 pictures), descriptions of the actual pictures in `build/img_notes.py` · expected-result request texts for the practice drills in `docs/image_requests_drill/` (15 pictures) · persona review: `docs/persona_review.md`

The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 03 · Face Edition — same guidelines, different faces

Set up a front-facing face with one circle and a few horizontal lines, learn through experiments how male and female outlines, eyes, part heights, ears, and necks differ, then carry those guidelines over to AI face sentences and occluded regions. Includes diagnosis of eight face-drawing failures and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_03/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the Korean original and six translations.

- How to choose: Pick a language from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is a supported one, you are moved to that language's version. Opening a translated address opens it as is.
- Adding `?lang=en` (for example) to the end of the address opens that language directly.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, reference values at a glance, characters, principles and sources |
| Part 1 | `01_front_female.html` | Front-facing face — guidelines, carving the circle, eye box, refining parts (model Moa) |
| Part 2 | `02_front_male.html` | Front-facing male face — circle + game piece, three gaps, male and female positions, neck and shoulders (model the Doctor) |
| Part 3 | `03_profile.html` | Profile — basic shapes, ear position, nose-to-chin curve, neck tilt (Sia and the Doctor) |
| Part 4 | `04_variation.html` | Variations and checks — eyelids, glasses, front pose, profile checks (Haru and the Doctor) |
| Part 5 | `05_ai_face.html` | Fixing the face with AI — face sentences, per-angle guidelines, occluded regions, art styles |
| Part 6 | `06_failure_lab.html` | Failure Case Lab — diagnosis order, eight failures, preventing age drift |
| Part 7 | `practice/index.html` | Practice Workshop — Proportion Bench, Swap Board, Face Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are summarized with reference to Chapter 1 of YANAMi's 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』 (Hobby Japan, 2018). Other sources (Loomis 1956, Farkas et al. 1985, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion numbers are illustrative example values.

## Build and checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · 36 pictures (`assets/img/`, Genspark): request texts in `docs/image_requests/` (body and cover, 24 pictures), `docs/image_requests_make/` (comparisons, 12 pictures), descriptions of the actual pictures in `build/img_notes.py` · expected-result request texts for the practice drills in `docs/image_requests_drill/` (15 pictures) · persona review: `docs/persona_review.md`

The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先结构绘画研究室 03 · 脸部篇 — 同一基准线，不同的脸

用一个圆和几条横线搭出正面脸，通过实验掌握男女的轮廓·眼·部位高度·耳·颈有何不同，再把这套基准线带到AI脸部句子与遮挡区域中。包含脸部绘画8种失败的诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_03/index.zh.html
- 作者：安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列提供韩文原版及6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次打开韩文页面时，如果浏览器语言是支持的语言，会跳转到对应语言版本。直接打开译文地址则保持不变。
- 在网址末尾加上 `?lang=en` 等参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话总结、篇目列表、整体流程、一图看懂的基准值、登场人物、原理与出处 |
| 第1部 | `01_front_female.html` | 正面脸 — 基准线、圆的削法、眼框、部位细化（模特 茉雅） |
| 第2部 | `02_front_male.html` | 正面男性脸 — 圆 + 棋子、三段间距、男女位置、颈与肩（模特 博士） |
| 第3部 | `03_profile.html` | 侧脸 — 基本图形、耳位、鼻到下巴的曲线、颈的倾斜（西娅·博士） |
| 第4部 | `04_variation.html` | 变形与检查 — 眼睑、眼镜、正面姿态、侧脸检查（Haru·博士） |
| 第5部 | `05_ai_face.html` | 用AI固定脸 — 脸部句子、各角度基准线、遮挡区域、画风 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、防止年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 比例工作台、男女互换台、脸部句子工坊、诊断台 |

## 原理与出处
绘画原理整理自 YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（Hobby Japan, 2018）第1章。其他出处（Loomis 1956、Farkas 等 1985、RePaint 2022、潜在扩散模型 2022）见各页页脚。比例数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 36张图（`assets/img/`，Genspark）：请求书 `docs/image_requests/`（正文·封面24张），`docs/image_requests_make/`（对比12张），实际图片说明 `build/img_notes.py` · 练习题预期结果请求书 `docs/image_requests_drill/`（15张）· 人设检查：`docs/persona_review.md`

角色名称、设定与画作的版权归作者安相善所有，未经许可不得使用。角色画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室 03 · 顔編 — 同じ基準線、違う顔

円ひとつと横線いくつかで正面の顔を立て、男性と女性の輪郭・目・部位の高さ・耳・首がどう違うかを実験で学んでから、その基準線をAIの顔の文章と隠れた領域へ移してみます。顔の絵の失敗8種の診断と実践演習場まで。

- サイト：https://adminmrobo.github.io/drawing_lab_03/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のときその言語版へ移ります。翻訳版のアドレスから入ったときはそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行の要約、編の一覧、全体の流れ、一目で分かる基準値、登場人物、原理と出典 |
| 1部 | `01_front_female.html` | 正面の顔 — 基準線、円を削る、目の箱、部位を整える（モデル：モア） |
| 2部 | `02_front_male.html` | 正面の男性の顔 — 円＋駒、三つの間隔、男女の位置、首と肩（モデル：博士） |
| 3部 | `03_profile.html` | 横顔 — 基本の図形、耳の位置、鼻〜あごのカーブ、首の傾き（シア・博士） |
| 4部 | `04_variation.html` | 変形と点検 — まぶた、メガネ、正面の姿勢、横顔の点検（ハル・博士） |
| 5部 | `05_ai_face.html` | AIで顔を固定する — 顔の文章、角度別の基準線、隠れた領域、画風 |
| 6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏りを防ぐ |
| 7部 | `practice/index.html` | 実践演習場 — 比率の作業台、男女入れ替え板、顔の文章工房、診断デスク |

## 原理と出典
描き方の原理は YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（ホビージャパン, 2018）1章を参考に整理しました。そのほかの出典（Loomis 1956、Farkas 他 1985、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針：`docs/WRITING_POLICY.md` · 絵36枚（`assets/img/`、Genspark）：依頼文 `docs/image_requests/`（本文・表紙24枚）、`docs/image_requests_make/`（比較12枚）、実際の絵の説明 `build/img_notes.py` · 演習課題の予想結果の依頼文 `docs/image_requests_drill/`（15枚）· ペルソナ検査：`docs/persona_review.md`

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 03 · Yuz bo'limi — bir xil yo'riqchi, boshqa yuz

Bitta doira va bir necha gorizontal chiziq bilan old yuzni quring, erkak va ayol kontur, ko'z, qism balandligi, quloq va bo'yinlari qanday farq qilishini tajribada o'rganing, so'ng bu yo'riqchini AI yuz iboralari va yopilgan qismlarga o'tkazing. Yuz rasmidagi 8 xil nuqsonni tashxislash va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_03/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nashr bilan o'qilishi mumkin.

- Qanday tanlash: yuqori menyudagi 🌐 til tanlash katagi yoki o'ng pastdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganda brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tadi. Tarjima manzili bilan kirilsa, u darhol ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Tildagi fayl nomi `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilma
| Bo'lim | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, bo'limlar ro'yxati, umumiy oqim, bir qarashda mezonlar, qahramonlar, tamoyil va manbalar |
| 1-bo'lim | `01_front_female.html` | Old yuz — yo'riqchi chiziq, doira kesish, ko'z qutisi, qismlarni silliqlash (model Moa) |
| 2-bo'lim | `02_front_male.html` | Old erkak yuzi — doira + shaxmat donasi, uch oraliq, jins joylashuvi, bo'yin va yelka (model Doktor) |
| 3-bo'lim | `03_profile.html` | Yon yuz — asosiy shakllar, quloq joyi, burun–iyak egilishi, bo'yin og'ishi (Sia·Doktor) |
| 4-bo'lim | `04_variation.html` | O'zgarishlar va tekshiruv — qovoq, ko'zoynak, old tomon holati, yon yuz tekshiruvi (Haru·Doktor) |
| 5-bo'lim | `05_ai_face.html` | AI bilan yuzni mustahkamlash — yuz iborasi, burchakka qarab yo'riqchi, yopilgan qism, uslub |
| 6-bo'lim | `06_failure_lab.html` | Xato namunalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh siljishini oldini olish |
| 7-bo'lim | `practice/index.html` | Amaliyot maydoni — nisbat stoli, jins almashtirish taxtasi, yuz ibora ustaxonasi, tashxis stoli |

## Tamoyil va manba
Chizish tamoyillari YANAMi kitobi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(Hobby Japan, 2018) 1-bobi asosida tuzilgan. Boshqa manbalar (Loomis 1956, Farkas va boshq. 1985, RePaint 2022, latent diffusion 2022) har bir sahifa pastki qismida. Barcha nisbat raqamlari — tushuntirish uchun misol qiymatlar.

## Qurilish va tekshiruv
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish siyosati: `docs/WRITING_POLICY.md` · 36 rasm (`assets/img/`, Genspark): so'rovlar `docs/image_requests/` (matn va muqova 24 ta), `docs/image_requests_make/` (taqqoslash 12 ta), haqiqiy rasm tavsifi `build/img_notes.py` · mashq natija so'rovlari `docs/image_requests_drill/` (15 ta) · persona tekshiruvi: `docs/persona_review.md`

Qahramon ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Рисуем сначала структуру — Лаборатория 03 · Часть о лице — одна базовая линия, разные лица

С помощью одного круга и нескольких горизонтальных линий строим анфас, экспериментально изучаем, чем отличаются контуры, глаза, высоты частей, уши и шея у мужчин и женщин, а затем переносим эту базовую линию в фразы для AI-лица и перерисовку закрытых областей. Здесь же — диагностика 8 типов ошибок в рисунке лица и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_03/index.ru.html
- Автор · Ан Сан-сон (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в списке 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автопереход: при первом заходе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли адрес перевода, страница открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки о главном, список частей, общий ход, опорные значения, действующие лица, принципы и источники |
| Часть 1 | `01_front_female.html` | Анфас женского лица — базовая линия, срезание круга, коробка глаз, доработка частей (модель Моа) |
| Часть 2 | `02_front_male.html` | Анфас мужского лица — круг + шахматная фигура, три интервала, положение мужских и женских черт, шея и плечи (модель Доктор) |
| Часть 3 | `03_profile.html` | Профиль — базовые фигуры, положение уха, изгиб от носа до подбородка, наклон шеи (Сия · Доктор) |
| Часть 4 | `04_variation.html` | Вариации и проверка — веки, очки, поза анфас, проверка профиля (Хару · Доктор) |
| Часть 5 | `05_ai_face.html` | Фиксация лица с помощью AI — фразы для лица, базовые линии по ракурсам, перерисовка закрытых областей, стили |
| Часть 6 | `06_failure_lab.html` | Лаборатория ошибок — порядок диагностики, 8 типов ошибок, как не допустить сдвига возраста |
| Часть 7 | `practice/index.html` | Практический полигон — верстак пропорций, переключатель полов, мастерская фраз, диагностический стол |

## Принципы и источники
Принципы рисования систематизированы на основе первой главы YANAMi «男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン» (Hobby Japan, 2018). Прочие источники (Loomis 1956, Farkas и соавт. 1985, RePaint 2022, латентные диффузионные модели 2022) указаны в нижней части каждой страницы. Все числа пропорций — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Правила написания: `docs/WRITING_POLICY.md` · 36 картинок (`assets/img/`, Genspark): запросы `docs/image_requests/` (обложки и основной текст, 24), `docs/image_requests_make/` (сравнения, 12), описания реальных картинок `build/img_notes.py` · запросы для ожидаемых результатов упражнений `docs/image_requests_drill/` (15) · проверка персонажей: `docs/persona_review.md`

Имена, настройки и рисунки персонажей не могут использоваться без разрешения правообладателя Ан Сан-сона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 03 · Phần khuôn mặt — cùng đường chuẩn, khuôn mặt khác

Dựng khuôn mặt chính diện bằng một vòng tròn và vài đường ngang, rồi học bằng thí nghiệm viền, mắt, chiều cao bộ phận, tai và cổ khác nhau thế nào giữa nam và nữ, sau đó chuyển đường chuẩn đó sang câu mô tả khuôn mặt AI và vùng bị che. Gồm cả chẩn đoán tám loại lỗi vẽ khuôn mặt và phòng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_03/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch ngoại ngữ.

- Cách chọn: chọn từ hộp 🌐 Ngôn ngữ ở menu trên cùng hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ, trang sẽ chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì sẽ mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Ba dòng tóm tắt, danh sách các phần, luồng toàn bộ, giá trị chuẩn trong một cái nhìn, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_front_female.html` | Khuôn mặt chính diện — đường chuẩn, cắt vòng tròn, hộp mắt, tinh chỉnh bộ phận (mẫu Moa) |
| Phần 2 | `02_front_male.html` | Khuôn mặt chính diện nam — vòng tròn + quân cờ, ba khoảng cách, vị trí nam nữ, cổ và vai (mẫu Tiến sĩ) |
| Phần 3 | `03_profile.html` | Mặt nghiêng — hình cơ bản, vị trí tai, độ cong mũi~cằm, độ nghiêng cổ (Sia·Tiến sĩ) |
| Phần 4 | `04_variation.html` | Biến thể và kiểm tra — mí mắt, kính, tư thế chính diện, kiểm tra mặt nghiêng (Haru·Tiến sĩ) |
| Phần 5 | `05_ai_face.html` | Cố định khuôn mặt bằng AI — câu mô tả khuôn mặt, đường chuẩn theo góc, vùng bị che, phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm lỗi — thứ tự chẩn đoán, tám loại lỗi, chặn lệch tuổi |
| Phần 7 | `practice/index.html` | Phòng thực hành — bàn tỉ lệ, bàn đổi nam nữ, xưởng cụm khuôn mặt, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên chương 1 của YANAMi 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(ホビージャパン, 2018). Các nguồn khác (Loomis 1956, Farkas và cộng sự 1985, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) được ghi ở chân trang từng bài. Mọi con số tỉ lệ đều là giá trị ví dụ phục vụ giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Nguyên tắc viết: `docs/WRITING_POLICY.md` · 36 hình (`assets/img/`, Genspark): yêu cầu `docs/image_requests/` (24 hình chính và bìa), `docs/image_requests_make/` (12 hình so sánh), mô tả hình thực tế `build/img_notes.py` · yêu cầu kết quả dự kiến bài tập `docs/image_requests_drill/` (15 hình) · kiểm tra persona: `docs/persona_review.md`

Tên, thiết lập và tranh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng khi chưa có sự cho phép. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 先结构绘画研究室 03 · 脸部篇 — 同一基准线，不同的脸

用一个圆和几条横线搭出正面脸，通过实验掌握男女的轮廓·眼·部位高度·耳·颈有何不同，再把这套基准线带到AI脸部句子与遮挡区域中。包含脸部绘画8种失败的诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_03/index.zh.html
- 作者：安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列提供韩文原版及6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次打开韩文页面时，如果浏览器语言是支持的语言，会跳转到对应语言版本。直接打开译文地址则保持不变。
- 在网址末尾加上 `?lang=en` 等参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话总结、篇目列表、整体流程、一图看懂的基准值、登场人物、原理与出处 |
| 第1部 | `01_front_female.html` | 正面脸 — 基准线、圆的削法、眼框、部位细化（模特 茉雅） |
| 第2部 | `02_front_male.html` | 正面男性脸 — 圆 + 棋子、三段间距、男女位置、颈与肩（模特 博士） |
| 第3部 | `03_profile.html` | 侧脸 — 基本图形、耳位、鼻到下巴的曲线、颈的倾斜（西娅·博士） |
| 第4部 | `04_variation.html` | 变形与检查 — 眼睑、眼镜、正面姿态、侧脸检查（Haru·博士） |
| 第5部 | `05_ai_face.html` | 用AI固定脸 — 脸部句子、各角度基准线、遮挡区域、画风 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、防止年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 比例工作台、男女互换台、脸部句子工坊、诊断台 |

## 原理与出处
绘画原理整理自 YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（Hobby Japan, 2018）第1章。其他出处（Loomis 1956、Farkas 等 1985、RePaint 2022、潜在扩散模型 2022）见各页页脚。比例数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 36张图（`assets/img/`，Genspark）：请求书 `docs/image_requests/`（正文·封面24张），`docs/image_requests_make/`（对比12张），实际图片说明 `build/img_notes.py` · 练习题预期结果请求书 `docs/image_requests_drill/`（15张）· 人设检查：`docs/persona_review.md`

角色名称、设定与画作的版权归作者安相善所有，未经许可不得使用。角色画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="en"></a>

# Structure-First Drawing Lab 03 · Face Edition — same guidelines, different faces

Set up a front-facing face with one circle and a few horizontal lines, learn through experiments how male and female outlines, eyes, part heights, ears, and necks differ, then carry those guidelines over to AI face sentences and occluded regions. Includes diagnosis of eight face-drawing failures and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_03/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the Korean original and six translations.

- How to choose: Pick a language from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is a supported one, you are moved to that language's version. Opening a translated address opens it as is.
- Adding `?lang=en` (for example) to the end of the address opens that language directly.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, reference values at a glance, characters, principles and sources |
| Part 1 | `01_front_female.html` | Front-facing face — guidelines, carving the circle, eye box, refining parts (model Moa) |
| Part 2 | `02_front_male.html` | Front-facing male face — circle + game piece, three gaps, male and female positions, neck and shoulders (model the Doctor) |
| Part 3 | `03_profile.html` | Profile — basic shapes, ear position, nose-to-chin curve, neck tilt (Sia and the Doctor) |
| Part 4 | `04_variation.html` | Variations and checks — eyelids, glasses, front pose, profile checks (Haru and the Doctor) |
| Part 5 | `05_ai_face.html` | Fixing the face with AI — face sentences, per-angle guidelines, occluded regions, art styles |
| Part 6 | `06_failure_lab.html` | Failure Case Lab — diagnosis order, eight failures, preventing age drift |
| Part 7 | `practice/index.html` | Practice Workshop — Proportion Bench, Swap Board, Face Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are summarized with reference to Chapter 1 of YANAMi's 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』 (Hobby Japan, 2018). Other sources (Loomis 1956, Farkas et al. 1985, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion numbers are illustrative example values.

## Build and checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · 36 pictures (`assets/img/`, Genspark): request texts in `docs/image_requests/` (body and cover, 24 pictures), `docs/image_requests_make/` (comparisons, 12 pictures), descriptions of the actual pictures in `build/img_notes.py` · expected-result request texts for the practice drills in `docs/image_requests_drill/` (15 pictures) · persona review: `docs/persona_review.md`

The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先结构绘画研究室 03 · 脸部篇 — 同一基准线，不同的脸

用一个圆和几条横线搭出正面脸，通过实验掌握男女的轮廓·眼·部位高度·耳·颈有何不同，再把这套基准线带到AI脸部句子与遮挡区域中。包含脸部绘画8种失败的诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_03/index.zh.html
- 作者：安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列提供韩文原版及6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次打开韩文页面时，如果浏览器语言是支持的语言，会跳转到对应语言版本。直接打开译文地址则保持不变。
- 在网址末尾加上 `?lang=en` 等参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话总结、篇目列表、整体流程、一图看懂的基准值、登场人物、原理与出处 |
| 第1部 | `01_front_female.html` | 正面脸 — 基准线、圆的削法、眼框、部位细化（模特 茉雅） |
| 第2部 | `02_front_male.html` | 正面男性脸 — 圆 + 棋子、三段间距、男女位置、颈与肩（模特 博士） |
| 第3部 | `03_profile.html` | 侧脸 — 基本图形、耳位、鼻到下巴的曲线、颈的倾斜（西娅·博士） |
| 第4部 | `04_variation.html` | 变形与检查 — 眼睑、眼镜、正面姿态、侧脸检查（Haru·博士） |
| 第5部 | `05_ai_face.html` | 用AI固定脸 — 脸部句子、各角度基准线、遮挡区域、画风 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、防止年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 比例工作台、男女互换台、脸部句子工坊、诊断台 |

## 原理与出处
绘画原理整理自 YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（Hobby Japan, 2018）第1章。其他出处（Loomis 1956、Farkas 等 1985、RePaint 2022、潜在扩散模型 2022）见各页页脚。比例数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 36张图（`assets/img/`，Genspark）：请求书 `docs/image_requests/`（正文·封面24张），`docs/image_requests_make/`（对比12张），实际图片说明 `build/img_notes.py` · 练习题预期结果请求书 `docs/image_requests_drill/`（15张）· 人设检查：`docs/persona_review.md`

角色名称、设定与画作的版权归作者安相善所有，未经许可不得使用。角色画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室 03 · 顔編 — 同じ基準線、違う顔

円ひとつと横線いくつかで正面の顔を立て、男性と女性の輪郭・目・部位の高さ・耳・首がどう違うかを実験で学んでから、その基準線をAIの顔の文章と隠れた領域へ移してみます。顔の絵の失敗8種の診断と実践演習場まで。

- サイト：https://adminmrobo.github.io/drawing_lab_03/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のときその言語版へ移ります。翻訳版のアドレスから入ったときはそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行の要約、編の一覧、全体の流れ、一目で分かる基準値、登場人物、原理と出典 |
| 1部 | `01_front_female.html` | 正面の顔 — 基準線、円を削る、目の箱、部位を整える（モデル：モア） |
| 2部 | `02_front_male.html` | 正面の男性の顔 — 円＋駒、三つの間隔、男女の位置、首と肩（モデル：博士） |
| 3部 | `03_profile.html` | 横顔 — 基本の図形、耳の位置、鼻〜あごのカーブ、首の傾き（シア・博士） |
| 4部 | `04_variation.html` | 変形と点検 — まぶた、メガネ、正面の姿勢、横顔の点検（ハル・博士） |
| 5部 | `05_ai_face.html` | AIで顔を固定する — 顔の文章、角度別の基準線、隠れた領域、画風 |
| 6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏りを防ぐ |
| 7部 | `practice/index.html` | 実践演習場 — 比率の作業台、男女入れ替え板、顔の文章工房、診断デスク |

## 原理と出典
描き方の原理は YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（ホビージャパン, 2018）1章を参考に整理しました。そのほかの出典（Loomis 1956、Farkas 他 1985、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針：`docs/WRITING_POLICY.md` · 絵36枚（`assets/img/`、Genspark）：依頼文 `docs/image_requests/`（本文・表紙24枚）、`docs/image_requests_make/`（比較12枚）、実際の絵の説明 `build/img_notes.py` · 演習課題の予想結果の依頼文 `docs/image_requests_drill/`（15枚）· ペルソナ検査：`docs/persona_review.md`

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 03 · Yuz bo'limi — bir xil yo'riqchi, boshqa yuz

Bitta doira va bir necha gorizontal chiziq bilan old yuzni quring, erkak va ayol kontur, ko'z, qism balandligi, quloq va bo'yinlari qanday farq qilishini tajribada o'rganing, so'ng bu yo'riqchini AI yuz iboralari va yopilgan qismlarga o'tkazing. Yuz rasmidagi 8 xil nuqsonni tashxislash va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_03/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nashr bilan o'qilishi mumkin.

- Qanday tanlash: yuqori menyudagi 🌐 til tanlash katagi yoki o'ng pastdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganda brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tadi. Tarjima manzili bilan kirilsa, u darhol ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Tildagi fayl nomi `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilma
| Bo'lim | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, bo'limlar ro'yxati, umumiy oqim, bir qarashda mezonlar, qahramonlar, tamoyil va manbalar |
| 1-bo'lim | `01_front_female.html` | Old yuz — yo'riqchi chiziq, doira kesish, ko'z qutisi, qismlarni silliqlash (model Moa) |
| 2-bo'lim | `02_front_male.html` | Old erkak yuzi — doira + shaxmat donasi, uch oraliq, jins joylashuvi, bo'yin va yelka (model Doktor) |
| 3-bo'lim | `03_profile.html` | Yon yuz — asosiy shakllar, quloq joyi, burun–iyak egilishi, bo'yin og'ishi (Sia·Doktor) |
| 4-bo'lim | `04_variation.html` | O'zgarishlar va tekshiruv — qovoq, ko'zoynak, old tomon holati, yon yuz tekshiruvi (Haru·Doktor) |
| 5-bo'lim | `05_ai_face.html` | AI bilan yuzni mustahkamlash — yuz iborasi, burchakka qarab yo'riqchi, yopilgan qism, uslub |
| 6-bo'lim | `06_failure_lab.html` | Xato namunalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh siljishini oldini olish |
| 7-bo'lim | `practice/index.html` | Amaliyot maydoni — nisbat stoli, jins almashtirish taxtasi, yuz ibora ustaxonasi, tashxis stoli |

## Tamoyil va manba
Chizish tamoyillari YANAMi kitobi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(Hobby Japan, 2018) 1-bobi asosida tuzilgan. Boshqa manbalar (Loomis 1956, Farkas va boshq. 1985, RePaint 2022, latent diffusion 2022) har bir sahifa pastki qismida. Barcha nisbat raqamlari — tushuntirish uchun misol qiymatlar.

## Qurilish va tekshiruv
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish siyosati: `docs/WRITING_POLICY.md` · 36 rasm (`assets/img/`, Genspark): so'rovlar `docs/image_requests/` (matn va muqova 24 ta), `docs/image_requests_make/` (taqqoslash 12 ta), haqiqiy rasm tavsifi `build/img_notes.py` · mashq natija so'rovlari `docs/image_requests_drill/` (15 ta) · persona tekshiruvi: `docs/persona_review.md`

Qahramon ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Рисуем сначала структуру — Лаборатория 03 · Часть о лице — одна базовая линия, разные лица

С помощью одного круга и нескольких горизонтальных линий строим анфас, экспериментально изучаем, чем отличаются контуры, глаза, высоты частей, уши и шея у мужчин и женщин, а затем переносим эту базовую линию в фразы для AI-лица и перерисовку закрытых областей. Здесь же — диагностика 8 типов ошибок в рисунке лица и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_03/index.ru.html
- Автор · Ан Сан-сон (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в списке 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автопереход: при первом заходе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли адрес перевода, страница открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки о главном, список частей, общий ход, опорные значения, действующие лица, принципы и источники |
| Часть 1 | `01_front_female.html` | Анфас женского лица — базовая линия, срезание круга, коробка глаз, доработка частей (модель Моа) |
| Часть 2 | `02_front_male.html` | Анфас мужского лица — круг + шахматная фигура, три интервала, положение мужских и женских черт, шея и плечи (модель Доктор) |
| Часть 3 | `03_profile.html` | Профиль — базовые фигуры, положение уха, изгиб от носа до подбородка, наклон шеи (Сия · Доктор) |
| Часть 4 | `04_variation.html` | Вариации и проверка — веки, очки, поза анфас, проверка профиля (Хару · Доктор) |
| Часть 5 | `05_ai_face.html` | Фиксация лица с помощью AI — фразы для лица, базовые линии по ракурсам, перерисовка закрытых областей, стили |
| Часть 6 | `06_failure_lab.html` | Лаборатория ошибок — порядок диагностики, 8 типов ошибок, как не допустить сдвига возраста |
| Часть 7 | `practice/index.html` | Практический полигон — верстак пропорций, переключатель полов, мастерская фраз, диагностический стол |

## Принципы и источники
Принципы рисования систематизированы на основе первой главы YANAMi «男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン» (Hobby Japan, 2018). Прочие источники (Loomis 1956, Farkas и соавт. 1985, RePaint 2022, латентные диффузионные модели 2022) указаны в нижней части каждой страницы. Все числа пропорций — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Правила написания: `docs/WRITING_POLICY.md` · 36 картинок (`assets/img/`, Genspark): запросы `docs/image_requests/` (обложки и основной текст, 24), `docs/image_requests_make/` (сравнения, 12), описания реальных картинок `build/img_notes.py` · запросы для ожидаемых результатов упражнений `docs/image_requests_drill/` (15) · проверка персонажей: `docs/persona_review.md`

Имена, настройки и рисунки персонажей не могут использоваться без разрешения правообладателя Ан Сан-сона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 03 · Phần khuôn mặt — cùng đường chuẩn, khuôn mặt khác

Dựng khuôn mặt chính diện bằng một vòng tròn và vài đường ngang, rồi học bằng thí nghiệm viền, mắt, chiều cao bộ phận, tai và cổ khác nhau thế nào giữa nam và nữ, sau đó chuyển đường chuẩn đó sang câu mô tả khuôn mặt AI và vùng bị che. Gồm cả chẩn đoán tám loại lỗi vẽ khuôn mặt và phòng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_03/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch ngoại ngữ.

- Cách chọn: chọn từ hộp 🌐 Ngôn ngữ ở menu trên cùng hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ, trang sẽ chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì sẽ mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Ba dòng tóm tắt, danh sách các phần, luồng toàn bộ, giá trị chuẩn trong một cái nhìn, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_front_female.html` | Khuôn mặt chính diện — đường chuẩn, cắt vòng tròn, hộp mắt, tinh chỉnh bộ phận (mẫu Moa) |
| Phần 2 | `02_front_male.html` | Khuôn mặt chính diện nam — vòng tròn + quân cờ, ba khoảng cách, vị trí nam nữ, cổ và vai (mẫu Tiến sĩ) |
| Phần 3 | `03_profile.html` | Mặt nghiêng — hình cơ bản, vị trí tai, độ cong mũi~cằm, độ nghiêng cổ (Sia·Tiến sĩ) |
| Phần 4 | `04_variation.html` | Biến thể và kiểm tra — mí mắt, kính, tư thế chính diện, kiểm tra mặt nghiêng (Haru·Tiến sĩ) |
| Phần 5 | `05_ai_face.html` | Cố định khuôn mặt bằng AI — câu mô tả khuôn mặt, đường chuẩn theo góc, vùng bị che, phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm lỗi — thứ tự chẩn đoán, tám loại lỗi, chặn lệch tuổi |
| Phần 7 | `practice/index.html` | Phòng thực hành — bàn tỉ lệ, bàn đổi nam nữ, xưởng cụm khuôn mặt, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên chương 1 của YANAMi 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(ホビージャパン, 2018). Các nguồn khác (Loomis 1956, Farkas và cộng sự 1985, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) được ghi ở chân trang từng bài. Mọi con số tỉ lệ đều là giá trị ví dụ phục vụ giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Nguyên tắc viết: `docs/WRITING_POLICY.md` · 36 hình (`assets/img/`, Genspark): yêu cầu `docs/image_requests/` (24 hình chính và bìa), `docs/image_requests_make/` (12 hình so sánh), mô tả hình thực tế `build/img_notes.py` · yêu cầu kết quả dự kiến bài tập `docs/image_requests_drill/` (15 hình) · kiểm tra persona: `docs/persona_review.md`

Tên, thiết lập và tranh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng khi chưa có sự cho phép. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 構造から先に描く 研究室 03 · 顔編 — 同じ基準線、違う顔

円ひとつと横線いくつかで正面の顔を立て、男性と女性の輪郭・目・部位の高さ・耳・首がどう違うかを実験で学んでから、その基準線をAIの顔の文章と隠れた領域へ移してみます。顔の絵の失敗8種の診断と実践演習場まで。

- サイト：https://adminmrobo.github.io/drawing_lab_03/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のときその言語版へ移ります。翻訳版のアドレスから入ったときはそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行の要約、編の一覧、全体の流れ、一目で分かる基準値、登場人物、原理と出典 |
| 1部 | `01_front_female.html` | 正面の顔 — 基準線、円を削る、目の箱、部位を整える（モデル：モア） |
| 2部 | `02_front_male.html` | 正面の男性の顔 — 円＋駒、三つの間隔、男女の位置、首と肩（モデル：博士） |
| 3部 | `03_profile.html` | 横顔 — 基本の図形、耳の位置、鼻〜あごのカーブ、首の傾き（シア・博士） |
| 4部 | `04_variation.html` | 変形と点検 — まぶた、メガネ、正面の姿勢、横顔の点検（ハル・博士） |
| 5部 | `05_ai_face.html` | AIで顔を固定する — 顔の文章、角度別の基準線、隠れた領域、画風 |
| 6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏りを防ぐ |
| 7部 | `practice/index.html` | 実践演習場 — 比率の作業台、男女入れ替え板、顔の文章工房、診断デスク |

## 原理と出典
描き方の原理は YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（ホビージャパン, 2018）1章を参考に整理しました。そのほかの出典（Loomis 1956、Farkas 他 1985、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針：`docs/WRITING_POLICY.md` · 絵36枚（`assets/img/`、Genspark）：依頼文 `docs/image_requests/`（本文・表紙24枚）、`docs/image_requests_make/`（比較12枚）、実際の絵の説明 `build/img_notes.py` · 演習課題の予想結果の依頼文 `docs/image_requests_drill/`（15枚）· ペルソナ検査：`docs/persona_review.md`

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="en"></a>

# Structure-First Drawing Lab 03 · Face Edition — same guidelines, different faces

Set up a front-facing face with one circle and a few horizontal lines, learn through experiments how male and female outlines, eyes, part heights, ears, and necks differ, then carry those guidelines over to AI face sentences and occluded regions. Includes diagnosis of eight face-drawing failures and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_03/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the Korean original and six translations.

- How to choose: Pick a language from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is a supported one, you are moved to that language's version. Opening a translated address opens it as is.
- Adding `?lang=en` (for example) to the end of the address opens that language directly.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, reference values at a glance, characters, principles and sources |
| Part 1 | `01_front_female.html` | Front-facing face — guidelines, carving the circle, eye box, refining parts (model Moa) |
| Part 2 | `02_front_male.html` | Front-facing male face — circle + game piece, three gaps, male and female positions, neck and shoulders (model the Doctor) |
| Part 3 | `03_profile.html` | Profile — basic shapes, ear position, nose-to-chin curve, neck tilt (Sia and the Doctor) |
| Part 4 | `04_variation.html` | Variations and checks — eyelids, glasses, front pose, profile checks (Haru and the Doctor) |
| Part 5 | `05_ai_face.html` | Fixing the face with AI — face sentences, per-angle guidelines, occluded regions, art styles |
| Part 6 | `06_failure_lab.html` | Failure Case Lab — diagnosis order, eight failures, preventing age drift |
| Part 7 | `practice/index.html` | Practice Workshop — Proportion Bench, Swap Board, Face Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are summarized with reference to Chapter 1 of YANAMi's 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』 (Hobby Japan, 2018). Other sources (Loomis 1956, Farkas et al. 1985, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion numbers are illustrative example values.

## Build and checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · 36 pictures (`assets/img/`, Genspark): request texts in `docs/image_requests/` (body and cover, 24 pictures), `docs/image_requests_make/` (comparisons, 12 pictures), descriptions of the actual pictures in `build/img_notes.py` · expected-result request texts for the practice drills in `docs/image_requests_drill/` (15 pictures) · persona review: `docs/persona_review.md`

The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先结构绘画研究室 03 · 脸部篇 — 同一基准线，不同的脸

用一个圆和几条横线搭出正面脸，通过实验掌握男女的轮廓·眼·部位高度·耳·颈有何不同，再把这套基准线带到AI脸部句子与遮挡区域中。包含脸部绘画8种失败的诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_03/index.zh.html
- 作者：安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列提供韩文原版及6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次打开韩文页面时，如果浏览器语言是支持的语言，会跳转到对应语言版本。直接打开译文地址则保持不变。
- 在网址末尾加上 `?lang=en` 等参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话总结、篇目列表、整体流程、一图看懂的基准值、登场人物、原理与出处 |
| 第1部 | `01_front_female.html` | 正面脸 — 基准线、圆的削法、眼框、部位细化（模特 茉雅） |
| 第2部 | `02_front_male.html` | 正面男性脸 — 圆 + 棋子、三段间距、男女位置、颈与肩（模特 博士） |
| 第3部 | `03_profile.html` | 侧脸 — 基本图形、耳位、鼻到下巴的曲线、颈的倾斜（西娅·博士） |
| 第4部 | `04_variation.html` | 变形与检查 — 眼睑、眼镜、正面姿态、侧脸检查（Haru·博士） |
| 第5部 | `05_ai_face.html` | 用AI固定脸 — 脸部句子、各角度基准线、遮挡区域、画风 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、防止年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 比例工作台、男女互换台、脸部句子工坊、诊断台 |

## 原理与出处
绘画原理整理自 YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（Hobby Japan, 2018）第1章。其他出处（Loomis 1956、Farkas 等 1985、RePaint 2022、潜在扩散模型 2022）见各页页脚。比例数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 36张图（`assets/img/`，Genspark）：请求书 `docs/image_requests/`（正文·封面24张），`docs/image_requests_make/`（对比12张），实际图片说明 `build/img_notes.py` · 练习题预期结果请求书 `docs/image_requests_drill/`（15张）· 人设检查：`docs/persona_review.md`

角色名称、设定与画作的版权归作者安相善所有，未经许可不得使用。角色画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室 03 · 顔編 — 同じ基準線、違う顔

円ひとつと横線いくつかで正面の顔を立て、男性と女性の輪郭・目・部位の高さ・耳・首がどう違うかを実験で学んでから、その基準線をAIの顔の文章と隠れた領域へ移してみます。顔の絵の失敗8種の診断と実践演習場まで。

- サイト：https://adminmrobo.github.io/drawing_lab_03/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のときその言語版へ移ります。翻訳版のアドレスから入ったときはそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行の要約、編の一覧、全体の流れ、一目で分かる基準値、登場人物、原理と出典 |
| 1部 | `01_front_female.html` | 正面の顔 — 基準線、円を削る、目の箱、部位を整える（モデル：モア） |
| 2部 | `02_front_male.html` | 正面の男性の顔 — 円＋駒、三つの間隔、男女の位置、首と肩（モデル：博士） |
| 3部 | `03_profile.html` | 横顔 — 基本の図形、耳の位置、鼻〜あごのカーブ、首の傾き（シア・博士） |
| 4部 | `04_variation.html` | 変形と点検 — まぶた、メガネ、正面の姿勢、横顔の点検（ハル・博士） |
| 5部 | `05_ai_face.html` | AIで顔を固定する — 顔の文章、角度別の基準線、隠れた領域、画風 |
| 6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏りを防ぐ |
| 7部 | `practice/index.html` | 実践演習場 — 比率の作業台、男女入れ替え板、顔の文章工房、診断デスク |

## 原理と出典
描き方の原理は YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（ホビージャパン, 2018）1章を参考に整理しました。そのほかの出典（Loomis 1956、Farkas 他 1985、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針：`docs/WRITING_POLICY.md` · 絵36枚（`assets/img/`、Genspark）：依頼文 `docs/image_requests/`（本文・表紙24枚）、`docs/image_requests_make/`（比較12枚）、実際の絵の説明 `build/img_notes.py` · 演習課題の予想結果の依頼文 `docs/image_requests_drill/`（15枚）· ペルソナ検査：`docs/persona_review.md`

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 03 · Yuz bo'limi — bir xil yo'riqchi, boshqa yuz

Bitta doira va bir necha gorizontal chiziq bilan old yuzni quring, erkak va ayol kontur, ko'z, qism balandligi, quloq va bo'yinlari qanday farq qilishini tajribada o'rganing, so'ng bu yo'riqchini AI yuz iboralari va yopilgan qismlarga o'tkazing. Yuz rasmidagi 8 xil nuqsonni tashxislash va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_03/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nashr bilan o'qilishi mumkin.

- Qanday tanlash: yuqori menyudagi 🌐 til tanlash katagi yoki o'ng pastdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganda brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tadi. Tarjima manzili bilan kirilsa, u darhol ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Tildagi fayl nomi `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilma
| Bo'lim | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, bo'limlar ro'yxati, umumiy oqim, bir qarashda mezonlar, qahramonlar, tamoyil va manbalar |
| 1-bo'lim | `01_front_female.html` | Old yuz — yo'riqchi chiziq, doira kesish, ko'z qutisi, qismlarni silliqlash (model Moa) |
| 2-bo'lim | `02_front_male.html` | Old erkak yuzi — doira + shaxmat donasi, uch oraliq, jins joylashuvi, bo'yin va yelka (model Doktor) |
| 3-bo'lim | `03_profile.html` | Yon yuz — asosiy shakllar, quloq joyi, burun–iyak egilishi, bo'yin og'ishi (Sia·Doktor) |
| 4-bo'lim | `04_variation.html` | O'zgarishlar va tekshiruv — qovoq, ko'zoynak, old tomon holati, yon yuz tekshiruvi (Haru·Doktor) |
| 5-bo'lim | `05_ai_face.html` | AI bilan yuzni mustahkamlash — yuz iborasi, burchakka qarab yo'riqchi, yopilgan qism, uslub |
| 6-bo'lim | `06_failure_lab.html` | Xato namunalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh siljishini oldini olish |
| 7-bo'lim | `practice/index.html` | Amaliyot maydoni — nisbat stoli, jins almashtirish taxtasi, yuz ibora ustaxonasi, tashxis stoli |

## Tamoyil va manba
Chizish tamoyillari YANAMi kitobi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(Hobby Japan, 2018) 1-bobi asosida tuzilgan. Boshqa manbalar (Loomis 1956, Farkas va boshq. 1985, RePaint 2022, latent diffusion 2022) har bir sahifa pastki qismida. Barcha nisbat raqamlari — tushuntirish uchun misol qiymatlar.

## Qurilish va tekshiruv
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish siyosati: `docs/WRITING_POLICY.md` · 36 rasm (`assets/img/`, Genspark): so'rovlar `docs/image_requests/` (matn va muqova 24 ta), `docs/image_requests_make/` (taqqoslash 12 ta), haqiqiy rasm tavsifi `build/img_notes.py` · mashq natija so'rovlari `docs/image_requests_drill/` (15 ta) · persona tekshiruvi: `docs/persona_review.md`

Qahramon ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Рисуем сначала структуру — Лаборатория 03 · Часть о лице — одна базовая линия, разные лица

С помощью одного круга и нескольких горизонтальных линий строим анфас, экспериментально изучаем, чем отличаются контуры, глаза, высоты частей, уши и шея у мужчин и женщин, а затем переносим эту базовую линию в фразы для AI-лица и перерисовку закрытых областей. Здесь же — диагностика 8 типов ошибок в рисунке лица и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_03/index.ru.html
- Автор · Ан Сан-сон (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в списке 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автопереход: при первом заходе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли адрес перевода, страница открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки о главном, список частей, общий ход, опорные значения, действующие лица, принципы и источники |
| Часть 1 | `01_front_female.html` | Анфас женского лица — базовая линия, срезание круга, коробка глаз, доработка частей (модель Моа) |
| Часть 2 | `02_front_male.html` | Анфас мужского лица — круг + шахматная фигура, три интервала, положение мужских и женских черт, шея и плечи (модель Доктор) |
| Часть 3 | `03_profile.html` | Профиль — базовые фигуры, положение уха, изгиб от носа до подбородка, наклон шеи (Сия · Доктор) |
| Часть 4 | `04_variation.html` | Вариации и проверка — веки, очки, поза анфас, проверка профиля (Хару · Доктор) |
| Часть 5 | `05_ai_face.html` | Фиксация лица с помощью AI — фразы для лица, базовые линии по ракурсам, перерисовка закрытых областей, стили |
| Часть 6 | `06_failure_lab.html` | Лаборатория ошибок — порядок диагностики, 8 типов ошибок, как не допустить сдвига возраста |
| Часть 7 | `practice/index.html` | Практический полигон — верстак пропорций, переключатель полов, мастерская фраз, диагностический стол |

## Принципы и источники
Принципы рисования систематизированы на основе первой главы YANAMi «男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン» (Hobby Japan, 2018). Прочие источники (Loomis 1956, Farkas и соавт. 1985, RePaint 2022, латентные диффузионные модели 2022) указаны в нижней части каждой страницы. Все числа пропорций — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Правила написания: `docs/WRITING_POLICY.md` · 36 картинок (`assets/img/`, Genspark): запросы `docs/image_requests/` (обложки и основной текст, 24), `docs/image_requests_make/` (сравнения, 12), описания реальных картинок `build/img_notes.py` · запросы для ожидаемых результатов упражнений `docs/image_requests_drill/` (15) · проверка персонажей: `docs/persona_review.md`

Имена, настройки и рисунки персонажей не могут использоваться без разрешения правообладателя Ан Сан-сона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 03 · Phần khuôn mặt — cùng đường chuẩn, khuôn mặt khác

Dựng khuôn mặt chính diện bằng một vòng tròn và vài đường ngang, rồi học bằng thí nghiệm viền, mắt, chiều cao bộ phận, tai và cổ khác nhau thế nào giữa nam và nữ, sau đó chuyển đường chuẩn đó sang câu mô tả khuôn mặt AI và vùng bị che. Gồm cả chẩn đoán tám loại lỗi vẽ khuôn mặt và phòng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_03/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch ngoại ngữ.

- Cách chọn: chọn từ hộp 🌐 Ngôn ngữ ở menu trên cùng hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ, trang sẽ chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì sẽ mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Ba dòng tóm tắt, danh sách các phần, luồng toàn bộ, giá trị chuẩn trong một cái nhìn, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_front_female.html` | Khuôn mặt chính diện — đường chuẩn, cắt vòng tròn, hộp mắt, tinh chỉnh bộ phận (mẫu Moa) |
| Phần 2 | `02_front_male.html` | Khuôn mặt chính diện nam — vòng tròn + quân cờ, ba khoảng cách, vị trí nam nữ, cổ và vai (mẫu Tiến sĩ) |
| Phần 3 | `03_profile.html` | Mặt nghiêng — hình cơ bản, vị trí tai, độ cong mũi~cằm, độ nghiêng cổ (Sia·Tiến sĩ) |
| Phần 4 | `04_variation.html` | Biến thể và kiểm tra — mí mắt, kính, tư thế chính diện, kiểm tra mặt nghiêng (Haru·Tiến sĩ) |
| Phần 5 | `05_ai_face.html` | Cố định khuôn mặt bằng AI — câu mô tả khuôn mặt, đường chuẩn theo góc, vùng bị che, phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm lỗi — thứ tự chẩn đoán, tám loại lỗi, chặn lệch tuổi |
| Phần 7 | `practice/index.html` | Phòng thực hành — bàn tỉ lệ, bàn đổi nam nữ, xưởng cụm khuôn mặt, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên chương 1 của YANAMi 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(ホビージャパン, 2018). Các nguồn khác (Loomis 1956, Farkas và cộng sự 1985, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) được ghi ở chân trang từng bài. Mọi con số tỉ lệ đều là giá trị ví dụ phục vụ giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Nguyên tắc viết: `docs/WRITING_POLICY.md` · 36 hình (`assets/img/`, Genspark): yêu cầu `docs/image_requests/` (24 hình chính và bìa), `docs/image_requests_make/` (12 hình so sánh), mô tả hình thực tế `build/img_notes.py` · yêu cầu kết quả dự kiến bài tập `docs/image_requests_drill/` (15 hình) · kiểm tra persona: `docs/persona_review.md`

Tên, thiết lập và tranh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng khi chưa có sự cho phép. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Tuzilma avval chizish laboratoriyasi 03 · Yuz bo'limi — bir xil yo'riqchi, boshqa yuz

Bitta doira va bir necha gorizontal chiziq bilan old yuzni quring, erkak va ayol kontur, ko'z, qism balandligi, quloq va bo'yinlari qanday farq qilishini tajribada o'rganing, so'ng bu yo'riqchini AI yuz iboralari va yopilgan qismlarga o'tkazing. Yuz rasmidagi 8 xil nuqsonni tashxislash va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_03/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nashr bilan o'qilishi mumkin.

- Qanday tanlash: yuqori menyudagi 🌐 til tanlash katagi yoki o'ng pastdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganda brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tadi. Tarjima manzili bilan kirilsa, u darhol ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Tildagi fayl nomi `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilma
| Bo'lim | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, bo'limlar ro'yxati, umumiy oqim, bir qarashda mezonlar, qahramonlar, tamoyil va manbalar |
| 1-bo'lim | `01_front_female.html` | Old yuz — yo'riqchi chiziq, doira kesish, ko'z qutisi, qismlarni silliqlash (model Moa) |
| 2-bo'lim | `02_front_male.html` | Old erkak yuzi — doira + shaxmat donasi, uch oraliq, jins joylashuvi, bo'yin va yelka (model Doktor) |
| 3-bo'lim | `03_profile.html` | Yon yuz — asosiy shakllar, quloq joyi, burun–iyak egilishi, bo'yin og'ishi (Sia·Doktor) |
| 4-bo'lim | `04_variation.html` | O'zgarishlar va tekshiruv — qovoq, ko'zoynak, old tomon holati, yon yuz tekshiruvi (Haru·Doktor) |
| 5-bo'lim | `05_ai_face.html` | AI bilan yuzni mustahkamlash — yuz iborasi, burchakka qarab yo'riqchi, yopilgan qism, uslub |
| 6-bo'lim | `06_failure_lab.html` | Xato namunalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh siljishini oldini olish |
| 7-bo'lim | `practice/index.html` | Amaliyot maydoni — nisbat stoli, jins almashtirish taxtasi, yuz ibora ustaxonasi, tashxis stoli |

## Tamoyil va manba
Chizish tamoyillari YANAMi kitobi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(Hobby Japan, 2018) 1-bobi asosida tuzilgan. Boshqa manbalar (Loomis 1956, Farkas va boshq. 1985, RePaint 2022, latent diffusion 2022) har bir sahifa pastki qismida. Barcha nisbat raqamlari — tushuntirish uchun misol qiymatlar.

## Qurilish va tekshiruv
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish siyosati: `docs/WRITING_POLICY.md` · 36 rasm (`assets/img/`, Genspark): so'rovlar `docs/image_requests/` (matn va muqova 24 ta), `docs/image_requests_make/` (taqqoslash 12 ta), haqiqiy rasm tavsifi `build/img_notes.py` · mashq natija so'rovlari `docs/image_requests_drill/` (15 ta) · persona tekshiruvi: `docs/persona_review.md`

Qahramon ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 03 · Face Edition — same guidelines, different faces

Set up a front-facing face with one circle and a few horizontal lines, learn through experiments how male and female outlines, eyes, part heights, ears, and necks differ, then carry those guidelines over to AI face sentences and occluded regions. Includes diagnosis of eight face-drawing failures and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_03/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the Korean original and six translations.

- How to choose: Pick a language from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is a supported one, you are moved to that language's version. Opening a translated address opens it as is.
- Adding `?lang=en` (for example) to the end of the address opens that language directly.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, reference values at a glance, characters, principles and sources |
| Part 1 | `01_front_female.html` | Front-facing face — guidelines, carving the circle, eye box, refining parts (model Moa) |
| Part 2 | `02_front_male.html` | Front-facing male face — circle + game piece, three gaps, male and female positions, neck and shoulders (model the Doctor) |
| Part 3 | `03_profile.html` | Profile — basic shapes, ear position, nose-to-chin curve, neck tilt (Sia and the Doctor) |
| Part 4 | `04_variation.html` | Variations and checks — eyelids, glasses, front pose, profile checks (Haru and the Doctor) |
| Part 5 | `05_ai_face.html` | Fixing the face with AI — face sentences, per-angle guidelines, occluded regions, art styles |
| Part 6 | `06_failure_lab.html` | Failure Case Lab — diagnosis order, eight failures, preventing age drift |
| Part 7 | `practice/index.html` | Practice Workshop — Proportion Bench, Swap Board, Face Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are summarized with reference to Chapter 1 of YANAMi's 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』 (Hobby Japan, 2018). Other sources (Loomis 1956, Farkas et al. 1985, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion numbers are illustrative example values.

## Build and checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · 36 pictures (`assets/img/`, Genspark): request texts in `docs/image_requests/` (body and cover, 24 pictures), `docs/image_requests_make/` (comparisons, 12 pictures), descriptions of the actual pictures in `build/img_notes.py` · expected-result request texts for the practice drills in `docs/image_requests_drill/` (15 pictures) · persona review: `docs/persona_review.md`

The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先结构绘画研究室 03 · 脸部篇 — 同一基准线，不同的脸

用一个圆和几条横线搭出正面脸，通过实验掌握男女的轮廓·眼·部位高度·耳·颈有何不同，再把这套基准线带到AI脸部句子与遮挡区域中。包含脸部绘画8种失败的诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_03/index.zh.html
- 作者：安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列提供韩文原版及6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次打开韩文页面时，如果浏览器语言是支持的语言，会跳转到对应语言版本。直接打开译文地址则保持不变。
- 在网址末尾加上 `?lang=en` 等参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话总结、篇目列表、整体流程、一图看懂的基准值、登场人物、原理与出处 |
| 第1部 | `01_front_female.html` | 正面脸 — 基准线、圆的削法、眼框、部位细化（模特 茉雅） |
| 第2部 | `02_front_male.html` | 正面男性脸 — 圆 + 棋子、三段间距、男女位置、颈与肩（模特 博士） |
| 第3部 | `03_profile.html` | 侧脸 — 基本图形、耳位、鼻到下巴的曲线、颈的倾斜（西娅·博士） |
| 第4部 | `04_variation.html` | 变形与检查 — 眼睑、眼镜、正面姿态、侧脸检查（Haru·博士） |
| 第5部 | `05_ai_face.html` | 用AI固定脸 — 脸部句子、各角度基准线、遮挡区域、画风 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、防止年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 比例工作台、男女互换台、脸部句子工坊、诊断台 |

## 原理与出处
绘画原理整理自 YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（Hobby Japan, 2018）第1章。其他出处（Loomis 1956、Farkas 等 1985、RePaint 2022、潜在扩散模型 2022）见各页页脚。比例数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 36张图（`assets/img/`，Genspark）：请求书 `docs/image_requests/`（正文·封面24张），`docs/image_requests_make/`（对比12张），实际图片说明 `build/img_notes.py` · 练习题预期结果请求书 `docs/image_requests_drill/`（15张）· 人设检查：`docs/persona_review.md`

角色名称、设定与画作的版权归作者安相善所有，未经许可不得使用。角色画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室 03 · 顔編 — 同じ基準線、違う顔

円ひとつと横線いくつかで正面の顔を立て、男性と女性の輪郭・目・部位の高さ・耳・首がどう違うかを実験で学んでから、その基準線をAIの顔の文章と隠れた領域へ移してみます。顔の絵の失敗8種の診断と実践演習場まで。

- サイト：https://adminmrobo.github.io/drawing_lab_03/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のときその言語版へ移ります。翻訳版のアドレスから入ったときはそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行の要約、編の一覧、全体の流れ、一目で分かる基準値、登場人物、原理と出典 |
| 1部 | `01_front_female.html` | 正面の顔 — 基準線、円を削る、目の箱、部位を整える（モデル：モア） |
| 2部 | `02_front_male.html` | 正面の男性の顔 — 円＋駒、三つの間隔、男女の位置、首と肩（モデル：博士） |
| 3部 | `03_profile.html` | 横顔 — 基本の図形、耳の位置、鼻〜あごのカーブ、首の傾き（シア・博士） |
| 4部 | `04_variation.html` | 変形と点検 — まぶた、メガネ、正面の姿勢、横顔の点検（ハル・博士） |
| 5部 | `05_ai_face.html` | AIで顔を固定する — 顔の文章、角度別の基準線、隠れた領域、画風 |
| 6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏りを防ぐ |
| 7部 | `practice/index.html` | 実践演習場 — 比率の作業台、男女入れ替え板、顔の文章工房、診断デスク |

## 原理と出典
描き方の原理は YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（ホビージャパン, 2018）1章を参考に整理しました。そのほかの出典（Loomis 1956、Farkas 他 1985、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針：`docs/WRITING_POLICY.md` · 絵36枚（`assets/img/`、Genspark）：依頼文 `docs/image_requests/`（本文・表紙24枚）、`docs/image_requests_make/`（比較12枚）、実際の絵の説明 `build/img_notes.py` · 演習課題の予想結果の依頼文 `docs/image_requests_drill/`（15枚）· ペルソナ検査：`docs/persona_review.md`

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 03 · Yuz bo'limi — bir xil yo'riqchi, boshqa yuz

Bitta doira va bir necha gorizontal chiziq bilan old yuzni quring, erkak va ayol kontur, ko'z, qism balandligi, quloq va bo'yinlari qanday farq qilishini tajribada o'rganing, so'ng bu yo'riqchini AI yuz iboralari va yopilgan qismlarga o'tkazing. Yuz rasmidagi 8 xil nuqsonni tashxislash va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_03/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nashr bilan o'qilishi mumkin.

- Qanday tanlash: yuqori menyudagi 🌐 til tanlash katagi yoki o'ng pastdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganda brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tadi. Tarjima manzili bilan kirilsa, u darhol ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Tildagi fayl nomi `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilma
| Bo'lim | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, bo'limlar ro'yxati, umumiy oqim, bir qarashda mezonlar, qahramonlar, tamoyil va manbalar |
| 1-bo'lim | `01_front_female.html` | Old yuz — yo'riqchi chiziq, doira kesish, ko'z qutisi, qismlarni silliqlash (model Moa) |
| 2-bo'lim | `02_front_male.html` | Old erkak yuzi — doira + shaxmat donasi, uch oraliq, jins joylashuvi, bo'yin va yelka (model Doktor) |
| 3-bo'lim | `03_profile.html` | Yon yuz — asosiy shakllar, quloq joyi, burun–iyak egilishi, bo'yin og'ishi (Sia·Doktor) |
| 4-bo'lim | `04_variation.html` | O'zgarishlar va tekshiruv — qovoq, ko'zoynak, old tomon holati, yon yuz tekshiruvi (Haru·Doktor) |
| 5-bo'lim | `05_ai_face.html` | AI bilan yuzni mustahkamlash — yuz iborasi, burchakka qarab yo'riqchi, yopilgan qism, uslub |
| 6-bo'lim | `06_failure_lab.html` | Xato namunalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh siljishini oldini olish |
| 7-bo'lim | `practice/index.html` | Amaliyot maydoni — nisbat stoli, jins almashtirish taxtasi, yuz ibora ustaxonasi, tashxis stoli |

## Tamoyil va manba
Chizish tamoyillari YANAMi kitobi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(Hobby Japan, 2018) 1-bobi asosida tuzilgan. Boshqa manbalar (Loomis 1956, Farkas va boshq. 1985, RePaint 2022, latent diffusion 2022) har bir sahifa pastki qismida. Barcha nisbat raqamlari — tushuntirish uchun misol qiymatlar.

## Qurilish va tekshiruv
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish siyosati: `docs/WRITING_POLICY.md` · 36 rasm (`assets/img/`, Genspark): so'rovlar `docs/image_requests/` (matn va muqova 24 ta), `docs/image_requests_make/` (taqqoslash 12 ta), haqiqiy rasm tavsifi `build/img_notes.py` · mashq natija so'rovlari `docs/image_requests_drill/` (15 ta) · persona tekshiruvi: `docs/persona_review.md`

Qahramon ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Рисуем сначала структуру — Лаборатория 03 · Часть о лице — одна базовая линия, разные лица

С помощью одного круга и нескольких горизонтальных линий строим анфас, экспериментально изучаем, чем отличаются контуры, глаза, высоты частей, уши и шея у мужчин и женщин, а затем переносим эту базовую линию в фразы для AI-лица и перерисовку закрытых областей. Здесь же — диагностика 8 типов ошибок в рисунке лица и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_03/index.ru.html
- Автор · Ан Сан-сон (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в списке 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автопереход: при первом заходе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли адрес перевода, страница открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки о главном, список частей, общий ход, опорные значения, действующие лица, принципы и источники |
| Часть 1 | `01_front_female.html` | Анфас женского лица — базовая линия, срезание круга, коробка глаз, доработка частей (модель Моа) |
| Часть 2 | `02_front_male.html` | Анфас мужского лица — круг + шахматная фигура, три интервала, положение мужских и женских черт, шея и плечи (модель Доктор) |
| Часть 3 | `03_profile.html` | Профиль — базовые фигуры, положение уха, изгиб от носа до подбородка, наклон шеи (Сия · Доктор) |
| Часть 4 | `04_variation.html` | Вариации и проверка — веки, очки, поза анфас, проверка профиля (Хару · Доктор) |
| Часть 5 | `05_ai_face.html` | Фиксация лица с помощью AI — фразы для лица, базовые линии по ракурсам, перерисовка закрытых областей, стили |
| Часть 6 | `06_failure_lab.html` | Лаборатория ошибок — порядок диагностики, 8 типов ошибок, как не допустить сдвига возраста |
| Часть 7 | `practice/index.html` | Практический полигон — верстак пропорций, переключатель полов, мастерская фраз, диагностический стол |

## Принципы и источники
Принципы рисования систематизированы на основе первой главы YANAMi «男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン» (Hobby Japan, 2018). Прочие источники (Loomis 1956, Farkas и соавт. 1985, RePaint 2022, латентные диффузионные модели 2022) указаны в нижней части каждой страницы. Все числа пропорций — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Правила написания: `docs/WRITING_POLICY.md` · 36 картинок (`assets/img/`, Genspark): запросы `docs/image_requests/` (обложки и основной текст, 24), `docs/image_requests_make/` (сравнения, 12), описания реальных картинок `build/img_notes.py` · запросы для ожидаемых результатов упражнений `docs/image_requests_drill/` (15) · проверка персонажей: `docs/persona_review.md`

Имена, настройки и рисунки персонажей не могут использоваться без разрешения правообладателя Ан Сан-сона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 03 · Phần khuôn mặt — cùng đường chuẩn, khuôn mặt khác

Dựng khuôn mặt chính diện bằng một vòng tròn và vài đường ngang, rồi học bằng thí nghiệm viền, mắt, chiều cao bộ phận, tai và cổ khác nhau thế nào giữa nam và nữ, sau đó chuyển đường chuẩn đó sang câu mô tả khuôn mặt AI và vùng bị che. Gồm cả chẩn đoán tám loại lỗi vẽ khuôn mặt và phòng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_03/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch ngoại ngữ.

- Cách chọn: chọn từ hộp 🌐 Ngôn ngữ ở menu trên cùng hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ, trang sẽ chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì sẽ mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Ba dòng tóm tắt, danh sách các phần, luồng toàn bộ, giá trị chuẩn trong một cái nhìn, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_front_female.html` | Khuôn mặt chính diện — đường chuẩn, cắt vòng tròn, hộp mắt, tinh chỉnh bộ phận (mẫu Moa) |
| Phần 2 | `02_front_male.html` | Khuôn mặt chính diện nam — vòng tròn + quân cờ, ba khoảng cách, vị trí nam nữ, cổ và vai (mẫu Tiến sĩ) |
| Phần 3 | `03_profile.html` | Mặt nghiêng — hình cơ bản, vị trí tai, độ cong mũi~cằm, độ nghiêng cổ (Sia·Tiến sĩ) |
| Phần 4 | `04_variation.html` | Biến thể và kiểm tra — mí mắt, kính, tư thế chính diện, kiểm tra mặt nghiêng (Haru·Tiến sĩ) |
| Phần 5 | `05_ai_face.html` | Cố định khuôn mặt bằng AI — câu mô tả khuôn mặt, đường chuẩn theo góc, vùng bị che, phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm lỗi — thứ tự chẩn đoán, tám loại lỗi, chặn lệch tuổi |
| Phần 7 | `practice/index.html` | Phòng thực hành — bàn tỉ lệ, bàn đổi nam nữ, xưởng cụm khuôn mặt, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên chương 1 của YANAMi 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(ホビージャパン, 2018). Các nguồn khác (Loomis 1956, Farkas và cộng sự 1985, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) được ghi ở chân trang từng bài. Mọi con số tỉ lệ đều là giá trị ví dụ phục vụ giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Nguyên tắc viết: `docs/WRITING_POLICY.md` · 36 hình (`assets/img/`, Genspark): yêu cầu `docs/image_requests/` (24 hình chính và bìa), `docs/image_requests_make/` (12 hình so sánh), mô tả hình thực tế `build/img_notes.py` · yêu cầu kết quả dự kiến bài tập `docs/image_requests_drill/` (15 hình) · kiểm tra persona: `docs/persona_review.md`

Tên, thiết lập và tranh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng khi chưa có sự cho phép. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Рисуем сначала структуру — Лаборатория 03 · Часть о лице — одна базовая линия, разные лица

С помощью одного круга и нескольких горизонтальных линий строим анфас, экспериментально изучаем, чем отличаются контуры, глаза, высоты частей, уши и шея у мужчин и женщин, а затем переносим эту базовую линию в фразы для AI-лица и перерисовку закрытых областей. Здесь же — диагностика 8 типов ошибок в рисунке лица и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_03/index.ru.html
- Автор · Ан Сан-сон (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в списке 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автопереход: при первом заходе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли адрес перевода, страница открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки о главном, список частей, общий ход, опорные значения, действующие лица, принципы и источники |
| Часть 1 | `01_front_female.html` | Анфас женского лица — базовая линия, срезание круга, коробка глаз, доработка частей (модель Моа) |
| Часть 2 | `02_front_male.html` | Анфас мужского лица — круг + шахматная фигура, три интервала, положение мужских и женских черт, шея и плечи (модель Доктор) |
| Часть 3 | `03_profile.html` | Профиль — базовые фигуры, положение уха, изгиб от носа до подбородка, наклон шеи (Сия · Доктор) |
| Часть 4 | `04_variation.html` | Вариации и проверка — веки, очки, поза анфас, проверка профиля (Хару · Доктор) |
| Часть 5 | `05_ai_face.html` | Фиксация лица с помощью AI — фразы для лица, базовые линии по ракурсам, перерисовка закрытых областей, стили |
| Часть 6 | `06_failure_lab.html` | Лаборатория ошибок — порядок диагностики, 8 типов ошибок, как не допустить сдвига возраста |
| Часть 7 | `practice/index.html` | Практический полигон — верстак пропорций, переключатель полов, мастерская фраз, диагностический стол |

## Принципы и источники
Принципы рисования систематизированы на основе первой главы YANAMi «男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン» (Hobby Japan, 2018). Прочие источники (Loomis 1956, Farkas и соавт. 1985, RePaint 2022, латентные диффузионные модели 2022) указаны в нижней части каждой страницы. Все числа пропорций — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Правила написания: `docs/WRITING_POLICY.md` · 36 картинок (`assets/img/`, Genspark): запросы `docs/image_requests/` (обложки и основной текст, 24), `docs/image_requests_make/` (сравнения, 12), описания реальных картинок `build/img_notes.py` · запросы для ожидаемых результатов упражнений `docs/image_requests_drill/` (15) · проверка персонажей: `docs/persona_review.md`

Имена, настройки и рисунки персонажей не могут использоваться без разрешения правообладателя Ан Сан-сона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 03 · Face Edition — same guidelines, different faces

Set up a front-facing face with one circle and a few horizontal lines, learn through experiments how male and female outlines, eyes, part heights, ears, and necks differ, then carry those guidelines over to AI face sentences and occluded regions. Includes diagnosis of eight face-drawing failures and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_03/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the Korean original and six translations.

- How to choose: Pick a language from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is a supported one, you are moved to that language's version. Opening a translated address opens it as is.
- Adding `?lang=en` (for example) to the end of the address opens that language directly.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, reference values at a glance, characters, principles and sources |
| Part 1 | `01_front_female.html` | Front-facing face — guidelines, carving the circle, eye box, refining parts (model Moa) |
| Part 2 | `02_front_male.html` | Front-facing male face — circle + game piece, three gaps, male and female positions, neck and shoulders (model the Doctor) |
| Part 3 | `03_profile.html` | Profile — basic shapes, ear position, nose-to-chin curve, neck tilt (Sia and the Doctor) |
| Part 4 | `04_variation.html` | Variations and checks — eyelids, glasses, front pose, profile checks (Haru and the Doctor) |
| Part 5 | `05_ai_face.html` | Fixing the face with AI — face sentences, per-angle guidelines, occluded regions, art styles |
| Part 6 | `06_failure_lab.html` | Failure Case Lab — diagnosis order, eight failures, preventing age drift |
| Part 7 | `practice/index.html` | Practice Workshop — Proportion Bench, Swap Board, Face Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are summarized with reference to Chapter 1 of YANAMi's 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』 (Hobby Japan, 2018). Other sources (Loomis 1956, Farkas et al. 1985, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion numbers are illustrative example values.

## Build and checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · 36 pictures (`assets/img/`, Genspark): request texts in `docs/image_requests/` (body and cover, 24 pictures), `docs/image_requests_make/` (comparisons, 12 pictures), descriptions of the actual pictures in `build/img_notes.py` · expected-result request texts for the practice drills in `docs/image_requests_drill/` (15 pictures) · persona review: `docs/persona_review.md`

The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先结构绘画研究室 03 · 脸部篇 — 同一基准线，不同的脸

用一个圆和几条横线搭出正面脸，通过实验掌握男女的轮廓·眼·部位高度·耳·颈有何不同，再把这套基准线带到AI脸部句子与遮挡区域中。包含脸部绘画8种失败的诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_03/index.zh.html
- 作者：安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列提供韩文原版及6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次打开韩文页面时，如果浏览器语言是支持的语言，会跳转到对应语言版本。直接打开译文地址则保持不变。
- 在网址末尾加上 `?lang=en` 等参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话总结、篇目列表、整体流程、一图看懂的基准值、登场人物、原理与出处 |
| 第1部 | `01_front_female.html` | 正面脸 — 基准线、圆的削法、眼框、部位细化（模特 茉雅） |
| 第2部 | `02_front_male.html` | 正面男性脸 — 圆 + 棋子、三段间距、男女位置、颈与肩（模特 博士） |
| 第3部 | `03_profile.html` | 侧脸 — 基本图形、耳位、鼻到下巴的曲线、颈的倾斜（西娅·博士） |
| 第4部 | `04_variation.html` | 变形与检查 — 眼睑、眼镜、正面姿态、侧脸检查（Haru·博士） |
| 第5部 | `05_ai_face.html` | 用AI固定脸 — 脸部句子、各角度基准线、遮挡区域、画风 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、防止年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 比例工作台、男女互换台、脸部句子工坊、诊断台 |

## 原理与出处
绘画原理整理自 YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（Hobby Japan, 2018）第1章。其他出处（Loomis 1956、Farkas 等 1985、RePaint 2022、潜在扩散模型 2022）见各页页脚。比例数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 36张图（`assets/img/`，Genspark）：请求书 `docs/image_requests/`（正文·封面24张），`docs/image_requests_make/`（对比12张），实际图片说明 `build/img_notes.py` · 练习题预期结果请求书 `docs/image_requests_drill/`（15张）· 人设检查：`docs/persona_review.md`

角色名称、设定与画作的版权归作者安相善所有，未经许可不得使用。角色画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室 03 · 顔編 — 同じ基準線、違う顔

円ひとつと横線いくつかで正面の顔を立て、男性と女性の輪郭・目・部位の高さ・耳・首がどう違うかを実験で学んでから、その基準線をAIの顔の文章と隠れた領域へ移してみます。顔の絵の失敗8種の診断と実践演習場まで。

- サイト：https://adminmrobo.github.io/drawing_lab_03/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のときその言語版へ移ります。翻訳版のアドレスから入ったときはそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行の要約、編の一覧、全体の流れ、一目で分かる基準値、登場人物、原理と出典 |
| 1部 | `01_front_female.html` | 正面の顔 — 基準線、円を削る、目の箱、部位を整える（モデル：モア） |
| 2部 | `02_front_male.html` | 正面の男性の顔 — 円＋駒、三つの間隔、男女の位置、首と肩（モデル：博士） |
| 3部 | `03_profile.html` | 横顔 — 基本の図形、耳の位置、鼻〜あごのカーブ、首の傾き（シア・博士） |
| 4部 | `04_variation.html` | 変形と点検 — まぶた、メガネ、正面の姿勢、横顔の点検（ハル・博士） |
| 5部 | `05_ai_face.html` | AIで顔を固定する — 顔の文章、角度別の基準線、隠れた領域、画風 |
| 6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏りを防ぐ |
| 7部 | `practice/index.html` | 実践演習場 — 比率の作業台、男女入れ替え板、顔の文章工房、診断デスク |

## 原理と出典
描き方の原理は YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（ホビージャパン, 2018）1章を参考に整理しました。そのほかの出典（Loomis 1956、Farkas 他 1985、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針：`docs/WRITING_POLICY.md` · 絵36枚（`assets/img/`、Genspark）：依頼文 `docs/image_requests/`（本文・表紙24枚）、`docs/image_requests_make/`（比較12枚）、実際の絵の説明 `build/img_notes.py` · 演習課題の予想結果の依頼文 `docs/image_requests_drill/`（15枚）· ペルソナ検査：`docs/persona_review.md`

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 03 · Yuz bo'limi — bir xil yo'riqchi, boshqa yuz

Bitta doira va bir necha gorizontal chiziq bilan old yuzni quring, erkak va ayol kontur, ko'z, qism balandligi, quloq va bo'yinlari qanday farq qilishini tajribada o'rganing, so'ng bu yo'riqchini AI yuz iboralari va yopilgan qismlarga o'tkazing. Yuz rasmidagi 8 xil nuqsonni tashxislash va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_03/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nashr bilan o'qilishi mumkin.

- Qanday tanlash: yuqori menyudagi 🌐 til tanlash katagi yoki o'ng pastdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganda brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tadi. Tarjima manzili bilan kirilsa, u darhol ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Tildagi fayl nomi `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilma
| Bo'lim | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, bo'limlar ro'yxati, umumiy oqim, bir qarashda mezonlar, qahramonlar, tamoyil va manbalar |
| 1-bo'lim | `01_front_female.html` | Old yuz — yo'riqchi chiziq, doira kesish, ko'z qutisi, qismlarni silliqlash (model Moa) |
| 2-bo'lim | `02_front_male.html` | Old erkak yuzi — doira + shaxmat donasi, uch oraliq, jins joylashuvi, bo'yin va yelka (model Doktor) |
| 3-bo'lim | `03_profile.html` | Yon yuz — asosiy shakllar, quloq joyi, burun–iyak egilishi, bo'yin og'ishi (Sia·Doktor) |
| 4-bo'lim | `04_variation.html` | O'zgarishlar va tekshiruv — qovoq, ko'zoynak, old tomon holati, yon yuz tekshiruvi (Haru·Doktor) |
| 5-bo'lim | `05_ai_face.html` | AI bilan yuzni mustahkamlash — yuz iborasi, burchakka qarab yo'riqchi, yopilgan qism, uslub |
| 6-bo'lim | `06_failure_lab.html` | Xato namunalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh siljishini oldini olish |
| 7-bo'lim | `practice/index.html` | Amaliyot maydoni — nisbat stoli, jins almashtirish taxtasi, yuz ibora ustaxonasi, tashxis stoli |

## Tamoyil va manba
Chizish tamoyillari YANAMi kitobi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(Hobby Japan, 2018) 1-bobi asosida tuzilgan. Boshqa manbalar (Loomis 1956, Farkas va boshq. 1985, RePaint 2022, latent diffusion 2022) har bir sahifa pastki qismida. Barcha nisbat raqamlari — tushuntirish uchun misol qiymatlar.

## Qurilish va tekshiruv
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish siyosati: `docs/WRITING_POLICY.md` · 36 rasm (`assets/img/`, Genspark): so'rovlar `docs/image_requests/` (matn va muqova 24 ta), `docs/image_requests_make/` (taqqoslash 12 ta), haqiqiy rasm tavsifi `build/img_notes.py` · mashq natija so'rovlari `docs/image_requests_drill/` (15 ta) · persona tekshiruvi: `docs/persona_review.md`

Qahramon ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Рисуем сначала структуру — Лаборатория 03 · Часть о лице — одна базовая линия, разные лица

С помощью одного круга и нескольких горизонтальных линий строим анфас, экспериментально изучаем, чем отличаются контуры, глаза, высоты частей, уши и шея у мужчин и женщин, а затем переносим эту базовую линию в фразы для AI-лица и перерисовку закрытых областей. Здесь же — диагностика 8 типов ошибок в рисунке лица и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_03/index.ru.html
- Автор · Ан Сан-сон (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в списке 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автопереход: при первом заходе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли адрес перевода, страница открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки о главном, список частей, общий ход, опорные значения, действующие лица, принципы и источники |
| Часть 1 | `01_front_female.html` | Анфас женского лица — базовая линия, срезание круга, коробка глаз, доработка частей (модель Моа) |
| Часть 2 | `02_front_male.html` | Анфас мужского лица — круг + шахматная фигура, три интервала, положение мужских и женских черт, шея и плечи (модель Доктор) |
| Часть 3 | `03_profile.html` | Профиль — базовые фигуры, положение уха, изгиб от носа до подбородка, наклон шеи (Сия · Доктор) |
| Часть 4 | `04_variation.html` | Вариации и проверка — веки, очки, поза анфас, проверка профиля (Хару · Доктор) |
| Часть 5 | `05_ai_face.html` | Фиксация лица с помощью AI — фразы для лица, базовые линии по ракурсам, перерисовка закрытых областей, стили |
| Часть 6 | `06_failure_lab.html` | Лаборатория ошибок — порядок диагностики, 8 типов ошибок, как не допустить сдвига возраста |
| Часть 7 | `practice/index.html` | Практический полигон — верстак пропорций, переключатель полов, мастерская фраз, диагностический стол |

## Принципы и источники
Принципы рисования систематизированы на основе первой главы YANAMi «男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン» (Hobby Japan, 2018). Прочие источники (Loomis 1956, Farkas и соавт. 1985, RePaint 2022, латентные диффузионные модели 2022) указаны в нижней части каждой страницы. Все числа пропорций — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Правила написания: `docs/WRITING_POLICY.md` · 36 картинок (`assets/img/`, Genspark): запросы `docs/image_requests/` (обложки и основной текст, 24), `docs/image_requests_make/` (сравнения, 12), описания реальных картинок `build/img_notes.py` · запросы для ожидаемых результатов упражнений `docs/image_requests_drill/` (15) · проверка персонажей: `docs/persona_review.md`

Имена, настройки и рисунки персонажей не могут использоваться без разрешения правообладателя Ан Сан-сона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 03 · Phần khuôn mặt — cùng đường chuẩn, khuôn mặt khác

Dựng khuôn mặt chính diện bằng một vòng tròn và vài đường ngang, rồi học bằng thí nghiệm viền, mắt, chiều cao bộ phận, tai và cổ khác nhau thế nào giữa nam và nữ, sau đó chuyển đường chuẩn đó sang câu mô tả khuôn mặt AI và vùng bị che. Gồm cả chẩn đoán tám loại lỗi vẽ khuôn mặt và phòng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_03/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch ngoại ngữ.

- Cách chọn: chọn từ hộp 🌐 Ngôn ngữ ở menu trên cùng hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ, trang sẽ chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì sẽ mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Ba dòng tóm tắt, danh sách các phần, luồng toàn bộ, giá trị chuẩn trong một cái nhìn, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_front_female.html` | Khuôn mặt chính diện — đường chuẩn, cắt vòng tròn, hộp mắt, tinh chỉnh bộ phận (mẫu Moa) |
| Phần 2 | `02_front_male.html` | Khuôn mặt chính diện nam — vòng tròn + quân cờ, ba khoảng cách, vị trí nam nữ, cổ và vai (mẫu Tiến sĩ) |
| Phần 3 | `03_profile.html` | Mặt nghiêng — hình cơ bản, vị trí tai, độ cong mũi~cằm, độ nghiêng cổ (Sia·Tiến sĩ) |
| Phần 4 | `04_variation.html` | Biến thể và kiểm tra — mí mắt, kính, tư thế chính diện, kiểm tra mặt nghiêng (Haru·Tiến sĩ) |
| Phần 5 | `05_ai_face.html` | Cố định khuôn mặt bằng AI — câu mô tả khuôn mặt, đường chuẩn theo góc, vùng bị che, phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm lỗi — thứ tự chẩn đoán, tám loại lỗi, chặn lệch tuổi |
| Phần 7 | `practice/index.html` | Phòng thực hành — bàn tỉ lệ, bàn đổi nam nữ, xưởng cụm khuôn mặt, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên chương 1 của YANAMi 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(ホビージャパン, 2018). Các nguồn khác (Loomis 1956, Farkas và cộng sự 1985, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) được ghi ở chân trang từng bài. Mọi con số tỉ lệ đều là giá trị ví dụ phục vụ giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Nguyên tắc viết: `docs/WRITING_POLICY.md` · 36 hình (`assets/img/`, Genspark): yêu cầu `docs/image_requests/` (24 hình chính và bìa), `docs/image_requests_make/` (12 hình so sánh), mô tả hình thực tế `build/img_notes.py` · yêu cầu kết quả dự kiến bài tập `docs/image_requests_drill/` (15 hình) · kiểm tra persona: `docs/persona_review.md`

Tên, thiết lập và tranh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng khi chưa có sự cho phép. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 03 · Phần khuôn mặt — cùng đường chuẩn, khuôn mặt khác

Dựng khuôn mặt chính diện bằng một vòng tròn và vài đường ngang, rồi học bằng thí nghiệm viền, mắt, chiều cao bộ phận, tai và cổ khác nhau thế nào giữa nam và nữ, sau đó chuyển đường chuẩn đó sang câu mô tả khuôn mặt AI và vùng bị che. Gồm cả chẩn đoán tám loại lỗi vẽ khuôn mặt và phòng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_03/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch ngoại ngữ.

- Cách chọn: chọn từ hộp 🌐 Ngôn ngữ ở menu trên cùng hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ, trang sẽ chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì sẽ mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Ba dòng tóm tắt, danh sách các phần, luồng toàn bộ, giá trị chuẩn trong một cái nhìn, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_front_female.html` | Khuôn mặt chính diện — đường chuẩn, cắt vòng tròn, hộp mắt, tinh chỉnh bộ phận (mẫu Moa) |
| Phần 2 | `02_front_male.html` | Khuôn mặt chính diện nam — vòng tròn + quân cờ, ba khoảng cách, vị trí nam nữ, cổ và vai (mẫu Tiến sĩ) |
| Phần 3 | `03_profile.html` | Mặt nghiêng — hình cơ bản, vị trí tai, độ cong mũi~cằm, độ nghiêng cổ (Sia·Tiến sĩ) |
| Phần 4 | `04_variation.html` | Biến thể và kiểm tra — mí mắt, kính, tư thế chính diện, kiểm tra mặt nghiêng (Haru·Tiến sĩ) |
| Phần 5 | `05_ai_face.html` | Cố định khuôn mặt bằng AI — câu mô tả khuôn mặt, đường chuẩn theo góc, vùng bị che, phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm lỗi — thứ tự chẩn đoán, tám loại lỗi, chặn lệch tuổi |
| Phần 7 | `practice/index.html` | Phòng thực hành — bàn tỉ lệ, bàn đổi nam nữ, xưởng cụm khuôn mặt, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên chương 1 của YANAMi 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(ホビージャパン, 2018). Các nguồn khác (Loomis 1956, Farkas và cộng sự 1985, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) được ghi ở chân trang từng bài. Mọi con số tỉ lệ đều là giá trị ví dụ phục vụ giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Nguyên tắc viết: `docs/WRITING_POLICY.md` · 36 hình (`assets/img/`, Genspark): yêu cầu `docs/image_requests/` (24 hình chính và bìa), `docs/image_requests_make/` (12 hình so sánh), mô tả hình thực tế `build/img_notes.py` · yêu cầu kết quả dự kiến bài tập `docs/image_requests_drill/` (15 hình) · kiểm tra persona: `docs/persona_review.md`

Tên, thiết lập và tranh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng khi chưa có sự cho phép. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="en"></a>

# Structure-First Drawing Lab 03 · Face Edition — same guidelines, different faces

Set up a front-facing face with one circle and a few horizontal lines, learn through experiments how male and female outlines, eyes, part heights, ears, and necks differ, then carry those guidelines over to AI face sentences and occluded regions. Includes diagnosis of eight face-drawing failures and a practice workshop.

- Site: https://adminmrobo.github.io/drawing_lab_03/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Language

This series is available in the Korean original and six translations.

- How to choose: Pick a language from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Automatic switching: On your first visit to a Korean page, if your browser language is a supported one, you are moved to that language's version. Opening a translated address opens it as is.
- Adding `?lang=en` (for example) to the end of the address opens that language directly.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Contents
| Part | Page | Content |
|---|---|---|
| Contents | `index.html` | Three-line summary, list of parts, overall flow, reference values at a glance, characters, principles and sources |
| Part 1 | `01_front_female.html` | Front-facing face — guidelines, carving the circle, eye box, refining parts (model Moa) |
| Part 2 | `02_front_male.html` | Front-facing male face — circle + game piece, three gaps, male and female positions, neck and shoulders (model the Doctor) |
| Part 3 | `03_profile.html` | Profile — basic shapes, ear position, nose-to-chin curve, neck tilt (Sia and the Doctor) |
| Part 4 | `04_variation.html` | Variations and checks — eyelids, glasses, front pose, profile checks (Haru and the Doctor) |
| Part 5 | `05_ai_face.html` | Fixing the face with AI — face sentences, per-angle guidelines, occluded regions, art styles |
| Part 6 | `06_failure_lab.html` | Failure Case Lab — diagnosis order, eight failures, preventing age drift |
| Part 7 | `practice/index.html` | Practice Workshop — Proportion Bench, Swap Board, Face Sentence Workshop, Diagnosis Desk |

## Principles and sources
The drawing principles are summarized with reference to Chapter 1 of YANAMi's 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』 (Hobby Japan, 2018). Other sources (Loomis 1956, Farkas et al. 1985, RePaint 2022, latent diffusion models 2022) are listed in each page's footer. All proportion numbers are illustrative example values.

## Build and checks
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Writing policy: `docs/WRITING_POLICY.md` · 36 pictures (`assets/img/`, Genspark): request texts in `docs/image_requests/` (body and cover, 24 pictures), `docs/image_requests_make/` (comparisons, 12 pictures), descriptions of the actual pictures in `build/img_notes.py` · expected-result request texts for the practice drills in `docs/image_requests_drill/` (15 pictures) · persona review: `docs/persona_review.md`

The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. Character illustrations: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="zh"></a>

# 先结构绘画研究室 03 · 脸部篇 — 同一基准线，不同的脸

用一个圆和几条横线搭出正面脸，通过实验掌握男女的轮廓·眼·部位高度·耳·颈有何不同，再把这套基准线带到AI脸部句子与遮挡区域中。包含脸部绘画8种失败的诊断与实战练习场。

- 网站：https://adminmrobo.github.io/drawing_lab_03/index.zh.html
- 作者：安相善（M-Robo 公司 CEO）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 语言

本系列提供韩文原版及6种外语版本。

- 选择方法：在页面顶部菜单的 🌐 语言选择框，或右下角的 🌐 横幅中选择。所选语言会记在浏览器中。
- 自动切换：首次打开韩文页面时，如果浏览器语言是支持的语言，会跳转到对应语言版本。直接打开译文地址则保持不变。
- 在网址末尾加上 `?lang=en` 等参数，可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 结构
| 部 | 页面 | 内容 |
|---|---|---|
| 目录 | `index.html` | 三句话总结、篇目列表、整体流程、一图看懂的基准值、登场人物、原理与出处 |
| 第1部 | `01_front_female.html` | 正面脸 — 基准线、圆的削法、眼框、部位细化（模特 茉雅） |
| 第2部 | `02_front_male.html` | 正面男性脸 — 圆 + 棋子、三段间距、男女位置、颈与肩（模特 博士） |
| 第3部 | `03_profile.html` | 侧脸 — 基本图形、耳位、鼻到下巴的曲线、颈的倾斜（西娅·博士） |
| 第4部 | `04_variation.html` | 变形与检查 — 眼睑、眼镜、正面姿态、侧脸检查（Haru·博士） |
| 第5部 | `05_ai_face.html` | 用AI固定脸 — 脸部句子、各角度基准线、遮挡区域、画风 |
| 第6部 | `06_failure_lab.html` | 失败案例实验室 — 诊断顺序、8种失败、防止年龄偏向 |
| 第7部 | `practice/index.html` | 实战练习场 — 比例工作台、男女互换台、脸部句子工坊、诊断台 |

## 原理与出处
绘画原理整理自 YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（Hobby Japan, 2018）第1章。其他出处（Loomis 1956、Farkas 等 1985、RePaint 2022、潜在扩散模型 2022）见各页页脚。比例数字均为说明用示例值。

## 构建与检查
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
写作方针：`docs/WRITING_POLICY.md` · 36张图（`assets/img/`，Genspark）：请求书 `docs/image_requests/`（正文·封面24张），`docs/image_requests_make/`（对比12张），实际图片说明 `build/img_notes.py` · 练习题预期结果请求书 `docs/image_requests_drill/`（15张）· 人设检查：`docs/persona_review.md`

角色名称、设定与画作的版权归作者安相善所有，未经许可不得使用。角色画：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="ja"></a>

# 構造から先に描く 研究室 03 · 顔編 — 同じ基準線、違う顔

円ひとつと横線いくつかで正面の顔を立て、男性と女性の輪郭・目・部位の高さ・耳・首がどう違うかを実験で学んでから、その基準線をAIの顔の文章と隠れた領域へ移してみます。顔の絵の失敗8種の診断と実践演習場まで。

- サイト：https://adminmrobo.github.io/drawing_lab_03/index.ja.html
- 文 · 安相善（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューの🌐言語選択ボックスか、右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語のページに初めて入ると、ブラウザの言語が対応言語のときその言語版へ移ります。翻訳版のアドレスから入ったときはそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイルは `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## 構成
| 部 | ページ | 内容 |
|---|---|---|
| 目次 | `index.html` | 三行の要約、編の一覧、全体の流れ、一目で分かる基準値、登場人物、原理と出典 |
| 1部 | `01_front_female.html` | 正面の顔 — 基準線、円を削る、目の箱、部位を整える（モデル：モア） |
| 2部 | `02_front_male.html` | 正面の男性の顔 — 円＋駒、三つの間隔、男女の位置、首と肩（モデル：博士） |
| 3部 | `03_profile.html` | 横顔 — 基本の図形、耳の位置、鼻〜あごのカーブ、首の傾き（シア・博士） |
| 4部 | `04_variation.html` | 変形と点検 — まぶた、メガネ、正面の姿勢、横顔の点検（ハル・博士） |
| 5部 | `05_ai_face.html` | AIで顔を固定する — 顔の文章、角度別の基準線、隠れた領域、画風 |
| 6部 | `06_failure_lab.html` | 失敗事例の実験室 — 診断の順番、失敗8種、年齢の偏りを防ぐ |
| 7部 | `practice/index.html` | 実践演習場 — 比率の作業台、男女入れ替え板、顔の文章工房、診断デスク |

## 原理と出典
描き方の原理は YANAMi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』（ホビージャパン, 2018）1章を参考に整理しました。そのほかの出典（Loomis 1956、Farkas 他 1985、RePaint 2022、潜在拡散モデル 2022）は各ページのフッターにあります。比率の数字はすべて説明用の例示値です。

## ビルドと点検
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
執筆方針：`docs/WRITING_POLICY.md` · 絵36枚（`assets/img/`、Genspark）：依頼文 `docs/image_requests/`（本文・表紙24枚）、`docs/image_requests_make/`（比較12枚）、実際の絵の説明 `build/img_notes.py` · 演習課題の予想結果の依頼文 `docs/image_requests_drill/`（15枚）· ペルソナ検査：`docs/persona_review.md`

キャラクターの名前・設定・絵は著作権者の安相善の許可なく使用できません。キャラクターの絵：[fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions)。

---

<a id="uz"></a>

# Tuzilma avval chizish laboratoriyasi 03 · Yuz bo'limi — bir xil yo'riqchi, boshqa yuz

Bitta doira va bir necha gorizontal chiziq bilan old yuzni quring, erkak va ayol kontur, ko'z, qism balandligi, quloq va bo'yinlari qanday farq qilishini tajribada o'rganing, so'ng bu yo'riqchini AI yuz iboralari va yopilgan qismlarga o'tkazing. Yuz rasmidagi 8 xil nuqsonni tashxislash va amaliyot maydoni ham shu yerda.

- Sayt: https://adminmrobo.github.io/drawing_lab_03/index.uz.html
- Muallif: Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Til

Bu seriya koreyscha asl nusxa va 6 ta chet tilidagi nashr bilan o'qilishi mumkin.

- Qanday tanlash: yuqori menyudagi 🌐 til tanlash katagi yoki o'ng pastdagi 🌐 banner orqali tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik o'tish: koreyscha sahifaga birinchi kirganda brauzer tili qo'llab-quvvatlanadigan bo'lsa, o'sha tildagi nashrga o'tadi. Tarjima manzili bilan kirilsa, u darhol ochiladi.
- Manzil oxiriga `?lang=en` kabi qo'shsangiz, o'sha tilda to'g'ridan-to'g'ri ochiladi.
- Tildagi fayl nomi `nom.til-kodi.html` ko'rinishida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Tuzilma
| Bo'lim | Sahifa | Mazmun |
|---|---|---|
| Mundarija | `index.html` | Uch qatorli xulosa, bo'limlar ro'yxati, umumiy oqim, bir qarashda mezonlar, qahramonlar, tamoyil va manbalar |
| 1-bo'lim | `01_front_female.html` | Old yuz — yo'riqchi chiziq, doira kesish, ko'z qutisi, qismlarni silliqlash (model Moa) |
| 2-bo'lim | `02_front_male.html` | Old erkak yuzi — doira + shaxmat donasi, uch oraliq, jins joylashuvi, bo'yin va yelka (model Doktor) |
| 3-bo'lim | `03_profile.html` | Yon yuz — asosiy shakllar, quloq joyi, burun–iyak egilishi, bo'yin og'ishi (Sia·Doktor) |
| 4-bo'lim | `04_variation.html` | O'zgarishlar va tekshiruv — qovoq, ko'zoynak, old tomon holati, yon yuz tekshiruvi (Haru·Doktor) |
| 5-bo'lim | `05_ai_face.html` | AI bilan yuzni mustahkamlash — yuz iborasi, burchakka qarab yo'riqchi, yopilgan qism, uslub |
| 6-bo'lim | `06_failure_lab.html` | Xato namunalari laboratoriyasi — tashxis tartibi, 8 xil xato, yosh siljishini oldini olish |
| 7-bo'lim | `practice/index.html` | Amaliyot maydoni — nisbat stoli, jins almashtirish taxtasi, yuz ibora ustaxonasi, tashxis stoli |

## Tamoyil va manba
Chizish tamoyillari YANAMi kitobi『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(Hobby Japan, 2018) 1-bobi asosida tuzilgan. Boshqa manbalar (Loomis 1956, Farkas va boshq. 1985, RePaint 2022, latent diffusion 2022) har bir sahifa pastki qismida. Barcha nisbat raqamlari — tushuntirish uchun misol qiymatlar.

## Qurilish va tekshiruv
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Yozish siyosati: `docs/WRITING_POLICY.md` · 36 rasm (`assets/img/`, Genspark): so'rovlar `docs/image_requests/` (matn va muqova 24 ta), `docs/image_requests_make/` (taqqoslash 12 ta), haqiqiy rasm tavsifi `build/img_notes.py` · mashq natija so'rovlari `docs/image_requests_drill/` (15 ta) · persona tekshiruvi: `docs/persona_review.md`

Qahramon ismlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilishi mumkin emas. Personaj rasmlari: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="ru"></a>

# Рисуем сначала структуру — Лаборатория 03 · Часть о лице — одна базовая линия, разные лица

С помощью одного круга и нескольких горизонтальных линий строим анфас, экспериментально изучаем, чем отличаются контуры, глаза, высоты частей, уши и шея у мужчин и женщин, а затем переносим эту базовую линию в фразы для AI-лица и перерисовку закрытых областей. Здесь же — диагностика 8 типов ошибок в рисунке лица и практический полигон.

- Сайт: https://adminmrobo.github.io/drawing_lab_03/index.ru.html
- Автор · Ан Сан-сон (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Язык

Эта серия доступна на корейском (оригинал) и ещё на шести языках.

- Как выбрать: в верхнем меню выберите язык в списке 🌐 или нажмите баннер 🌐 в правом нижнем углу. Выбранный язык запоминается браузером.
- Автопереход: при первом заходе на корейскую страницу, если язык браузера поддерживается, открывается версия на этом языке. Если вы открыли адрес перевода, страница открывается как есть.
- Добавьте к адресу `?lang=en` (или другой код), чтобы сразу открыть нужный язык.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Состав
| Часть | Страница | Содержание |
|---|---|---|
| Оглавление | `index.html` | Три строки о главном, список частей, общий ход, опорные значения, действующие лица, принципы и источники |
| Часть 1 | `01_front_female.html` | Анфас женского лица — базовая линия, срезание круга, коробка глаз, доработка частей (модель Моа) |
| Часть 2 | `02_front_male.html` | Анфас мужского лица — круг + шахматная фигура, три интервала, положение мужских и женских черт, шея и плечи (модель Доктор) |
| Часть 3 | `03_profile.html` | Профиль — базовые фигуры, положение уха, изгиб от носа до подбородка, наклон шеи (Сия · Доктор) |
| Часть 4 | `04_variation.html` | Вариации и проверка — веки, очки, поза анфас, проверка профиля (Хару · Доктор) |
| Часть 5 | `05_ai_face.html` | Фиксация лица с помощью AI — фразы для лица, базовые линии по ракурсам, перерисовка закрытых областей, стили |
| Часть 6 | `06_failure_lab.html` | Лаборатория ошибок — порядок диагностики, 8 типов ошибок, как не допустить сдвига возраста |
| Часть 7 | `practice/index.html` | Практический полигон — верстак пропорций, переключатель полов, мастерская фраз, диагностический стол |

## Принципы и источники
Принципы рисования систематизированы на основе первой главы YANAMi «男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン» (Hobby Japan, 2018). Прочие источники (Loomis 1956, Farkas и соавт. 1985, RePaint 2022, латентные диффузионные модели 2022) указаны в нижней части каждой страницы. Все числа пропорций — примерные значения для иллюстрации.

## Сборка и проверка
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Правила написания: `docs/WRITING_POLICY.md` · 36 картинок (`assets/img/`, Genspark): запросы `docs/image_requests/` (обложки и основной текст, 24), `docs/image_requests_make/` (сравнения, 12), описания реальных картинок `build/img_notes.py` · запросы для ожидаемых результатов упражнений `docs/image_requests_drill/` (15) · проверка персонажей: `docs/persona_review.md`

Имена, настройки и рисунки персонажей не могут использоваться без разрешения правообладателя Ан Сан-сона. Рисунки персонажей: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

---

<a id="vi"></a>

# Vẽ cấu trúc trước · Phòng thí nghiệm 03 · Phần khuôn mặt — cùng đường chuẩn, khuôn mặt khác

Dựng khuôn mặt chính diện bằng một vòng tròn và vài đường ngang, rồi học bằng thí nghiệm viền, mắt, chiều cao bộ phận, tai và cổ khác nhau thế nào giữa nam và nữ, sau đó chuyển đường chuẩn đó sang câu mô tả khuôn mặt AI và vùng bị che. Gồm cả chẩn đoán tám loại lỗi vẽ khuôn mặt và phòng thực hành.

- Trang web: https://adminmrobo.github.io/drawing_lab_03/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)

## Ngôn ngữ

Loạt bài này có bản gốc tiếng Hàn và sáu bản dịch ngoại ngữ.

- Cách chọn: chọn từ hộp 🌐 Ngôn ngữ ở menu trên cùng hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt là ngôn ngữ được hỗ trợ, trang sẽ chuyển sang bản ngôn ngữ đó. Nếu mở bằng địa chỉ bản dịch thì sẽ mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/drawing_lab_03/index.vi.html) |
<!-- /i18n:langtable -->

## Cấu trúc
| Phần | Trang | Nội dung |
|---|---|---|
| Mục lục | `index.html` | Ba dòng tóm tắt, danh sách các phần, luồng toàn bộ, giá trị chuẩn trong một cái nhìn, nhân vật, nguyên lý và nguồn |
| Phần 1 | `01_front_female.html` | Khuôn mặt chính diện — đường chuẩn, cắt vòng tròn, hộp mắt, tinh chỉnh bộ phận (mẫu Moa) |
| Phần 2 | `02_front_male.html` | Khuôn mặt chính diện nam — vòng tròn + quân cờ, ba khoảng cách, vị trí nam nữ, cổ và vai (mẫu Tiến sĩ) |
| Phần 3 | `03_profile.html` | Mặt nghiêng — hình cơ bản, vị trí tai, độ cong mũi~cằm, độ nghiêng cổ (Sia·Tiến sĩ) |
| Phần 4 | `04_variation.html` | Biến thể và kiểm tra — mí mắt, kính, tư thế chính diện, kiểm tra mặt nghiêng (Haru·Tiến sĩ) |
| Phần 5 | `05_ai_face.html` | Cố định khuôn mặt bằng AI — câu mô tả khuôn mặt, đường chuẩn theo góc, vùng bị che, phong cách vẽ |
| Phần 6 | `06_failure_lab.html` | Phòng thí nghiệm lỗi — thứ tự chẩn đoán, tám loại lỗi, chặn lệch tuổi |
| Phần 7 | `practice/index.html` | Phòng thực hành — bàn tỉ lệ, bàn đổi nam nữ, xưởng cụm khuôn mặt, bàn chẩn đoán |

## Nguyên lý và nguồn
Nguyên lý vẽ được tổng hợp dựa trên chương 1 của YANAMi 『男女の顔の描き分け 角度別・年齢別・表情別のキャラデッサン』(ホビージャパン, 2018). Các nguồn khác (Loomis 1956, Farkas và cộng sự 1985, RePaint 2022, mô hình khuếch tán tiềm ẩn 2022) được ghi ở chân trang từng bài. Mọi con số tỉ lệ đều là giá trị ví dụ phục vụ giải thích.

## Xây dựng và kiểm tra
```
python3 build/build.py && python3 build/check_numbers.py && python3 build/make_og.py
python3 -m http.server 8765 &   # 아래 두 점검용
python3 build/check_pages.py && python3 build/check_missions.py
```
Nguyên tắc viết: `docs/WRITING_POLICY.md` · 36 hình (`assets/img/`, Genspark): yêu cầu `docs/image_requests/` (24 hình chính và bìa), `docs/image_requests_make/` (12 hình so sánh), mô tả hình thực tế `build/img_notes.py` · yêu cầu kết quả dự kiến bài tập `docs/image_requests_drill/` (15 hình) · kiểm tra persona: `docs/persona_review.md`

Tên, thiết lập và tranh nhân vật thuộc quyền của tác giả Ahn Sangsun, không được sử dụng khi chưa có sự cho phép. Tranh nhân vật: [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).
