/**
 * ============================================================================
 * MOONSAGE'S ATELIER (枕月仙人的小站) — CODE-LEVEL MODULAR CATALOG
 * ============================================================================
 * Add or update any product by editing `INITIAL_MODULES` below.
 *
 * Supported `kind` values:
 *   - 'desktop-app' : Direct OS installer split-button (.dmg / .zip / .exe / .apk)
 *                     + optional "Play in Browser" button when `webPreviewUrl` is set.
 *   - 'web-tool'    : Primary "Play in Browser" button linking to `webPreviewUrl`.
 *   - 'cli-script'  : Primary "Copy Spell" one-click clipboard button for `cliCommand`.
 *
 * Supported `span` values:
 *   - 'featured'    : 12-column wide diptych frame (ideal for flagship showcase)
 *   - 'standard'    : 6-column side-by-side gallery frame
 *   - 'compact'     : 12-column horizontal strip frame
 * ============================================================================
 */

export const STUDIO_PROFILE = {
  handle: 'MoonSage',
  githubProfileUrl: 'https://github.com/jayson-sheyue',
  feedbackFormUrl: 'https://kcn5wnrqs42a.feishu.cn/share/base/form/shrcnd2A59zev2zQ07SwflXJAgg',
  avatarImg: './assets/art/moonsage-portrait.jpg',
  catImg: './assets/art/sleeping-cat.jpg',
  name: {
    en: "MoonSage's Wonder House",
    ja: '枕月仙人のワンダーハウス · MoonSage',
    zh: '枕月仙人的妙妙屋 · MoonSage',
  },
};

export const CATALOG_CATEGORIES = [
  {
    id: 'language-reading',
    icon: '📚',
    i18n: {
      en: {
        title: 'Language, Reading & Audio Companions',
        desc: 'Graded fiction studios, always-on-top floating dictionaries, and two-host bilingual letter radio.',
      },
      ja: {
        title: '語学・読書・音声の相棒',
        desc: 'レベル別小説書斎、ページを離れない常駐フローティング辞書、2人のホストが語る英日お便りラジオ。',
      },
      zh: {
        title: '外语读写与声景伴侣',
        desc: '分级小说创作书房、桌面悬浮查词断句伴侣，以及双主播拆信畅聊的英日听力电台。',
      },
    },
  },
  {
    id: 'desktop-efficiency',
    icon: '🛠️',
    i18n: {
      en: {
        title: 'Desktop Efficiency & System Care',
        desc: 'Always-on-top screen pinners, text-aligned scrolling captures, and safe macOS storage slimming.',
      },
      ja: {
        title: 'デスクトップ効率化＆Macスリム整理',
        desc: '画面ピン留め＆スクロール長尺結合ツールと、安全境界を守るネイティブMacストレージ整理助手。',
      },
      zh: {
        title: '桌面提效与系统瘦身',
        desc: '免切窗置顶贴图与长截图拼接工具、严守安全边界的原生 Mac 更新残留与缓存瘦身助手。',
      },
    },
  },
  {
    id: 'creative-play',
    icon: '✨',
    i18n: {
      en: {
        title: 'Playful Experiments & Curios',
        desc: 'Whimsical mini-toys and creative experiments built under the crescent moon.',
      },
      ja: {
        title: '遊び心と実験の小箱',
        desc: '三日月の下で思いつくままに作ったユニークな実験作・おもちゃ箱。',
      },
      zh: {
        title: '奇思妙想与整活实验',
        desc: '灵光一现做出的趣味实验、创意玩具与自动化小脚本。',
      },
    },
  },
];

export const INITIAL_MODULES = [
  {
    "id": "leaflight",
    "category": "language-reading",
    "pinned": true,
    "pinnedRank": 1,
    "pinnedTag": "recommended",
    "feedbackToolOption": "Leaflight · 叶光书房",
    "kind": "desktop-app",
    "span": "standard",
    "accent": "sage",
    "stamp": "No. 01",
    "icon": "🍃",
    "version": "v0.14.0",
    "platforms": [
      "macos",
      "windows",
      "android",
      "web"
    ],
    "githubRepo": "jayson-sheyue/Leaflight",
    "githubUrl": "https://github.com/jayson-sheyue/Leaflight",
    "webPreviewUrl": "https://jayson-sheyue.github.io/Leaflight/",
    "mediaGallery": [
      {
        "type": "image",
        "src": {
          "en": "./assets/showcase/leaflight-overview-slide1-en.png",
          "ja": "./assets/showcase/leaflight-overview-slide1-ja.png",
          "zh": "./assets/showcase/leaflight-overview-slide1-zh.png"
        },
        "label": {
          "zh": "壹 · 从蔷薇书架开始",
          "en": "I · Start at the Rose bookshelf",
          "ja": "I · ローズ色の本棚から"
        }
      },
      {
        "type": "image",
        "src": {
          "en": "./assets/showcase/leaflight-overview-slide2-en.png",
          "ja": "./assets/showcase/leaflight-overview-slide2-ja.png",
          "zh": "./assets/showcase/leaflight-overview-slide2-zh.png"
        },
        "label": {
          "zh": "贰 · 英日阅读与振假名",
          "en": "II · Read English and Japanese, with furigana",
          "ja": "II · 英日読書とふりがな"
        }
      },
      {
        "type": "image",
        "src": {
          "en": "./assets/showcase/leaflight-overview-slide3-en.png",
          "ja": "./assets/showcase/leaflight-overview-slide3-ja.png",
          "zh": "./assets/showcase/leaflight-overview-slide3-zh.png"
        },
        "label": {
          "zh": "叁 · 四类官方 Key，自选模型",
          "en": "III · Four official AI services, your model key",
          "ja": "III · 4つの公式AIサービスを選ぶ"
        }
      },
      {
        "type": "image",
        "src": {
          "en": "./assets/showcase/leaflight-overview-slide4-en.png",
          "ja": "./assets/showcase/leaflight-overview-slide4-ja.png",
          "zh": "./assets/showcase/leaflight-overview-slide4-zh.png"
        },
        "label": {
          "zh": "肆 · 写作稿纸与反馈",
          "en": "IV · A writing desk and feedback",
          "ja": "IV · 作文の草稿とフィードバック"
        }
      },
      {
        "type": "image",
        "src": {
          "en": "./assets/showcase/leaflight-overview-slide5-en.png",
          "ja": "./assets/showcase/leaflight-overview-slide5-ja.png",
          "zh": "./assets/showcase/leaflight-overview-slide5-zh.png"
        },
        "label": {
          "zh": "伍 · 高光、词句收藏与本书笔记",
          "en": "V · Highlights, saved words and a book notebook",
          "ja": "V · ハイライト・単語と文・本のノート"
        }
      },
      {
        "type": "image",
        "src": {
          "en": "./assets/showcase/leaflight-overview-slide6-en.png",
          "ja": "./assets/showcase/leaflight-overview-slide6-ja.png",
          "zh": "./assets/showcase/leaflight-overview-slide6-zh.png"
        },
        "label": {
          "zh": "陆 · 阅读 PDF 与笔记 PDF",
          "en": "VI · Reading PDF and notebook PDF",
          "ja": "VI · 読書用PDFとノートPDF"
        }
      }
    ],
    "downloads": {
      "macos": [
        {
          "label": "macOS Apple Silicon (.dmg)",
          "shortLabel": "macOS .dmg",
          "arch": "arm64 · v0.14.0",
          "url": "https://github.com/jayson-sheyue/Leaflight/releases/download/v0.14.0/Leaflight-0.14.0-arm64.dmg"
        }
      ],
      "windows": [
        {
          "label": "Windows Installer (.exe)",
          "shortLabel": "Windows .exe",
          "arch": "x64 · v0.14.0",
          "url": "https://github.com/jayson-sheyue/Leaflight/releases/download/v0.14.0/Leaflight-0.14.0-win-x64-setup.exe"
        }
      ],
      "android": [
        {
          "label": "Android Pad Reader (.apk)",
          "shortLabel": "Android .apk",
          "arch": "v0.3.0-preview.13",
          "url": "https://github.com/jayson-sheyue/Leaflight/releases/download/android-v0.3.0-preview.13/Leaflight-Reader-0.3.0-preview.13-debug.apk"
        }
      ]
    },
    "i18n": {
      "en": {
        "name": "Leaflight · 叶光书房",
        "tagline": "A local home for English and Japanese reading, story creation and writing practice. Bring a book or your model key, keep highlights and notes as you read, and export a PDF when you want to review.",
        "tags": [
          "EN / JA reading",
          "Your AI service",
          "Desktop writing",
          "Highlights / notes",
          "PDF exports"
        ],
        "highlights": [
          "Start at the bookshelf: import TXT/EPUB or borrow community stories, choose among ten themes including Rose, and read offline with Japanese furigana.",
          "Optionally connect Google AI Studio, Vertex AI Express, DeepSeek or OpenAI to create level-targeted fiction. Desktop adds writing feedback and science study notes.",
          "Keep what you read: highlights, comments, saved words and sentences, a book notebook, plus reading/notebook PDFs on desktop and Android."
        ],
        "setupSteps": [
          {
            "title": "1 · Start with a book, without a key",
            "detail": "Install desktop 0.14.0 or Android preview.13, then import TXT/EPUB or try the offline sample. The Web preview also supports local reading; it does not collect model keys or generate with AI."
          },
          {
            "title": "2 · Add your own AI service when needed",
            "detail": "Desktop: System settings → AI service. Android: Create story → AI settings. Choose the service that issued your key, enter a supported model ID and save. Connection tests and generation may incur API charges."
          },
          {
            "title": "3 · Select a passage and leave a thought",
            "detail": "Drag-select on desktop or long-press on Android to highlight, comment, save a word or save a sentence. Open Book notebook to organize them or add a whole-book or chapter note."
          },
          {
            "title": "4 · Choose a PDF for the way you review",
            "detail": "Reading PDF includes complete prose, highlights and numbered chapter-end comments. Notebook PDF focuses on saved items and notes, using current filters/grouping when exported from the notebook. On Android, choose Save as PDF in the system print dialog, then select a destination and save."
          },
          {
            "title": "5 · Keep your library when updating",
            "detail": "Export a backup, save drafts and wait for tasks before replacing the installed app. Keep its data directory. macOS downloads are ad-hoc signed and not notarized; consult the repository installation guide if blocked."
          }
        ],
        "usageGuide": [
          {
            "badge": "01",
            "title": "Bring a book and settle into Rose",
            "bullets": [
              "Import TXT/EPUB novels, or download a community story and read it offline. Imported text and available readings are retained; original images and page design are not reproduced.",
              "Choose from ten themes with paper grain and gradients, plus eight animated page effects or an off option. Adjust font, spacing and width; bookmark a passage and resume your place.",
              "For an original story, choose English CEFR A2–C1 or Japanese JLPT N5–N1, a genre and a chapter length. Review the sample and outline before saving chapters. Levels are learning targets, not certified ratings."
            ]
          },
          {
            "badge": "02",
            "title": "Read Japanese with fewer missing readings",
            "bullets": [
              "Japanese generation requests furigana for all kanji in titles and prose. Missing readings trigger at most one extra request per preview or chapter; it may be billed. A coverage check does not guarantee correct pronunciation.",
              "Repair an existing passage only when readings are missing. Desktop offers “Complete readings for this passage”; Android offers the repair action in Contents & bookmarks. Failed completion keeps the valid text and readings.",
              "Show or hide readings while reading. Move books between desktop and Android with export/import; progress does not sync automatically. Android supports reading and story creation, while writing review and science notebooks are desktop features."
            ]
          },
          {
            "badge": "03",
            "title": "Your model key, your choice of service",
            "bullets": [
              "Use Google AI Studio, Vertex AI Express, DeepSeek or OpenAI. Each official service keeps its own key and editable model ID; keys are never reused across services.",
              "Enter a model available to your account and test the unsaved form. Connection tests and generation may be billed; services do not switch automatically.",
              "Review a sample and outline before saving chapters individually or in a batch. English CEFR A2–C1 and Japanese JLPT N5–N1 are learning targets, not certified ratings."
            ]
          },
          {
            "badge": "04",
            "title": "After reading, write something in your own words",
            "bullets": [
              "The desktop writing desk saves English/Japanese drafts, task prompts and materials, with qualitative feedback on grammar, vocabulary, logic and fluency.",
              "Save a reference revision as a new draft to preserve your original. Model feedback is not an exam score or external fact check.",
              "24 science units offer separate local reference notes and practice tasks. Android supports reading and story creation; writing review and science notebooks are desktop features."
            ]
          },
          {
            "badge": "05",
            "title": "Save a passage, then reflect on the whole book",
            "bullets": [
              "Select English or Japanese prose to highlight, comment, save a word or save a sentence. Choose among four highlight colors and add a definition, thought or tag.",
              "Book notebook brings highlights, vocabulary, sentences and free-form notes together. Keep a whole-book reflection or a chapter note, then edit or delete it when needed.",
              "Filter by type, tag, chapter or current starting page; group by chapter or type, search comments and quotes, and jump to the source. Screen page numbers change with layout; PDFs repaginate.",
              "Notes stay on this device, follow novel backups and are excluded from public book-pool sharing. Keep backups safe; backup files are not encrypted by default."
            ]
          },
          {
            "badge": "06",
            "title": "One PDF to read; another to review",
            "bullets": [
              "Reading PDF includes complete chapters, visible highlights and numbered chapter-end comments, keeping the book with your thoughts.",
              "Notebook PDF collects saved items and notes, using current filters and grouping when exported from the notebook. Either export can include Japanese furigana.",
              "PDF notes are visible, flattened content, not editable annotation objects in a PDF editor. Choose a destination on desktop; on Android, finish Save as PDF in the system print dialog."
            ]
          }
        ]
      },
      "ja": {
        "name": "Leaflight · 葉光書房",
        "tagline": "英語・日本語の読書、物語作成、作文練習をひとつの書房に。手持ちの本やモデルAPIキーで始め、読書中のハイライト・単語・ノートを残し、必要なときにPDFで振り返れます。",
        "tags": [
          "英日読書",
          "複数AIサービス",
          "デスクトップ作文",
          "ハイライト・ノート",
          "PDF書き出し"
        ],
        "highlights": [
          "まずは本棚から。TXT/EPUBや共有作品を読み込み、ローズを含む10テーマとふりがなでオフライン読書を楽しめます。",
          "必要に応じてGoogle AI Studio、Vertex AI Express、DeepSeek、OpenAIで物語を作成。デスクトップでは作文の助言と科学学習ノートも利用できます。",
          "読んだことを残すハイライト・コメント・単語と文の保存・本のノート、読書用／ノートPDFをデスクトップとAndroidで使えます。"
        ],
        "setupSteps": [
          {
            "title": "1 · キーなしで、一冊から始める",
            "detail": "デスクトップ0.14.0またはAndroid preview.13でTXT/EPUBを読み込むか、オフラインの見本を試してください。Web版でもローカル読書ができますが、モデルキーの入力やAI生成には対応しません。"
          },
          {
            "title": "2 · 必要になったら、手持ちのAIを設定",
            "detail": "デスクトップは「システム設定 → AIサービス」、Androidは「物語作成 → AI設定」へ。キーを発行したサービスと利用可能なモデルIDを選んで保存します。接続テストや生成にはAPI料金がかかる場合があります。"
          },
          {
            "title": "3 · 本文を選び、気づきを残す",
            "detail": "デスクトップではドラッグ、Androidでは長押しで、ハイライト・コメント・単語保存・文保存を選びます。「この本のノート」で整理し、本全体や章のメモも追加できます。"
          },
          {
            "title": "4 · 振り返りに合うPDFを選ぶ",
            "detail": "読書用PDFには本文全体、ハイライト、章末の番号付きコメントを収録。ノートPDFは保存項目やメモをまとめ、ノート画面からは現在の絞り込み・分類を引き継ぎます。Androidはシステム印刷画面で「PDF形式で保存」を選び、保存先を指定してください。"
          },
          {
            "title": "5 · 更新時も、本と設定を引き継ぐ",
            "detail": "バックアップを書き出し、下書きの保存とタスク終了を確認してからアプリを置き換えます。データフォルダーは残してください。macOS版はad-hoc署名でApple公証がないため、起動が制限された場合はリポジトリの導入手順を確認してください。"
          }
        ],
        "usageGuide": [
          {
            "badge": "01",
            "title": "手持ちの本を、ローズ色の書房へ",
            "bullets": [
              "TXT/EPUB小説を読み込むか、共有作品をダウンロードしてオフラインで読みます。本文と利用可能な読み情報を保持し、元の画像や紙面レイアウトは再現しません。",
              "10テーマの紙目・グラデーションと、8種類のページ演出または演出なしを選択できます。字体・行間・幅を調整し、しおりと読書位置を保存できます。",
              "オリジナル作品は英語CEFR A2–C1／日本語JLPT N5–N1、ジャンル、章の長さを指定し、見本と構成を確認してから保存します。レベルは学習目標であり、公式な難易度認定ではありません。"
            ]
          },
          {
            "badge": "02",
            "title": "読みの抜けを補いながら、日本語を読む",
            "bullets": [
              "日本語生成では題名と本文の全漢字に読みを要求します。不足があれば見本・章ごとに最大1回追加で補完します。追加料金が発生する場合があり、網羅性の確認は読みの正確さを保証しません。",
              "既存の文章も、読みが不足している場合に補完できます。デスクトップは現在の章・試読の読み補完、Androidは「目次・しおり」内の補完を使います。補完が失敗しても、有効な本文と読みは残ります。",
              "ふりがなの表示を切り替えながら読めます。デスクトップとAndroidの本は書き出し・読み込みで移せますが、進捗の自動同期はありません。Androidは読書と物語作成に対応し、作文添削と科学ノートはデスクトップ機能です。"
            ]
          },
          {
            "badge": "03",
            "title": "手持ちのAPIキーで、モデルを選ぶ",
            "bullets": [
              "Google AI Studio、Vertex AI Express、DeepSeek、OpenAIの4つの公式サービスに対応。キーと編集可能なモデルIDを個別に保存し、他サービスへキーを流用しません。",
              "アカウントで使えるモデルIDを入力し、保存前に接続テストも可能。テストや生成は有料の場合があり、サービスは自動で切り替わりません。",
              "見本と構成を確認し、章を個別または連続で保存。英語CEFR A2–C1・日本語JLPT N5–N1は学習目標で、公式な難易度認定ではありません。"
            ]
          },
          {
            "badge": "04",
            "title": "読んだあと、自分の言葉でも書いてみる",
            "bullets": [
              "デスクトップの作文画面で英日草稿、課題、資料を保存し、文法・語彙・論理・流暢さの定性的な助言を受けられます。",
              "参考改稿は別の草稿として保存し、原文を残せます。モデルの助言は試験スコアや外部の事実確認ではありません。",
              "24の科学単元には独立した参考ノートと作文課題もあります。Androidは読書と物語作成に対応し、作文添削と科学ノートはデスクトップ機能です。"
            ]
          },
          {
            "badge": "05",
            "title": "一節を保存し、本全体の感想も残す",
            "bullets": [
              "英語・日本語の本文を選び、ハイライト、コメント、単語保存、文保存を使えます。4色のハイライトと、意味・感想・タグを残せます。",
              "「この本のノート」にハイライト・単語・文・自由なメモを集約。本全体の感想や章ごとの気づきを保存し、編集・削除できます。",
              "種類・タグ・章・現在の開始ページで絞り、章別・種類別に分類。コメントや引用を検索し、原文へ戻れます。画面のページ番号は組版で変わり、PDFは別に改ページされます。",
              "ノートは端末内に保存し、小説のバックアップと一緒に移せます。公開の共有書庫には個人の注記を含めません。バックアップは標準では暗号化されないため、大切に保管してください。"
            ]
          },
          {
            "badge": "06",
            "title": "読み続けるPDFと、振り返るPDF",
            "bullets": [
              "読書用PDFは章の全文、見えるハイライト、章末の番号付きコメントを収録し、本と自分の考えを一緒に残します。",
              "ノートPDFは保存した単語・文・メモを集め、ノート画面からは現在の絞り込みと分類を使います。どちらも日本語のふりがなを含めるか選べます。",
              "PDFの注記は見える固定内容で、PDF編集ソフト用の編集可能な注釈オブジェクトではありません。デスクトップは保存先を選び、Androidはシステム印刷画面でPDF保存を完了します。"
            ]
          }
        ]
      },
      "zh": {
        "name": "Leaflight · 叶光书房",
        "tagline": "英日阅读、按级创作与写作练习的本地书房。导入自己的书，选择已有的模型 Key，读写之间留下高光、词句与笔记，再按需导出 PDF。",
        "tags": [
          "英日阅读",
          "多模型 Key",
          "桌面写作",
          "高光 / 笔记",
          "PDF 导出"
        ],
        "highlights": [
          "从书架开始：导入 TXT/EPUB、借阅共享作品，选择蔷薇等十套阅读主题，带着日语振假名离线读。",
          "按需接入 Google AI Studio、Vertex AI Express、DeepSeek 或 OpenAI，创作分级故事；桌面还能独立写作、获取反馈与查看科学手记。",
          "把阅读留下来：高光备注、词汇句子收藏和本书笔记，支持阅读 PDF 与笔记 PDF；桌面与 Android 都能用。"
        ],
        "setupSteps": [
          {
            "title": "① 从一本书开始，不必先配 Key",
            "detail": "安装桌面 0.14.0 或 Android preview.13，导入 TXT/EPUB，或先体验离线示例。网页版也能本地阅读，但不收集模型 Key，也不提供 AI 生成。"
          },
          {
            "title": "② 需要创作时，再接入已有的 AI",
            "detail": "桌面进入「系统设置 → AI 服务」，Android 进入「创作 → AI 设置」。选择签发 Key 的服务，填写可用的模型 ID 后保存。连接测试与生成均可能产生 API 费用。"
          },
          {
            "title": "③ 选中文字，留下你的理解",
            "detail": "桌面拖选正文，Android 长按选择：添加高光与备注，或收藏词汇、句子。打开「本书笔记」整理收藏，也可新建整本书或某一章的笔记。"
          },
          {
            "title": "④ 选择适合复习的 PDF",
            "detail": "阅读 PDF 带完整正文、高光和章末编号备注；笔记 PDF 专注收藏与笔记，从笔记面板导出时沿用当前筛选与分组。Android 在系统打印窗口选择「保存为 PDF」，再选位置保存。"
          },
          {
            "title": "⑤ 升级时，把书库和设置留下",
            "detail": "先导出备份，保存草稿并等待任务结束，再覆盖替换应用，保留原数据目录。macOS 版采用 ad-hoc 签名、未经 Apple 公证；如被系统阻止，请参照仓库安装说明。"
          }
        ],
        "usageGuide": [
          {
            "badge": "01",
            "title": "把手头的书，放进蔷薇书房",
            "bullets": [
              "导入 TXT/EPUB 小说，或下载共享作品后离线阅读。保留正文与已有注音；不复刻原书图片和复杂排版。",
              "在十套纸纹、渐变主题中选择阅读底色，搭配八种翻页动效或关闭动效。调整字体、行距和宽度，夹上书签，接着上次的位置读。",
              "想读自己的故事时，选择英语 CEFR A2–C1 或日语 JLPT N5–N1、流派与篇章长度，先看试读和大纲，再逐章或连续保存。分级是学习目标，不是官方难度认证。"
            ]
          },
          {
            "badge": "02",
            "title": "带着假名读日文，把遗漏补上",
            "bullets": [
              "日语生成会要求标题和正文中的全部汉字提供注音；若有遗漏，每份试读或章节最多再补全一次。追加调用可能收费，覆盖完整也不代表读音一定正确。",
              "已有文章也能修补：桌面使用「补全当前篇章注音」，Android 在「目录与书签」中操作。仅在存在遗漏时提供修补入口；失败时保留有效正文和已有注音。",
              "阅读时可开关注音显示。桌面和平板通过导出、导入转移小说，进度暂不自动同步；Android 支持阅读与故事创作，写作评审和科学手记属于桌面功能。"
            ]
          },
          {
            "badge": "03",
            "title": "用手头的 Key，选择自己的模型",
            "bullets": [
              "支持 Google AI Studio、Vertex AI Express、DeepSeek、OpenAI 四类官方服务。各自独立保存 Key 与模型 ID，不跨服务复用密钥。",
              "可填写当前账户支持的模型 ID，并测试未保存的表单；测试与生成可能收费，服务不会自动切换。",
              "先看试读与大纲，再逐章或连续保存分级故事。英语 CEFR A2–C1、日语 JLPT N5–N1 是学习目标，不是官方难度认证。"
            ]
          },
          {
            "badge": "04",
            "title": "读完之后，再用自己的话写一段",
            "bullets": [
              "桌面写作区保存英日草稿、题目与资料，并提供语法、词汇、逻辑、流畅度四方面的定性反馈。",
              "参考修订稿可以另存为新草稿，保留原文；不把模型反馈当作考试分数或外部事实核验。",
              "24 个科学单元另有本地参考手记和写作练习。Android 支持阅读与故事创作，写作评审和科学手记属于桌面功能。"
            ]
          },
          {
            "badge": "05",
            "title": "在阅读中收藏，也为整本书写下想法",
            "bullets": [
              "在英文或日文正文中选取文字，选择高光、备注、收藏词汇或收藏句子。高光有四种颜色，可补充释义、感想与标签。",
              "「本书笔记」集中显示高光、词汇、句子与自由笔记。整本书的读后记和某一章的想法，都能独立保存、编辑和删除。",
              "按类型、标签、章节或当前起始页筛选，按章节或类型分组，搜索备注与引文，再一键回到原文。页码随窗口与排版变化，PDF 会重新分页。",
              "笔记仅保存在本机，随小说备份迁移，公开书池分享不包含私人批注。请妥善保存备份；文件默认不加密。"
            ]
          },
          {
            "badge": "06",
            "title": "一份继续阅读，一份专注复习",
            "bullets": [
              "阅读 PDF：完整章节、可见高光，以及章末编号备注，适合把书和自己的思考一起保存。",
              "笔记 PDF：集中查看收藏与笔记，从笔记面板导出时使用当前筛选和分组。两种导出均可选择保留日语振假名。",
              "PDF 中的批注是可见、固定的内容，不是可在 PDF 软件中继续编辑的注释对象。桌面选择保存位置；Android 需要在系统打印窗口完成「保存为 PDF」。"
            ]
          }
        ]
      }
    }
  },
  {
    id: 'fuci',
    category: 'language-reading',
    pinned: true,
    pinnedRank: 2,
    pinnedTag: 'recommended',
    feedbackToolOption: 'Fuci · 浮词',
    kind: 'desktop-app',
    span: 'standard',
    accent: 'ochre',
    stamp: 'No. 02',
    icon: '🫧',
    version: 'v1.4.5',
    platforms: ['macos', 'windows'],
    githubRepo: 'jayson-sheyue/fuci',
    githubUrl: 'https://github.com/jayson-sheyue/fuci',
    mediaGallery: [
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-fuci-slide1-en.png",
          "ja": "./assets/showcase/editorial-fuci-slide1-ja.png",
          "zh": "./assets/showcase/editorial-fuci-slide1-zh.png"
        },
        label: {
          en: 'I · English & Japanese Word Cards with Inflections & Furigana',
          ja: 'I · 活用形・ふりがな・音声付きの英日単語カード',
          zh: '壹 · 词形变化、日语振假名与真人语音单词卡片',
        },
      },
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-fuci-slide2-en.png",
          "ja": "./assets/showcase/editorial-fuci-slide2-ja.png",
          "zh": "./assets/showcase/editorial-fuci-slide2-zh.png"
        },
        label: {
          en: 'II · Context-Aware Sentence Phrasing & Trilingual UI',
          ja: 'II · 意味の切れ目で読み解く文カードと三言語UI',
          zh: '贰 · 按自然停顿切分意群的查句卡片与三语独立界面',
        },
      },
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-fuci-slide3-en.png",
          "ja": "./assets/showcase/editorial-fuci-slide3-ja.png",
          "zh": "./assets/showcase/editorial-fuci-slide3-zh.png"
        },
        label: {
          en: 'III · Double-Click to Collapse into Floating Orb, 7 Themes & 1-Min Setup',
          ja: 'III · ダブルクリックで半透明の玉に縮小・7色テーマ・1分設定',
          zh: '叁 · 双击放大镜缩成半透明悬浮球、7 款传统色主题与 1 分钟接入',
        },
      },
    ],
    downloads: {
      macos: [
        {
          label: 'macOS Apple Silicon (.dmg)',
          shortLabel: 'macOS .dmg',
          arch: 'arm64 · v1.4.5',
          url: 'https://github.com/jayson-sheyue/fuci/releases/download/v1.4.5/fuci-1.4.5-arm64.dmg',
        },
      ],
      windows: [
        {
          label: 'Windows Portable (.zip)',
          shortLabel: 'Windows .zip',
          arch: 'x64 · v1.4.5',
          url: 'https://github.com/jayson-sheyue/fuci/releases/download/v1.4.5/fuci-1.4.5-win-x64.zip',
        },
      ],
    },
    i18n: {
      en: {
        name: 'Fuci · 浮词',
        tagline: 'One word should not make you leave the page — an always-on-top floating dictionary & sentence phrasing companion that collapses into a translucent orb on double-click.',
        tags: ['macOS', 'Windows', 'Double-Click Orb', '⌘⇧Space', 'EN ↔ JA ↔ ZH'],
        highlights: [
          'Double-click the left magnifying glass to collapse the search bar into a tiny translucent floating orb (double-click orb to expand), or summon anywhere with ⌘⇧Space',
          'Smart Word vs. Sentence split: full inflections, furigana & audio for words; natural sense-group phrasing breakdown for sentences',
          'Two setup routes: 1-minute free Google AI Studio API key (Lite Mode) or Cloud Translation + Vertex AI + Cloud TTS (Full Mode)',
        ],
        setupSteps: [
          {
            title: '1 · Download for macOS or Windows',
            detail: 'Grab the macOS Apple Silicon .dmg or the portable Windows x64 .zip right from the card button.',
          },
          {
            title: '2 · 1-Minute API Key Setup',
            detail: 'Click ⚙ Settings → Lookup Account, and paste a free Gemini API key from Google AI Studio.',
          },
          {
            title: '3 · Double-Click to Orb or ⌘⇧Space',
            detail: 'Double-click the left magnifying glass to shrink into a floating orb (double-click orb to expand), or press ⌘⇧Space anywhere.',
          },
        ],
        usageGuide: [
          {
            badge: 'HOW TO USE 01',
            title: 'Double-Click into a Floating Orb or Press ⌘⇧Space Without Leaving Your Page',
            bullets: [
              'Double-click to shrink into an orb: Double-click the magnifying glass on the left of the search bar to collapse it into a tiny translucent orb; double-click the orb to expand it back (or press ⌘⇧Space / Esc).',
              'Cycle 6 language directions: Click the direction pill (EN→ZH, JA→ZH, EN→JA, etc.) on the left of the search bar to switch source and target languages.',
              'Rich word cards: See phonetics / Japanese Furigana, verb/adjective inflections, core meanings, and click 🔊 to hear spoken example sentences.',
            ],
          },
          {
            badge: 'HOW TO USE 02',
            title: 'Paste Long Sentences for Automatic Sense-Group Phrasing',
            bullets: [
              'Auto word vs. sentence split: Type a single word for a dictionary card, or paste a whole sentence to automatically trigger a phrasing card.',
              'Slash-segmented reading: Long English and Japanese sentences are split by "/" at natural pauses with aligned translations below each chunk.',
              'Instant local cache: Your last 400 lookups are cached locally on disk — re-checking a word or sentence is instant and uses zero tokens.',
            ],
          },
          {
            badge: 'HOW TO USE 03',
            title: 'Toggle Search Bar ↔ Floating Orb, Pick 7 Translucent Themes & 1-Minute Setup',
            bullets: [
              'Bar ↔ Floating Orb & 7 translucent themes: Double-click the left magnifier to toggle between search bar and floating orb, and switch across 7 traditional glass themes (Sky, Bamboo, Vermilion, etc.) in ⚙ Settings.',
              'AI Studio Lite Mode (Recommended): Just paste one free Gemini API key in "Lookup Account" — no credit card or gcloud CLI needed.',
              'GCP Full Mode (Optional): Connect Cloud Translation + Vertex AI + Cloud TTS for ultra-low latency and studio neural voices.',
            ],
          },
        ],
      },
      ja: {
        name: 'Fuci · 浮詞（フシ）',
        tagline: '一つの単語のために、読んでいるページを離れたくない —— ダブルクリックで半透明の小さな玉に縮まる macOS & Windows 常駐フローティング辞書・文節リーディング相棒。',
        tags: ['macOS', 'Windows', 'ダブルクリックで玉に縮小', '⌘⇧Space', '日↔英↔中'],
        highlights: [
          '検索枠左の虫眼鏡をダブルクリックすると半透明の小さな玉に縮小して画面の隅に待機（玉をダブルクリックで再展開）。⌘⇧Space でもいつでも呼び出せます',
          '単語と文を自動判別：単語は活用形・ふりがな・発音付きカード、長文は自然な意味の切れ目ごとに分解表示',
          '1分で完了する Google AI Studio キー（軽量モード）と GCP フルモードの両対応、直近400件をローカル高速キャッシュ',
        ],
        setupSteps: [
          {
            title: '1 · Mac (.dmg) / Win (.zip) を取得',
            detail: 'macOS 版（.dmg）または Windows ポータブル版（.zip）をダウンロードして起動します。',
          },
          {
            title: '2 · 1分でキーを設定',
            detail: '検索枠右側の「⚙ 設定 → 検索アカウント」を開き、Google AI Studio の無料 Gemini キーを貼り付けます。',
          },
          {
            title: '3 · ダブルクリックで玉に縮小 / ⌘⇧Space',
            detail: '左の虫眼鏡をダブルクリックすると小さな半透明の玉に縮まり、玉をダブルクリックすると元の検索枠に戻ります（⌘⇧Space でも呼び出し可能）。',
          },
        ],
        usageGuide: [
          {
            badge: '使い方 01',
            title: 'ダブルクリックで小さな玉に縮小・⌘⇧Space でページを離れず即検索',
            bullets: [
              'ダブルクリックで半透明の玉に縮小：検索枠左側の虫眼鏡をダブルクリックすると小さな玉に縮まって邪魔にならず、玉をダブルクリックすると再展開します（⌘⇧Space / Esc キーも対応）。',
              '6つの翻訳方向をワンクリック切替：検索枠左側の言語カプセル（英→中、日→中、英→日など）をクリックして翻訳方向を切り替えられます。',
              '活用形・ふりがな・音声付き：発音記号や漢字のふりがな、動詞・形容詞の活用形が一覧表示され、🔊 ボタンで例文音声も聴けます。',
            ],
          },
          {
            badge: '使い方 02',
            title: '長い文をそのまま貼り付けて、自然な意味の切れ目で読み解く',
            bullets: [
              '単語と長文を自動判別：1語なら「単語カード」、長い文を貼り付けると自動的に「文節リーディングカード」に切り替わります。',
              'スラッシュ（/）で文節分割：複雑な英文や日本語文を自然なポーズごとに「/」で区切り、塊ごとの意味を対照できます。',
              '直近400件をローカルキャッシュ：一度調べた単語や文は端末内に自動保存され、再検索時は待ち時間ゼロで開きます。',
            ],
          },
          {
            badge: '使い方 03',
            title: '検索枠⇔浮遊ボール切り替え・7色の半透明テーマ・1分設定',
            bullets: [
              '検索枠⇔小さな玉＆7つの伝統色テーマ：虫眼鏡のダブルクリックでいつでも小さな玉に縮小でき、「⚙ 設定」から晴空・青竹・朱砂・藤紫・琥珀・海棠・夜色の7テーマを切り替えられます。',
              '軽量モード（初心者おすすめ）：Google AI Studio の無料 Gemini キーを1つ貼り付けるだけで、1分ですぐ使い始められます。',
              'GCPフルモード（上級者向け）：Cloud Translation + Vertex AI + Cloud TTS を連携し、さらに高速な応答と高音質音声を利用することも可能です。',
            ],
          },
        ],
      },
      zh: {
        name: 'Fuci · 浮词',
        tagline: '查一个词，不该离开正在读的这一页 —— 双击可缩成半透明悬浮小球的 macOS 与 Windows 常驻桌面词典与断句伴侣。',
        tags: ['macOS', 'Windows', '双击缩成悬浮球', '⌘⇧Space', '中日英互译'],
        highlights: [
          '双击搜索框左侧放大镜即可压缩成一颗半透明悬浮小球安静停在桌面角落，双击小球再次展开；也可在任意全屏应用里按 ⌘⇧Space 随时呼出',
          '单词与句子自动分流：查单词给足音标/振假名、词形变化与例句朗读；查长句按自然停顿切开意群，一眼看清断句逻辑',
          '支持 1 分钟零门槛 AI Studio 轻量模式（仅需粘贴一个免费 Gemini Key）与 GCP 满血模式，最近 400 条查词本机秒开缓存',
        ],
        setupSteps: [
          {
            title: '① 下载并打开软件',
            detail: 'macOS 下载 .dmg 拖入应用程序；Windows 下载 .zip 解压后直接双击 浮词.exe 运行。',
          },
          {
            title: '② 1 分钟填好免费 Key',
            detail: '点搜索框右侧齿轮 ⚙ →「查词账号」，粘贴你在 Google AI Studio 免费创建的 Gemini API Key。',
          },
          {
            title: '③ 双击缩成小球 / ⌘⇧Space 呼出',
            detail: '双击搜索框左侧放大镜即可缩成一颗不挡字的半透明悬浮球，双击小球再展开；也可按 ⌘⇧Space 随时呼出。',
          },
        ],
        usageGuide: [
          {
            badge: '用法 01',
            title: '双击放大镜缩成桌面悬浮小球，或按 ⌘⇧Space 不切窗秒查生词',
            bullets: [
              '双击压缩成半透明小球：双击搜索框左侧的放大镜，它就会收成一颗半透明小球安静停在桌面角落，完全不挡阅读视线；需要查词时双击小球即可重新展开（也支持按 ⌘⇧Space 呼出、Esc 收起）。',
              '六个翻译方向秒切：点击搜索框左侧的语言胶囊（英→中、日→中、英→日等），一键循环切换互译方向。',
              '音标、振假名与词形全给齐：自动标出英语音标或日语汉字振假名、过去式/分词变化，点击小喇叭 🔊 即可听原声例句。',
            ],
          },
          {
            badge: '用法 02',
            title: '遇到读不懂的长难句，整句粘贴直接看「意群断句」',
            bullets: [
              '查词与查句自动分流：不用手动切换模式——输入单个词显示「词典卡」，粘贴一整句话会自动展开「长句断句卡」。',
              '按自然停顿斜杠切分：用「/」把长句切成符合阅读节奏的小意群，每一小块下方配对应释义，一眼看清句子主干。',
              '400 条本机秒开缓存：最近查过的单词和句子自动保存在本地，反复回看零延迟、不重复消耗额度。',
            ],
          },
          {
            badge: '用法 03',
            title: '搜索框与悬浮球自由切换、7 款半透明传统色主题与 1 分钟接入',
            bullets: [
              '双击切换悬浮球 + 7 款传统色毛玻璃：如左上方示意图，双击放大镜即可在「搜索条 ↔ 悬浮小球」间自由切换；点「⚙ 设置」还可换晴空、青竹、朱砂、藤紫、琥珀、海棠、夜色 7 款皮肤。',
              'AI Studio 轻量模式（最省心）：只需在「查词账号」里粘贴一个 Google AI Studio 免费 Key，免绑卡、免装命令行。',
              'GCP 满血模式（进阶可选）：也支持接入 Google Cloud Translation + Vertex AI + Cloud TTS，获得极速响应与高拟真语音。',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'diyfm',
    category: 'language-reading',
    pinned: true,
    pinnedRank: 3,
    pinnedTag: 'latest',
    feedbackToolOption: 'DIYFM · 来信电台',
    kind: 'desktop-app',
    span: 'standard',
    accent: 'gold',
    stamp: 'No. 03',
    icon: '📻',
    version: 'v2.7.1',
    platforms: [
      'macos',
      'android',
      'web'
    ],
    githubRepo: 'jayson-sheyue/DIYFM',
    githubUrl: 'https://github.com/jayson-sheyue/DIYFM',
    webPreviewUrl: 'https://jayson-sheyue.github.io/DIYFM/',
    mediaGallery: [
      {
        type: 'image',
        src: {
          en: './assets/showcase/diyfm-271-overview-slide1-en.png',
          ja: './assets/showcase/diyfm-271-overview-slide1-ja.png',
          zh: './assets/showcase/diyfm-271-overview-slide1-zh.png'
        },
        label: {
          en: '01 · Listen to a sample without a key',
          ja: '01 · キーなしでサンプルのお便りを聴く',
          zh: '01 · 免 Key，先听一封样例来信'
        }
      },
      {
        type: 'image',
        src: {
          en: './assets/showcase/diyfm-271-overview-slide2-en.png',
          ja: './assets/showcase/diyfm-271-overview-slide2-ja.png',
          zh: './assets/showcase/diyfm-271-overview-slide2-zh.png'
        },
        label: {
          en: '02 · Phone library and full-screen player',
          ja: '02 · スマホのライブラリと全画面プレーヤー',
          zh: '02 · 手机节目库与全屏播放器'
        }
      },
      {
        type: 'image',
        src: {
          en: './assets/showcase/diyfm-271-overview-slide3-en.png',
          ja: './assets/showcase/diyfm-271-overview-slide3-ja.png',
          zh: './assets/showcase/diyfm-271-overview-slide3-zh.png'
        },
        label: {
          en: '03 · Follow the transcript and keep listening',
          ja: '03 · 台本を追い、縮小しても聴き続ける',
          zh: '03 · 逐句跟随，收起后继续听'
        }
      },
      {
        type: 'image',
        src: {
          en: './assets/showcase/diyfm-271-overview-slide4-en.png',
          ja: './assets/showcase/diyfm-271-overview-slide4-ja.png',
          zh: './assets/showcase/diyfm-271-overview-slide4-zh.png'
        },
        label: {
          en: '04 · Create a series around your own theme',
          ja: '04 · 自分のテーマで番組を作る',
          zh: '04 · 用自己的主题开设栏目'
        }
      },
      {
        type: 'image',
        src: {
          en: './assets/showcase/diyfm-271-overview-slide5-en.png',
          ja: './assets/showcase/diyfm-271-overview-slide5-ja.png',
          zh: './assets/showcase/diyfm-271-overview-slide5-zh.png'
        },
        label: {
          en: '05 · Choose two voices and a music scene',
          ja: '05 · 二人の声と音楽シーンを選ぶ',
          zh: '05 · 选择双主播和底乐场景'
        }
      },
      {
        type: 'image',
        src: {
          en: './assets/showcase/diyfm-271-overview-slide6-en.png',
          ja: './assets/showcase/diyfm-271-overview-slide6-ja.png',
          zh: './assets/showcase/diyfm-271-overview-slide6-zh.png'
        },
        label: {
          en: '06 · Discover and save curated channels',
          ja: '06 · おすすめ番組を見つけて保存',
          zh: '06 · 从精选发现并收藏频道'
        }
      },
      {
        type: 'image',
        src: {
          en: './assets/showcase/diyfm-271-overview-slide7-en.png',
          ja: './assets/showcase/diyfm-271-overview-slide7-ja.png',
          zh: './assets/showcase/diyfm-271-overview-slide7-zh.png'
        },
        label: {
          en: '07 · Select episodes and save a sharing ZIP',
          ja: '07 · 各回を選んで共有ZIPを保存',
          zh: '07 · 选择成片，保存频道分享包'
        }
      },
      {
        type: 'image',
        src: {
          en: './assets/showcase/diyfm-271-overview-slide8-en.png',
          ja: './assets/showcase/diyfm-271-overview-slide8-ja.png',
          zh: './assets/showcase/diyfm-271-overview-slide8-zh.png'
        },
        label: {
          en: '08 · Interface language, your key and library backups',
          ja: '08 · 表示言語・自分のキー・全体バックアップ',
          zh: '08 · 界面语言、自己的 Key 与整库备份'
        }
      }
    ],
    downloads: {
      macos: [
        {
          label: 'macOS Universal (.dmg)',
          shortLabel: 'macOS .dmg',
          arch: 'Universal · v2.7.1',
          url: 'https://github.com/jayson-sheyue/DIYFM/releases/download/v2.7.1/DIYFM-2.7.1-mac-universal.dmg'
        },
        {
          label: 'macOS Universal Archive (.zip)',
          shortLabel: 'macOS .zip',
          arch: 'Universal · v2.7.1',
          url: 'https://github.com/jayson-sheyue/DIYFM/releases/download/v2.7.1/DIYFM-2.7.1-mac-universal.zip'
        }
      ],
      android: [
        {
          label: 'Android Client (.apk)',
          shortLabel: 'Android .apk',
          arch: 'Android 8+ · v2.7.1',
          url: 'https://github.com/jayson-sheyue/DIYFM/releases/download/v2.7.1/DIYFM-2.7.1-android.apk'
        }
      ]
    },
    i18n: {
      en: {
        name: 'DIYFM · 来信电台 (Letter Radio)',
        tagline: 'Two hosts, one fictional letter, another language. Try English or Japanese radio without a key, create a series around your interests, and take the episodes and transcripts with you.',
        tags: [
          'English / Japanese radio',
          'Listen without a key',
          'Read along & keep playing',
          'Mac · Android · Web'
        ],
        highlights: [
          'Listen first: samples and curated channels need no account or key. Save a channel locally; Mac and Android bundle samples for offline listening',
          'Make it yours: choose a theme, listening language, level, about 3 / 5 / 10 / 15 minutes, two host voices and optional background music',
          'Keep listening and keep a copy: full and mini phone players, estimated sentence following, speed and repeat controls, MP3, channel ZIPs and library backups'
        ],
        setupSteps: [
          {
            title: '1 · Listen before setting anything up',
            detail: 'Open the website or install the macOS 13+ Universal app / Android 8+ APK. Choose English or Japanese on Home; phones start at Library → Listen to a sample letter. No account or key needed.'
          },
          {
            title: '2 · Keep a channel in your pocket',
            detail: 'Preview a channel in Discover, then Add to library. Select an episode on your phone, open the transcript for the current sentence, or minimize the player and keep browsing.'
          },
          {
            title: '3 · Bring a key when you want to create',
            detail: 'Enable your own Gemini key in Settings → Production & previews, then create a series. Production and uncached voice/music previews call models and may incur charges. The key stays in page memory and clears on refresh or exit.'
          }
        ],
        usageGuide: [
          {
            badge: 'LISTEN 01',
            title: 'Start with a ready-made letter',
            bullets: [
              'Samples and curated channels play without a key. Two hosts discuss a fictional letter in English or Japanese, without recording, speaking drills, quizzes or check-ins.',
              'Mac and Android bundle samples. Saved finished episodes replay offline; the website needs internet on its first load. Each device and browser keeps a separate library.',
              'AI-generated wording and pronunciation can be imperfect. This is everyday listening material, not an individually reviewed exam-preparation course.'
            ]
          },
          {
            badge: 'PHONE 02',
            title: 'Your library and full-screen player',
            bullets: [
              'Go from Library to a series and an episode, then open the full-screen player. Pause, seek, skip 15 seconds, change episodes, adjust speed or choose repeat and channel playback.',
              'Minimize to keep the phone player visible while browsing Library, Discover or Settings. Android Back closes the current layer first. Voice and music previews still play once.'
            ]
          },
          {
            badge: 'TRANSCRIPT 03',
            title: 'Follow each sentence and keep listening',
            bullets: [
              'Open Transcript for the estimated current sentence. Scrolling or selecting text pauses automatic following; Back to current sentence restores it. Sentence positions may be slightly off.',
              'Pausing or seeking also updates the current sentence. Version 2.7.1 fixes missing highlights in some older transcripts; sentence positions remain estimates.'
            ]
          },
          {
            badge: 'SERIES 04',
            title: 'Turn your interests into a recurring series',
            bullets: [
              'Name the series, choose everyday stories, love and friendship, workplace stories, random or a custom theme, then explicitly select English/Japanese, difficulty and length.',
              'Series preferences are fixed after creation. Make the next episode to reuse them, or create another series to change them. From 2.7.1, new episode titles and summaries follow the listening language, independently of the interface.',
              'Messages shows progress and failure details. Keep the page open and Android in the foreground during production. Failed attempts do not consume episode numbers; a music-only failure keeps the voice track.'
            ]
          },
          {
            badge: 'SOUND 05',
            title: 'Two voices and the right background music',
            bullets: [
              'Choose the two host voices separately. Use no music, a preset or up to 240 characters describing a mood or scene. Custom BGM is refined into an instrumental prompt before Lyria generation; previews may also incur charges.',
              'The same model, voice and language reuse voice previews for seven days. Reopening a saved episode does not produce it again; Regenerate explicitly makes another request.'
            ]
          },
          {
            badge: 'DISCOVER 06',
            title: 'Find a channel and save it locally',
            bullets: [
              'Filter, preview and save curated channels without a key. The app does not automatically upload your episodes.',
              'A maintainer reviews directory submissions. Later approved snapshots replace the directory entry; downloaded local copies do not update automatically. Imported channels missing a production theme can complete that setup once before continuing.'
            ]
          },
          {
            badge: 'SHARE 07',
            title: 'MP3 and sharing ZIPs serve different purposes',
            bullets: [
              'Download MP3 for the finished audio and its existing BGM mix, without another generation call. An MP3 cannot restore the full library.',
              'A channel ZIP includes finished episodes, transcripts and public credits. Recipients preview before importing and listen without a key; keys, private wishes and production intermediates are excluded. A submission ZIP compresses a listening copy below 25MB while preserving local originals. Compressed packages need 2.6.3+; sharing remains limited to 50 episodes / 100 MiB.'
            ]
          },
          {
            badge: 'BACKUP 08',
            title: 'Your key and your library',
            bullets: [
              'Interface and listening languages are separate. Ordinary model settings stay on this device; the key remains in page memory, clears on refresh or exit, and is excluded from channel ZIPs and backups.',
              'Before moving devices, use Settings → Export backup. Full backups contain ordinary settings and production materials, but no key. Save one before clearing app data or uninstalling, and keep private backups private.',
              'The Mac Universal build targets macOS 13+ and is not Apple notarized; physical Intel hardware remains untested. Android 8+ needs a recent System WebView. Follow the system installer without disabling security protections.'
            ]
          }
        ]
      },
      ja: {
        name: 'DIYFM · お便りラジオ (Letter Radio)',
        tagline: '二人のホスト、一通の架空のお便り。まずはキーなしで英語・日本語のラジオを聴き、好きなテーマで自分の番組に。音声と台本を手元に残せます。',
        tags: [
          '英語／日本語の2人ラジオ',
          'キーなしで試聴',
          '台本の追従と連続再生',
          'Mac · Android · Web'
        ],
        highlights: [
          'まず聴く：登録やキーなしでサンプルと公開番組を試聴。気に入った番組を保存し、Mac／Androidの内蔵サンプルはオフラインでも再生',
          '自分の番組に：テーマ、聴く言語、難易度、約3／5／10／15分、二人の声と任意のBGMを選択',
          '聴き続けて、手元に残す：全画面とミニプレーヤー、推定の文ハイライト、倍速・リピート、MP3・番組ZIP・ライブラリのバックアップ'
        ],
        setupSteps: [
          {
            title: '1 · 設定の前にサンプルを聴く',
            detail: 'Webを開くか、macOS 13+ Universal版／Android 8+ APKをインストール。ホームで英語・日本語を選びます。スマホは「ライブラリ → サンプルのお便りを聴く」から。登録やキーは不要です。'
          },
          {
            title: '2 · 気に入った番組を持ち歩く',
            detail: '「見つける」でプレビューし、「ライブラリに追加」。スマホで各回を選び、台本で現在の文を確認したり、プレーヤーを縮小して探し続けたりできます。'
          },
          {
            title: '3 · 制作したい時に自分のキーを使う',
            detail: '設定の「制作と試聴」で自分のGeminiキーを有効化し、番組を作成。制作や未保存の声・音楽の試聴はモデルを呼び出すため、課金される場合があります。キーはページのメモリだけに置き、更新・終了で消去します。'
          }
        ],
        usageGuide: [
          {
            badge: '聴く 01',
            title: '完成したお便りから始める',
            bullets: [
              'サンプルと公開番組はキーなしで聴けます。二人のホストが英語または日本語で架空のお便りを語り、録音、音読、問題や連続利用の記録は求めません。',
              'Mac／Androidはサンプルを内蔵し、保存した完成音源はオフライン再生できます。Webの初回読み込みには通信が必要。端末・ブラウザごとにライブラリは独立しています。',
              'AIによる表現や発音には不自然さが残ることがあります。日常のリスニング向けで、一篇ずつ人が校正した試験対策教材ではありません。'
            ]
          },
          {
            badge: 'スマホ 02',
            title: 'ライブラリと全画面プレーヤー',
            bullets: [
              'ライブラリから番組と各回を選び、全画面プレーヤーへ。停止・シーク・15秒送り戻し・前後の回・倍速・リピート・番組内連続再生を操作できます。',
              '縮小するとミニプレーヤーを残し、ライブラリ・「見つける」・設定を見ながら完成音源を再生できます。Androidの戻る操作は現在の階層を先に閉じ、声やBGMの試聴は1回だけ再生します。'
            ]
          },
          {
            badge: '台本 03',
            title: '一文ずつ追い、縮小しても聴き続ける',
            bullets: [
              '「台本」を開くと推定の現在文をハイライト。手動スクロールや文字選択で追従が止まり、「再生中の文へ」で再開します。文の位置には多少のずれがあります。',
              '一時停止や再生位置の変更でも現在の文を更新します。2.7.1では一部の古い台本でハイライトが出ない問題を修正しましたが、文の位置は推定です。'
            ]
          },
          {
            badge: '番組 04',
            title: '好きな題材を続けて聴ける番組に',
            bullets: [
              '番組名と、日常・恋愛と友情・仕事・ランダム・自由テーマを選び、英語／日本語、難易度、長さを明示します。',
              '開設後の設定は固定です。「次の回を制作」で続け、変更したい時は別番組を作ります。2.7.1以降、新しい回のタイトルと概要は表示言語に関係なく、番組の聴く言語に従います。',
              '進行と失敗の詳細は「メッセージ」に表示。制作中はページを開いたまま、Androidは前面を保ちます。失敗した試行は話数に含めず、BGMだけ失敗した場合は会話音声を残します。'
            ]
          },
          {
            badge: '音 05',
            title: '二人の声に、ぴったりのBGMを',
            bullets: [
              '二人の声を別々に選び、音楽なし・プリセット・240文字までの自由な音楽シーンを指定。自由BGMは器楽用のプロンプトに整えてからLyriaで生成します。試聴も課金対象になり得ます。',
              '同じモデル・声・言語の試聴は7日間再利用します。保存した番組を開き直しても再制作せず、「再生成」を選んだ時に新しいリクエストを送ります。'
            ]
          },
          {
            badge: '見つける 06',
            title: '気に入った番組を手元に保存',
            bullets: [
              '聴く言語で絞り、キーなしで公開番組をプレビューして保存。自分の番組が自動的にアップロードされることはありません。',
              '公開番組は管理者が確認して掲載します。新しい版は一覧のスナップショットを置き換えますが、端末の保存済み番組は自動更新しません。取り込んだ番組に制作テーマがない時は、一度だけ補って続けられます。'
            ]
          },
          {
            badge: '共有 07',
            title: 'MP3と共有ZIPを使い分ける',
            bullets: [
              'MP3は既存BGM込みの完成音源を保存し、再生成しません。MP3だけではライブラリ全体を復元できません。',
              '番組ZIPは完成音声・台本・公開クレジットを含み、受け手は確認して取り込み、キーなしで聴けます。キー、私的な希望や制作途中の素材は含みません。投稿用ZIPは元音声を保ったまま25MB未満の聴取用コピーに圧縮。圧縮版の取り込みは2.6.3以降、共有全体は50回／100 MiBまでです。'
            ]
          },
          {
            badge: '保存 08',
            title: '自分のキー、自分のライブラリ',
            bullets: [
              '表示言語と聴く言語は別々です。通常のモデル設定は端末に保存し、キーはページのメモリだけに置き、更新・終了で消去。共有ZIPやバックアップには含みません。',
              '端末を移る前に「設定 → バックアップを出力」。通常設定と制作素材も含みますが、キーは含みません。データ消去・アンインストール前に保存し、私的なバックアップは公開しないでください。',
              'Mac Universal版はmacOS 13+向けで、Apple公証は未完了、Intel実機は未検証です。Android 8+は新しいSystem WebViewが必要。システムの保護を無効化せず案内に従って導入します。'
            ]
          }
        ]
      },
      zh: {
        name: 'DIYFM · 来信电台 (Letter Radio)',
        tagline: '通勤、做家务时，听两位主持聊一封来信。先免 Key 试听英语或日语样例，再按自己的主题制作电台；边听边看台本，把喜欢的节目带走。',
        tags: [
          '英语／日语双主播',
          '免 Key 先听',
          '逐句跟随与连播',
          'Mac · Android · Web'
        ],
        highlights: [
          '先听再决定：样例与精选无需账号或 Key，喜欢的频道可加入本地；Mac、Android 内置样例可离线试听',
          '按兴趣做电台：主题、目标语言、难度、约 3／5／10／15 分钟，搭配两位主持的声音和可选底乐',
          '听得下去，也带得走：手机全屏与迷你播放器、估算逐句跟随、倍速和连播；支持 MP3、频道 ZIP 与整库备份'
        ],
        setupSteps: [
          {
            title: '① 打开就能先听',
            detail: '打开网页版，或安装 macOS 13+ 通用版／Android 8+ APK。首页选择英语或日语；手机从「节目库 → 先听一封样例来信」进入。无需注册或填写 Key。'
          },
          {
            title: '② 收藏一档自己的随身电台',
            detail: '在「精选」预览频道，再「加入本地」。手机点选单集开始播放；展开台本看当前句，收起播放器后可继续浏览节目库。'
          },
          {
            title: '③ 想制作时，再启用自己的 Key',
            detail: '在「设置 → 制作与试听」启用自己的 Gemini Key，再「开设栏目」。制作及未缓存的声音／音乐试听会调用模型，可能计费；Key 只在本页内存，刷新或退出后清除。'
          }
        ],
        usageGuide: [
          {
            badge: '收听 01',
            title: '从一封现成来信开始',
            bullets: [
              '样例和精选频道都可以免 Key 收听。节目是两位主持围绕虚构来信展开的英语或日语对话，不要求录音、跟读、做题或打卡。',
              'Mac／Android 内置样例；保存到本地的成片可离线重播。网页第一次载入需联网，不同设备和浏览器的节目库各自独立。',
              'AI 合成的表达与发音可能不够自然，适合日常泛听；不是经过逐篇人工校对的考试教材。'
            ]
          },
          {
            badge: '随身 02',
            title: '手机节目库与全屏播放器',
            bullets: [
              '手机从节目库进入栏目，选集后展开全屏播放器；可暂停、拖动进度、前后跳 15 秒、切换单集，以及调整倍速和循环模式。',
              '收起后保留迷你播放条，手机切换节目库、精选和设置时已保存成片继续播放；Android 返回键先关闭当前层级。声音／底乐试听仍只播放一次。'
            ]
          },
          {
            badge: '台本 03',
            title: '逐句跟随，收起后继续听',
            bullets: [
              '打开「台本」查看估算的当前句。手动滚动、选词会暂停自动跟随，点「回到当前句」恢复；高亮位置可能略有偏差。',
              '暂停或拖动播放进度时，当前句也会更新；2.7.1 修复了部分旧台本没有高亮的问题，句子位置仍为估算。'
            ]
          },
          {
            badge: '栏目 04',
            title: '把自己的题材，做成固定栏目',
            bullets: [
              '先填栏目名称，选生活趣事、恋爱与友情、职场见闻、随机或自定义主题，再明确选择英语／日语、难度和时长。',
              '栏目设定开设后固定，后续点「制作新一期」沿用；想换主题、语言或声音就另开栏目。2.7.1 起，新一期标题和简介跟随栏目目标语言，不受界面语言影响。',
              '进度和失败详情都在「消息」。制作时保持网页打开、Android 保持前台；失败记录不占期号，底乐单独失败会保留纯人声成片。'
            ]
          },
          {
            badge: '声音 05',
            title: '两位主持，配上合适的底乐',
            bullets: [
              '双主播声线可分别选择，底乐可关闭、使用预设，或输入最多 240 字的场景关键词。自定义底乐会先整理器乐提示词，再由 Lyria 生成；试听也可能计费。',
              '同一模型、声线和语言会复用 7 天内的试听。再次查看已保存节目不会重新制作；点重新生成才会再次请求服务。'
            ]
          },
          {
            badge: '精选 06',
            title: '发现频道，加入自己的本地电台',
            bullets: [
              '在精选里按语言筛选、预览并加入本地，不需要 Key，也不会自动上传你的节目。',
              '精选由维护者审核上架。相同栏目更新后，目录会替换旧快照；已下载到本机的版本不会自动更新。导入频道若缺制作主题，可以先补一次设定再继续制作。'
            ]
          },
          {
            badge: '分享 07',
            title: 'MP3 与分享 ZIP，各有用途',
            bullets: [
              '只想留音频就下载 MP3：保留已有底乐混音，不重新生成；MP3 无法还原整个节目库。',
              '分享频道 ZIP 包含成片、台本与公开署名，接收方先预览再导入，免 Key 收听；不包含 Key、私人愿望和制作中间材料。投稿可另存一个小于 25MB 的压缩 ZIP，本地原音频保留；压缩版需 2.6.3+，分享总上限为 50 集／100 MiB。'
            ]
          },
          {
            badge: '备份 08',
            title: '自己的 Key，自己的节目库',
            bullets: [
              '界面语言与收听语言分开。普通模型设置会保存在当前设备；Key 只在本页内存，刷新或退出后清除，不会进入分享包或备份。',
              '换设备前到「设置 → 导出备份」。整库备份含普通设置与制作材料，不含 Key；清理应用数据或卸载前先保存，私人备份不要直接公开。',
              'Mac 通用包适用于 macOS 13+，当前未完成 Apple 公证，Intel 实机尚未验证；Android 8+ 需要较新的 System WebView。按系统提示安装，不必关闭系统安全保护。'
            ]
          }
        ]
      }
    }
  },

  {
    id: 'pintool',
    category: 'desktop-efficiency',
    pinned: false,
    pinnedRank: 6,
    pinnedTag: '',
    feedbackToolOption: 'PinTool · 钉图',
    kind: 'desktop-app',
    span: 'standard',
    accent: 'sage',
    stamp: 'No. 04',
    icon: '📌',
    version: 'v0.1.2',
    platforms: ['macos'],
    githubRepo: 'jayson-sheyue/PinTool',
    githubUrl: 'https://github.com/jayson-sheyue/PinTool',
    mediaGallery: [
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-pintool-slide1-en.png",
          "ja": "./assets/showcase/editorial-pintool-slide1-ja.png",
          "zh": "./assets/showcase/editorial-pintool-slide1-zh.png"
        },
        label: {
          en: 'I · Pin Any Screen Region Always-on-Top Without Switching Windows',
          ja: 'I · 画面の一部を最前面にピン留め、ウィンドウ切り替え不要で対照',
          zh: '壹 · 把画面钉在所有窗口最前面，对照参考免来回切窗',
        },
      },
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-pintool-slide2-en.png",
          "ja": "./assets/showcase/editorial-pintool-slide2-ja.png",
          "zh": "./assets/showcase/editorial-pintool-slide2-zh.png"
        },
        label: {
          en: 'II · Text-Aligned Manual-Scroll Long Screenshot (⌃⌥S)',
          ja: 'II · 文字揃え対応のスクロール長尺スクリーンショット（⌃⌥S）',
          zh: '贰 · 边滚边接长截图（⌃⌥S 按文字对齐拼接，左侧实时变长）',
        },
      },
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-pintool-slide3-en.png",
          "ja": "./assets/showcase/editorial-pintool-slide3-ja.png",
          "zh": "./assets/showcase/editorial-pintool-slide3-zh.png"
        },
        label: {
          en: 'III · Minimal Region Overlay (⌃⌥A), Cursor Zoom & Memory-Only Privacy',
          ja: 'III · 最小限の選択オーバーレイ（⌃⌥A）・カーソル拡大・メモリ完結',
          zh: '叁 · 极简框选（⌃⌥A）、按光标滚轮缩放、⌘C 拷贝与纯内存零落盘',
        },
      },
    ],
    downloads: {
      macos: [
        {
          label: 'macOS Apple Silicon (.dmg)',
          shortLabel: 'macOS .dmg',
          arch: 'arm64 · macOS 15+ · v0.1.2',
          url: 'https://github.com/jayson-sheyue/PinTool/releases/download/v0.1.2/PinTool-0.1.2-arm64.dmg',
        },
      ],
    },
    i18n: {
      en: {
        name: 'PinTool · 钉图',
        tagline: 'Pin any screen region or scrolling long capture above all windows — a single-purpose macOS menu bar utility for side-by-side reference without window switching.',
        tags: ['macOS 15+', 'Apple Silicon', '⌃⌥A Pin', '⌃⌥S Long Capture'],
        highlights: [
          'Do one thing well: press ⌃⌥A to select & pin a region above every window across desktops, or press ⌃⌥S to stitch a scrolling long capture at your own pace',
          'Text-aligned long stitching & cursor-anchored zoom: scroll or pinch to zoom on any pinned card, Option-drag to pan, or press ⌘C to copy directly to clipboard',
          '100% memory-only & zero bloat: no annotations, no history files written to disk, no cloud uploads — everything vanishes cleanly when closed',
        ],
        setupSteps: [
          {
            title: '1 · Install .dmg (Apple Silicon, macOS 15+)',
            detail: 'Drag PinTool to Applications. On first launch, allow it in System Settings → Privacy & Security → Open Anyway.',
          },
          {
            title: '2 · Enable Screen Recording Once',
            detail: 'Click the menu bar pushpin icon 📌 → Open Settings, enable Screen Recording for PinTool, and click "Reopen PinTool".',
          },
          {
            title: '3 · Two Shortcuts: ⌃⌥A & ⌃⌥S',
            detail: 'Press ⌃⌥A to pin any screen region on top; press ⌃⌥S to stitch a scrolling long capture at your own pace.',
          },
        ],
        usageGuide: [
          {
            badge: 'HOW TO USE 01',
            title: 'Press ⌃⌥A to Pin Any Screen Region Above All Windows',
            bullets: [
              'Drag & pin instantly: Press ⌃⌥A (Ctrl+Opt+A) to frame a table, error log, or design spec — release the mouse and it floats above every window.',
              'Side-by-side without Cmd+Tab: Pinned cards follow you across spaces and you can pin multiple cards at once while typing in another window.',
              'Close with zero trace: Click the top-right × when done — everything stays in RAM and never clutters your Desktop with screenshot files.',
            ],
          },
          {
            badge: 'HOW TO USE 02',
            title: 'Press ⌃⌥S to Stitch a Scrolling Long Capture at Your Own Pace',
            bullets: [
              'Frame the scrollable area: Press ⌃⌥S (Ctrl+Opt+S) and drag a box around the webpage, long table, or chat thread you want to stitch.',
              'Scroll down at your own speed: Use your trackpad or mouse wheel to scroll down — the live preview on the left grows and aligns text automatically.',
              'Click ✓ to pin the long image: Click the green check ✓ (or press Return) when finished to pin the stitched long screenshot right on screen.',
            ],
          },
          {
            badge: 'HOW TO USE 03',
            title: 'Scroll to Zoom at Cursor, Option-Drag to Pan, ⌘C to Copy',
            bullets: [
              'Cursor-anchored zoom: Scroll or pinch on any pinned card to zoom in right where your pointer is pointing.',
              'Pan & one-click copy: Hold Option and drag to pan around a zoomed/long card, or press ⌘C (or right-click) to copy the image to your clipboard.',
              'Permission reset tip: After updating PinTool, if Screen Recording stops working, select PinTool in System Settings → Screen Recording, click "−" to remove it, then add it again.',
            ],
          },
        ],
      },
      ja: {
        name: 'PinTool · 釘図（ピンツール）',
        tagline: '画面の一部や長尺スクロールキャプチャをすべてのウィンドウの最前面にピン留め —— ウィンドウを切り替えずに対照作業ができる macOS メニューバー小道具。',
        tags: ['macOS 15+', 'Apple Silicon', '⌃⌥A ピン留め', '⌃⌥S 長尺結合'],
        highlights: [
          'ひとつのことだけに集中：⌃⌥A で範囲を最前面に固定、⌃⌥S で自分のペースでスクロールしながら文字位置を揃えて長尺画像をリアルタイム結合',
          'カーソル位置基準の拡大縮小・Optionドラッグ移動・⌘C でのクリップボード直接コピーに対応し、複数枚の同時ピン留めも可能',
          '100% メモリ完結・ディスク書き込みゼロ：履歴保存やクラウド送信は一切なく、閉じればその場で消える軽快設計',
        ],
        setupSteps: [
          {
            title: '1 · .dmg を導入（Apple Silicon / macOS 15+）',
            detail: 'アプリケーションへ入れ、初回は「システム設定 → プライバシーとセキュリティ → このまま開く」で許可します。',
          },
          {
            title: '2 · 画面収録をオンにして再起動',
            detail: 'メニューバー右上の画鋲アイコン 📌 から設定を開き、PinTool の画面収録を許可して「釘図を開き直す」を押します。',
          },
          {
            title: '3 · ⌃⌥A で固定 / ⌃⌥S で長尺結合',
            detail: '⌃⌥A で選んだ範囲を最前面にピン留め、⌃⌥S でスクロールしながら長尺キャプチャを結合できます。',
          },
        ],
        usageGuide: [
          {
            badge: '使い方 01',
            title: '⌃⌥A で参照したい画面を囲み、すべてのウィンドウの最前面に固定',
            bullets: [
              '囲んですぐ最前面固定：⌃⌥A（Ctrl+Opt+A）を押して表やエラー画面をドラッグすると、指を離した瞬間に最前面カードとして固定されます。',
              'ウィンドウ切替なしで対照作業：複数のカードを同時にピン留めでき、別の画面で原稿やコードを書きながらそのまま見比べられます。',
              '閉じれば跡形なく消去：見終わったら右上の「×」で閉じるだけ。メモリ上だけで動くため、デスクトップに不要な画像ファイルが溜まりません。',
            ],
          },
          {
            badge: '使い方 02',
            title: '⌃⌥S でスクロール範囲を囲み、自分のペースで長尺画像を結合',
            bullets: [
              'スクロール領域を指定：⌃⌥S（Ctrl+Opt+S）を押し、長いWebページや表のスクロール部分を枠で囲みます。',
              '下にスクロールして自動結合：自分のペースで下にスクロールすると、文字の行を自動認識して左側のプレビューがリアルタイムに伸びていきます。',
              '緑のチェック ✓ でピン留め：最後までスクロールしたら下部の緑の「✓」（またはReturnキー）を押すと、長尺画像としてそのまま最前面に固定されます。',
            ],
          },
          {
            badge: '使い方 03',
            title: 'ホイールでカーソル位置を拡大、Optionドラッグで移動、⌘C でコピー',
            bullets: [
              'カーソル中心の拡大・縮小：ピン留め画像の上でスクロール（またはピンチ）すると、マウスポインタの位置を中心に細かい文字まで拡大できます。',
              '移動＆ワンクリックコピー：Optionキーを押しながらドラッグして表示位置を動かせます。⌘C（または右クリック）でクリップボードへ即コピー可能。',
              '更新時の権限リセットのコツ：アップデート後に画面収録が効かない場合は、システム設定の画面収録リストで古いPinToolを「−」で一度削除してから再追加してください。',
            ],
          },
        ],
      },
      zh: {
        name: 'PinTool · 钉图',
        tagline: '把屏幕上的一块内容或长截图钉在所有窗口最前面 —— 专为对照另一个页面而生、免去来回切换窗口的 macOS 菜单栏办公提效小工具。',
        tags: ['macOS 15+', 'Apple Silicon', '⌃⌥A 框选即钉', '⌃⌥S 长截图'],
        highlights: [
          '纯粹克制、只做一件事：按 ⌃⌥A 拖出一块画面立刻钉在所有窗口最前面（支持跨桌面跟随与多张同钉）；按 ⌃⌥S 框住滚动区，由你自定速率向下滚，按文字精准对齐拼接长截图',
          '顺手交互细节：在钉图上滚动/捏合即可按光标位置放大细看，按住 Option 拖动整图，右键或按 ⌘C 直接将整张图拷入剪贴板',
          '100% 纯内存驻留、零落盘零打扰：没有繁杂标注、没有历史堆积、没有后台上传，关掉即消；菜单栏内置一键「拷贝诊断信息」方便排查权限状态',
        ],
        setupSteps: [
          {
            title: '① 安装并点「仍要打开」',
            detail: '支持 Apple Silicon + macOS 15+。拖入应用程序后，首次在「系统设置 → 隐私与安全性」底部点「仍要打开」。',
          },
          {
            title: '② 开启「屏幕录制」权限',
            detail: '点右上角菜单栏图钉图标 📌 →「打开设置」，勾选 PinTool 后点「重新打开钉图」即可生效。',
          },
          {
            title: '③ 记住两个快捷键即可',
            detail: '按 ⌃⌥A 框选任意区域钉在最前；按 ⌃⌥S 框住长页面边滚边接长截图。',
          },
        ],
        usageGuide: [
          {
            badge: '用法 01',
            title: '按 ⌃⌥A 框住要看的内容，钉在所有窗口最前面免切窗',
            bullets: [
              '框选松手即置顶：写稿、改代码或核对表格时，按 ⌃⌥A（Ctrl+Opt+A）拖出选区，松开鼠标立刻变成置顶小窗浮在最上面。',
              '多张同钉、跨桌面跟随：支持同时钉住多块参考画面，切去别的软件打字时再也不用按 ⌘Tab 来回翻找窗口。',
              '看完点 × 零残留：对照完点钉图右上角「×」即刻消失，100% 纯内存运行，绝不在桌面留下一堆废截图。',
            ],
          },
          {
            badge: '用法 02',
            title: '按 ⌃⌥S 框住滚动区，按你自己的节奏往下滚出长截图',
            bullets: [
              '框定要拼接的区域：按 ⌃⌥S（Ctrl+Opt+S），用虚线框圈住网页、长表格或文档的可滚动区域。',
              '自己往下滚、左侧实时接长：用滚轮或触控板按自己的快慢往下滚，软件会自动按文字行对齐拼接，左侧预览图实时变长。',
              '点绿勾 ✓ 完成并钉住：滚到底后点底部绿色对勾「✓」（或按回车键），整张长图立刻钉在最前面供你上下对照。',
            ],
          },
          {
            badge: '用法 03',
            title: '滚轮按鼠标位置放大、按住 Option 拖拽平移、⌘C 直接复制',
            bullets: [
              '指哪儿放大哪儿：鼠标停在钉图上滚动滚轮（或触控板双指捏合），会以光标为中心无级放大，再小的字也能看清。',
              '平移长图与一键复制：放大后按住 Option 键拖动可平移画面；按 ⌘C（或右键菜单）可直接把整张图复制进剪贴板发给别人。',
              '覆盖更新小贴士：若升级新版后截出的是桌面壁纸，去「系统设置 → 屏幕录制」选中旧 PinTool 点底部减号「−」删掉再重新添加即可。',
            ],
          },
        ],
      },
    },
  },
  {
    id: 'mac-slim',
    category: 'desktop-efficiency',
    pinned: false,
    pinnedRank: 5,
    pinnedTag: 'latest',
    feedbackToolOption: 'MacSlim · Mac 瘦身助手',
    kind: 'desktop-app',
    span: 'standard',
    accent: 'ochre',
    stamp: 'No. 05',
    icon: '🧹',
    version: 'v1.2.0',
    platforms: [
      'macos',
    ],
    githubRepo: 'jayson-sheyue/mac-slim',
    githubUrl: 'https://github.com/jayson-sheyue/mac-slim',
    mediaGallery: [
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-mac-slim-slide1-en.png",
          "ja": "./assets/showcase/editorial-mac-slim-slide1-ja.png",
          "zh": "./assets/showcase/editorial-mac-slim-slide1-zh.png"
        },
        label: {
          en: 'I · Itemized Scan of Auto-Update Leftovers, Caches & Historical Logs · Earlier interface',
          ja: 'I · 更新残骸・キャッシュ・履歴ログの根拠付きスキャン一覧 · 旧画面の参考図',
          zh: '壹 · 软件更新残留包、应用缓存与历史日志的透明清单扫描 · 早期界面示意',
        },
      },
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-mac-slim-slide2-en.png",
          "ja": "./assets/showcase/editorial-mac-slim-slide2-ja.png",
          "zh": "./assets/showcase/editorial-mac-slim-slide2-zh.png"
        },
        label: {
          en: 'II · Personal-Data Notices & Inspection-Only Frameworks · Earlier interface',
          ja: 'II · 個人データの保持通知と旧版フレームワークの検査 · 旧画面の参考図',
          zh: '贰 · 个人数据保留提示与旧版内核检查 · 早期界面示意',
        },
      },
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-mac-slim-slide3-en.png",
          "ja": "./assets/showcase/editorial-mac-slim-slide3-ja.png",
          "zh": "./assets/showcase/editorial-mac-slim-slide3-zh.png"
        },
        label: {
          en: 'III · Move to Trash & Recovery Records · Earlier interface',
          ja: 'III · ゴミ箱へ移動と復元記録 · 旧画面の参考図',
          zh: '叁 · 默认移至废纸篓与恢复记录 · 早期界面示意',
        },
      },
    ],
    downloads: {
      macos: [
        {
          label: 'macOS Universal Stable (.dmg)',
          shortLabel: 'macOS .dmg',
          arch: 'Universal (arm64 + Intel) · v1.2.0',
          url: 'https://github.com/jayson-sheyue/mac-slim/releases/download/v1.2.0/MacSlim-1.2.0-Universal.dmg',
        },
      ],
    },
    i18n: {
      en: {
        name: 'MacSlim · Mac 瘦身助手',
        tagline: 'See why Mac apps keep growing. This native storage assistant lists updater leftovers, caches and logs by size, explains their purpose and impact, and lets you review them before moving anything to Trash.',
        tags: [
          'macOS 13+',
          'Apple Silicon / Intel Universal',
          'Offline scanning',
          'Review & recovery records',
        ],
        highlights: [
          '1.2.0 sorts updater leftovers, app/dev caches and logs by size, separating listed usage, reviewable cleanup and in-use items with status filters and search',
          'Recent items are visible but unchecked; in-use items stay locked. Recognized personal-data markers are protected, and old frameworks are inspection-only',
          'A final review lists each path, size and impact. Move to Trash is the default, with recovery records; check your apps before emptying Trash',
        ],
        setupSteps: [
          {
            title: '1 · Install the 1.2.0 stable app',
            detail: 'Download the Universal DMG and drag MacSlim to Applications, then launch there. Targets macOS 13+ on Apple Silicon / Intel. Apple notarization is not complete; verify the source and follow Privacy & Security prompts.',
          },
          {
            title: '2 · Scan and inspect the largest items',
            detail: 'Start Scan lists updater leftovers, caches and logs by size, including recent and locked in-use items. Permission skips are reported; the list is not whole-disk usage.',
          },
          {
            title: '3 · Review before moving to Trash',
            detail: 'Check paths, purpose and impact, then review the final selection. Start with a few items; confirm apps work before emptying Trash. Eligible items can be restored from Cleanup History.',
          },
        ],
        usageGuide: [
          {
            badge: 'INSPECT 01',
            title: 'Find large leftovers and see what is still in use',
            bullets: [
              'Updater leftovers are like unpacked shipping boxes: scan historical ShipIt/Sparkle installers, app caches, browser offline resources, logs and selected developer download caches. Large does not mean disposable.',
              '1.2.0 sorts by size and separates listed usage, reviewable cleanup and in-use usage. Filter status, search apps or paths, and expand the detection basis to inspect location and impact.',
              'Recent items remain visible and unchecked. The default age threshold is 14 days; recent packages, caches and logs can be selected after review. Unknown and developer caches also start unchecked.',
              'In-use items are inventoried and locked. Save work, quit the related app normally and wait for updates to finish before rescanning. MacSlim does not force-quit apps; large scans may take minutes and can be stopped.',
              'Totals exclude unreadable, protected and uncovered data. Skips are counted by reason; grant Full Disk Access only where needed, without running as root.',
            ],
          },
          {
            badge: 'REVIEW 02',
            title: 'Understand the impact and keep data and materials you still need',
            bullets: [
              'Eligible historical update packages and logs may be selected by default; review other caches yourself. Cleanup may remove offline content, require downloads, lose diagnostic evidence or discard a pending installer.',
              'Recognized cookies, login data, bookmarks, passwords and databases are retained with a notice. There is no AI-chat deletion, Cursor database rebuilding or dormant-app uninstallation; unfamiliar formats still need manual review.',
              'Old frameworks inside app bundles are inspection-only. MacSlim does not delete them, strip architectures or re-sign third-party apps. Use official app updates or reinstalls for app-bundle maintenance.',
              'Developer support covers standard pip, Homebrew, npm and node-gyp caches. Playwright references are checked: referenced versions remain, and uncertain references are preserved. Check any custom environment dependencies yourself.',
              'The final confirmation lists paths, sizes and impact and rechecks changes and running apps. Skipped items are not cleaned, and no fixed amount of recovered space is promised.',
            ],
          },
          {
            badge: 'RECOVER 03',
            title: 'Move to Trash first, then decide when to empty it',
            bullets: [
              'Move to Trash is the default and writes recovery records. Start small. Permanent deletion needs separate confirmation and cannot be undone; Stop prevents later work without reversing completed moves.',
              'Cleanup History can restore eligible items without overwriting new files at the original location. Automatic recovery is unavailable after Trash is emptied or when the original parent folder is gone.',
              'Moving files does not immediately free space. Even after emptying Trash, APFS clones, snapshots, compression and other processes can affect the actual space recovered.',
              'Scanning and cleaning stay offline; Check for Updates connects on request. Downloads are checked for size and SHA-256 and require manual installation, without replacing the running app automatically.',
              'Targets macOS 13+ / Universal; physical macOS 13/14 and clean-environment validation remains incomplete. Permission limits cause skips. Investigate unfamiliar folders before selecting them.',
            ],
          },
        ],
      },
      ja: {
        name: 'MacSlim · Mac スリム助手',
        tagline: 'Macアプリが大きくなる理由を、まず一覧で確認。更新残骸・キャッシュ・ログを容量順に並べ、用途と影響を読んでからゴミ箱へ移せるネイティブ整理助手です。',
        tags: [
          'macOS 13+',
          'Apple Silicon / Intel Universal',
          'オフラインスキャン',
          '確認と復元記録',
        ],
        highlights: [
          '1.2.0 は更新残骸・アプリや開発キャッシュ・ログを容量順に表示。「列挙容量 / 確認後に整理可能 / 使用中」を分け、状態絞り込みと検索に対応',
          '最近の項目は表示するが未選択、使用中はロック。個人データの特徴を検出すると保持し、旧版フレームワークは検査専用',
          '最終確認で各パス・容量・影響を確認。標準はゴミ箱へ移動し復元位置を記録、アプリの動作を確かめてからゴミ箱を空にできます',
        ],
        setupSteps: [
          {
            title: '1 · 1.2.0 正式版をインストール',
            detail: 'Universal DMGから「アプリケーション」に移して起動。macOS 13+ / Apple Silicon・Intel 向けです。Apple 公証は未完了。入手元を確認し「プライバシーとセキュリティ」の案内に従います。',
          },
          {
            title: '2 · スキャンして大きな占有を確認',
            detail: '「スキャン開始」で更新残骸・キャッシュ・ログを容量順に表示。最近の項目や使用中のロックも見えます。権限によるスキップを報告し、一覧はディスク全体の使用量ではありません。',
          },
          {
            title: '3 · 最終一覧を確認してゴミ箱へ',
            detail: 'パス・用途・影響を読んで選び、最終確認へ。初回は少量を整理し、正常動作を確認してからゴミ箱を空にします。条件を満たす項目は整理履歴から復元できます。',
          },
        ],
        usageGuide: [
          {
            badge: '調べる 01',
            title: '大きな占有を見つけ、使用中かどうかを確かめる',
            bullets: [
              '更新残骸は開封後の段ボールのようなもの。ShipIt / Sparkle の旧インストーラー、アプリキャッシュ、ブラウザのオフライン資源、ログ、一部の開発用ダウンロードを検出します。大きいだけでは不要とは限りません。',
              '1.2.0 は容量順に列挙し、列挙容量・確認後に整理可能・使用中を分けます。状態フィルターやアプリ名・パス検索を使い、検出根拠から用途と影響を確認できます。',
              '最近の項目も表示し、標準では14日を境に区別。最近の更新包・キャッシュ・ログは未選択で、用途確認後に手動選択できます。不明なキャッシュと開発キャッシュも未選択です。',
              '使用中は容量を表示してロック。作業を保存し、関連アプリを普通に終了、更新処理が終わってから再スキャンします。強制終了はしません。大規模スキャンは数分かかる場合があり停止できます。',
              '読み取れない領域・保護対象・ルール対象外は合計に含みません。理由別にスキップを報告し、必要な時だけフルディスクアクセスを許可します。root 実行は不要です。',
            ],
          },
          {
            badge: '選ぶ 02',
            title: '用途と影響を読み、大切なデータと必要な素材を残す',
            bullets: [
              '条件を満たす古い更新包とログは推奨選択、それ以外のキャッシュは自分で確認。オフライン内容や診断記録を失ったり、再ダウンロードや更新用の素材が必要になったりする場合があります。',
              'Cookie・ログイン・ブックマーク・パスワード・データベースの特徴を検出すると保持。AI会話削除、Cursor DB再構築、休眠アプリ削除は提供しません。不明な形式は手動で確認してください。',
              'アプリ内の旧版フレームワークは検査のみ。削除・アーキテクチャ削減・第三者アプリの再署名は行いません。アプリ内部の整理には公式更新や再インストールを利用します。',
              'pip / Homebrew / npm / node-gyp の標準キャッシュに対応。Playwright は登録参照を調べ、参照中の版や確認できない構造を保持します。独自環境の依存関係は別途確認してください。',
              '最終確認で各パス・容量・影響を読み、実行前に変更やアプリ稼働を再確認。スキップは削除済みではなく、毎回一定容量を取り戻せるとは約束しません。',
            ],
          },
          {
            badge: '戻す 03',
            title: 'まずゴミ箱に移し、動作を確認してから空にする',
            bullets: [
              '標準は復元記録を残してゴミ箱へ移動。最初は少量から。完全削除は別途確認が必要で取り消せません。停止しても完了済みの移動は自動で戻りません。',
              '整理履歴から条件を満たす項目を元の場所に戻せます。新しいファイルは上書きしません。ゴミ箱を空にした後や元の親フォルダが消えた場合は自動復元できません。',
              'ゴミ箱への移動は即座の空き容量増加を意味しません。空にした後も APFS クローン、スナップショット、圧縮や他の処理が実際の回収量に影響します。',
              'スキャンと整理はオフライン。「更新確認」を押した時だけ通信し、容量と SHA-256 を照合してダウンロード。手動でインストールし、実行中のアプリは自動置換しません。',
              '対象は macOS 13+ / Universal ですが、macOS 13・14 実機とクリーン環境での検証は未完了。権限不足はスキップされます。知らないフォルダは用途を調べてから選択してください。',
            ],
          },
        ],
      },
      zh: {
        name: 'MacSlim · Mac 瘦身助手',
        tagline: 'Mac 软件越用越大，先看看空间去了哪里。原生瘦身助手按体积列出更新残留、缓存与日志，讲清用途和影响，由你确认后再移至废纸篓。',
        tags: [
          'macOS 13+',
          'Apple Silicon / Intel 通用',
          '离线扫描',
          '逐项确认与恢复记录',
        ],
        highlights: [
          '1.2.0 按体积列出更新包、应用与开发缓存、历史日志；区分「列出占用 / 可确认清理 / 正在使用」，支持状态筛选与应用或路径搜索',
          '近期内容显示但默认不选，使用中项目锁定；检测到个人数据特征时保留并提示，旧版内核只供查看，不修改已安装应用包',
          '最终确认清单逐项列出路径、体积和影响；默认移至废纸篓并记录恢复位置，清空废纸篓前先确认使用正常',
        ],
        setupSteps: [
          {
            title: '① 安装 1.2.0 正式版',
            detail: '下载 Universal DMG，拖到「应用程序」后从该位置启动，面向 macOS 13+ 的 Apple Silicon / Intel。当前未完成 Apple 公证；确认来源后按系统「隐私与安全性」提示打开。',
          },
          {
            title: '② 扫描后先看大块占用',
            detail: '点「开始扫描」，按体积查看更新包、缓存与日志。近期项目也会显示；使用中项目带锁。权限不足会列出跳过提示，扫描结果不代表全盘用量。',
          },
          {
            title: '③ 核对清单，再移至废纸篓',
            detail: '检查路径、用途与影响，选择后复核最终清单。先少量处理，确认软件正常再清空废纸篓；符合条件的项目可从「清理记录」恢复。',
          },
        ],
        usageGuide: [
          {
            badge: '盘点 01',
            title: '先找大块占用，看清哪些还在使用',
            bullets: [
              '更新残留像拆完没收的快递箱：识别 ShipIt、Sparkle 等更新器的历史安装副本，以及应用缓存、浏览器离线资源、日志和部分开发工具下载缓存。目录大不等于没用。',
              '1.2.0 按体积从大到小列出：顶部区分列出占用、可确认清理和正在使用；可按状态筛选，搜索应用或路径，展开识别依据检查位置与影响。',
              '近期内容可见、默认不选：默认以 14 天区分近期与历史。近期更新包、缓存和日志可在核对用途后人工选择；未知缓存与开发缓存也默认不选。',
              '使用中项目只盘点并锁定：保存工作、正常退出关联应用，等待更新结束后重扫。MacSlim 不会替你强制退出软件。大规模扫描可能需数分钟，可以停止。',
              '统计有范围：不可读、受保护和规则未覆盖的数据不计入列出总量。权限提示按原因计数；需要读取受保护目录时可按需授予完全磁盘访问权限，无需以 root 运行。',
            ],
          },
          {
            badge: '判断 02',
            title: '逐项看用途与影响，保留个人数据和仍需使用的材料',
            bullets: [
              '历史更新包与日志中符合建议规则的项目默认勾选；其余缓存请先检查。清理缓存可能失去离线内容或重新下载，日志可能仍用于排障，近期更新包可能尚待安装。',
              '个人数据保护：检测到 Cookie、登录信息、书签、密码或数据库等特征时保留并提示；不提供 AI 对话历史删除、Cursor 数据库重建或休眠应用卸载。未知格式仍需人工检查。',
              '应用内部旧版内核仅供查看：不删除旧版 framework、不裁剪架构、不重签第三方应用。需要整理应用包时，优先使用该应用官方更新或重新安装。',
              '开发缓存有额外边界：支持 pip、Homebrew、npm、node-gyp 等标准缓存位置；Playwright 核对登记引用，保留被引用版本，引用无法确认时保留。自定义环境依赖请自行核对。',
              '执行前再确认：最终清单列出每项路径、体积和影响，并重新核对文件变化与应用运行状态。跳过项不等于已经清理，也不承诺每次释放固定容量。',
            ],
          },
          {
            badge: '恢复 03',
            title: '先移至废纸篓，确认正常后再决定是否彻底清空',
            bullets: [
              '默认移至废纸篓并保留恢复记录，建议第一次只处理少量项目。永久删除需要另行确认且不能撤销。停止操作只阻止后续项目，不会自动撤销已经完成的移动。',
              '在「清理记录」尝试恢复到原位置，不覆盖原处的新文件。废纸篓被清空或原父目录已不存在时，无法自动恢复；记录存在不等于文件一定还在。',
              '移动不等于立即腾出空间：清空废纸篓后才可能回收，APFS 克隆、快照、压缩和其他进程都会影响实际可用空间。',
              '扫描与清理离线完成；只有点「检查更新」才联网。更新包会核对体积与 SHA-256，下载后需手动安装，不会自动替换运行中的应用。',
              '运行边界：面向 macOS 13+ / Universal，但 macOS 13、14 实机与干净环境尚未完成验证。系统权限不足时会跳过；遇到陌生目录，先查明用途再决定。',
            ],
          },
        ],
      },
    },
  },

  {
    id: 'herogame',
    category: 'creative-play',
    pinned: true,
    pinnedRank: 4,
    pinnedTag: 'latest',
    feedbackToolOption: 'HeroGame · 英灵大乱斗',
    kind: 'web-tool',
    span: 'standard',
    accent: 'crimson',
    stamp: 'No. 06',
    icon: '⚔️',
    version: 'v0.1.0',
    platforms: ['web'],
    githubRepo: 'jayson-sheyue/herogame',
    githubUrl: 'https://github.com/jayson-sheyue/herogame',
    webPreviewUrl: 'https://jayson-sheyue.github.io/herogame/',
    webBackupUrl: 'https://jayson-sheyue.itch.io/herogame',
    mediaGallery: [
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-herogame-slide1-en.png",
          "ja": "./assets/showcase/editorial-herogame-slide1-ja.png",
          "zh": "./assets/showcase/editorial-herogame-slide1-zh.png"
        },
        label: {
          en: 'I · Classic Arcade Hero Select & Stage Preview',
          ja: 'I · 歴代英霊のクラシック対戦選抜＆ステージプレビュー',
          zh: '壹 · 经典街机选人界面与分层战场预览',
        },
      },
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-herogame-slide2-en.png",
          "ja": "./assets/showcase/editorial-herogame-slide2-ja.png",
          "zh": "./assets/showcase/editorial-herogame-slide2-zh.png"
        },
        label: {
          en: 'II · Screen-Shattering Super Attacks & Dynamic Calligraphy (Hawking · Singularity)',
          ja: 'II · 画面を両断する豪快な奥義演出＆筆文字エフェクト（ホーキング・特異点演説）',
          zh: '贰 · 霍金奇点演说与巨幅错落刀刻奥义演出',
        },
      },
      {
        type: 'image',
        src: {
          "en": "./assets/showcase/editorial-herogame-slide3-en.png",
          "ja": "./assets/showcase/editorial-herogame-slide3-ja.png",
          "zh": "./assets/showcase/editorial-herogame-slide3-zh.png"
        },
        label: {
          en: 'III · Pure Phaser 3 Physics Battle at Ilios Tower with Three CPU Tiers',
          ja: 'III · イリオス天塔での Phaser 3 物理対戦＆三段階の CPU 難易度',
          zh: '叁 · 伊利奥斯天塔分层对决，支持三档难度与同角色决战',
        },
      },
    ],
    downloads: {},
    i18n: {
      en: {
        name: 'HeroGame · PVE Arcade Battle',
        webLaunchLabel: 'Play Online ↗',
        webBackupLabel: 'itch.io Mirror ↗',
        tagline: 'A retro-arcade 2D pixel fighter in your browser — duel mythic and historical figures with screen-shattering supers and zero installation.',
        tags: ['Web / Browser', 'Phaser 3', 'PVE Arcade', 'Custom Pack Import'],
        highlights: [
          'Direct browser play powered by Phaser 3.80.1: no download, no account, no build step — jump right into battle with your physical keyboard',
          'Iconic hero roster featuring Lu Bu, Newton, Hawking, and Tokugawa Ieyasu with custom specials, air dashes, and full-screen super cut-ins',
          'Supports custom fighter & stage asset packs (.hgpk.zip) created with HeroGame Studio with hot-swapping and instant language switching',
        ],
        setupSteps: [
          {
            title: '1 · Play Instantly in Desktop Browser',
            detail: 'Open the web link in any desktop browser (Chrome, Safari, Edge, Firefox). Recommended with physical keyboard in landscape orientation.',
          },
          {
            title: '2 · Arcade Controls & Combat',
            detail: 'A/D to move, W to jump (double-jump supported), S to guard. J for normal attack, K for energy skill, L for screen-clearing super.',
          },
          {
            title: '3 · CPU Challenge & Custom Packs',
            detail: 'Switch CPU difficulty with F (Beginner / Standard / Master), or import community packs (.hgpk.zip) for new fighters and arenas.',
          },
        ],
        usageGuide: [
          {
            badge: 'Key Control',
            title: 'Responsive Street Fighter / KOF Inspired Arcade Controls',
            bullets: [
              'Movement: A / D to move left and right, W to jump (supports mid-air double jump), S to crouch and guard.',
              'Offense: J for normal combo, K for character-specific skill (halberd throw, prism ray), L for full-screen super when energy is full.',
              'Defensive Dash: Shift for quick dash or recovery dodge when under heavy pressure; Esc to return to character select.',
            ],
          },
          {
            badge: 'PVE Arena',
            title: 'Dynamic Layered Arenas & Mirror Matches Against CPU',
            bullets: [
              'Multiple battlefield stages: Bronze Sparrow Platform, Lunar Space Station, each with distinct layered platforms and heights.',
              'Difficulty selector: Switch between Beginner, Standard, and Master CPU AI with F key or on-screen button.',
              'Mirror matches supported: Both 1P and CPU can pick the same hero to test mastery.',
            ],
          },
          {
            badge: 'Studio Packs',
            title: 'Expandable Fighters & Stages via HeroStudio (.hgpk.zip)',
            bullets: [
              'Custom asset packs: Import community-made fighter packs and custom stages exported from HeroStudio.',
              'Instant language switching: Toggle between English and Simplified Chinese seamlessly without restarting matches.',
              'Pure offline capability: All engine scripts and sprites are bundled locally with zero telemetry or tracking.',
            ],
          },
        ],
      },
      ja: {
        name: 'HeroGame · 英霊大乱闘',
        webLaunchLabel: '今すぐ遊ぶ ↗',
        webBackupLabel: 'itch.io 予備 ↗',
        tagline: 'ブラウザで今すぐ遊べるレトロピクセル対戦格闘 —— 歴史と伝説の英霊たちを操り、ド派手な奥義でCPUと対決する完全インストール不要のPVEアーケード。',
        tags: ['ブラウザ対応', 'Phaser 3', 'PVE アーケード', '外部パック読込'],
        highlights: [
          'Phaser 3.80.1 駆動の純フロントエンド格闘ゲーム：インストールや会員登録は一切不要。PCキーボードで今すぐプレイ可能',
          '呂布、ニュートン、ホーキング、徳川家康などの個性豊かな英霊たち。二段ジャンプ、空中ダッシュ、画面を貫くド迫力の刀刻奥義カットイン',
          'HeroGame Studio（套図工坊）で作成した追加英霊・ステージパック（.hgpk.zip）の動的インポートと日英即時言語切替に対応',
        ],
        setupSteps: [
          {
            title: '1 · PCブラウザで今すぐプレイ',
            detail: 'デスクトップブラウザ（Chrome / Safari / Edge 等）でリンクを開くだけ。物理キーボードと横画面でのプレイを推奨。',
          },
          {
            title: '2 · アーケード風操作とバトル',
            detail: 'A/Dで移動、Wでジャンプ（二段ジャンプ可）、Sで防御。Jで通常攻撃、Kでスキル、Lでエネルギー全開放の必殺奥義。',
          },
          {
            title: '3 · CPU対戦とリソース拡張',
            detail: 'Fキーで難易度を「初級・標準・達人」に切替可能。外部パック（.hgpk.zip）を読み込んで新キャラクターや新マップを追加可能。',
          },
        ],
        usageGuide: [
          {
            badge: '操作一覧',
            title: 'アーケードライクな軽快キーボード操作',
            bullets: [
              '移動＆防御：A/Dで左右移動、Wでジャンプ（二段ジャンプ対応）、Sでしゃがみ防御。',
              '攻撃＆スキル：Jで通常攻撃コンボ、Kで固有スキル（方天画戟投擲、三稜鏡スペクトル等）、Lで満タンエネルギーによる画面全体奥義。',
              '緊急脱出：Shiftで前後ダッシュおよび被撃時の緊急回避・離脱。Escキーでいつでも選考画面へ復帰。',
            ],
          },
          {
            badge: 'CPU対戦',
            title: '多層ステージと三段階のCPU難易度設定',
            bullets: [
              '多彩なピクセルステージ：白門雀台、月面ステーションなど立体的な足場を持つ名ステージを収録。',
              '難易度切替：Fキーまたは画面ボタンで「初級・標準・達人」の3つのAIレベルを瞬時に切替。',
              '同キャラ対戦：1PとCPUで同じ英霊を選択可能、実力勝負のミラーマッチを楽しめます。',
            ],
          },
          {
            badge: '拡張性',
            title: 'HeroStudio によるカスタムパック（.hgpk.zip）対応',
            bullets: [
              '自作パック読込：HeroStudio（套図工坊）から書き出したキャラクターやステージのZIPファイルをインポート可能。',
              '日英即時切替：対戦中やメニュー画面でも英語と日本語・簡体字中国語をワンクリックでシームレス切替。',
              '完全ローカル・プライバシー：Phaser 3.80.1を内包し、外部サーバー通信や広告のないクリーン設計。',
            ],
          },
        ],
      },
      zh: {
        name: 'HeroGame · 英灵大乱斗',
        webLaunchLabel: '在线试玩 ↗',
        webBackupLabel: 'itch.io 备用 ↗',
        tagline: '基于 Phaser 3、点开即玩的复古街机像素对战游戏 —— 操纵吕布、牛顿、霍金等传奇英灵，在巨幅刀刻奥义与分层战场中挑战 CPU。',
        tags: ['网页点开即玩', 'Phaser 3 引擎', 'PVE 街机格斗', '支持外接扩展包'],
        highlights: [
          '零门槛网页即开即战：基于 Phaser 3.80.1 纯前端开发，无需下载安装、免登录注册，桌面浏览器搭配实体键盘一秒开打',
          '奇趣跨界英灵阵容：吕布（赤兔践踏）、牛顿（光谱射线）、霍金（奇点演说），拥有二段跳、闪避脱战与斜向贯穿全屏的刀刻字效奥义演出',
          '支持导入套图工坊导出的 .hgpk.zip 角色与地图扩展包，中英双语即时切换，内置初级/标准/高手三档 CPU 难度',
        ],
        setupSteps: [
          {
            title: '① 浏览器点开即玩（推荐电脑实体键盘）',
            detail: '在电脑浏览器直接打开链接，无需安装任何客户端。选好双方英灵与战场，按 J 或 Enter 即可立即开战。',
          },
          {
            title: '② 经典街机键位与战斗系统',
            detail: 'A/D 移动、W 跳跃（支持二段跳）、S 防守；Shift 冲刺与闪避脱战；J 普攻、K 消耗能量释放小技能、L 释放满能量巨幅奥义。',
          },
          {
            title: '③ 三档 CPU 挑战与扩展包导入',
            detail: '按 F 键可循环切换初级、标准、高手 CPU 难度；支持导入 HeroStudio 套图工坊制作的自定义英灵与战场资源包。',
          },
        ],
        usageGuide: [
          {
            badge: '键位说明',
            title: '复刻经典街机手感，键盘即打零延迟',
            bullets: [
              '移动与防守：A / D 左右移动、W 跳跃（空中可二次起跳）、S 蹲下防守。',
              '攻击与连招：J 键普通攻击（空中、蹲姿有独立出招）、K 键释放英灵专属小技能（方天画戟贯穿、三棱镜折射）、L 键释放满能量巨幅刀刻奥义。',
              '机动脱战：Shift 键极速滑铲/冲刺，受击时按 Shift 可闪避脱离受控状态；Esc 键返回选人。',
            ],
          },
          {
            badge: '经典对战',
            title: '分层平台战场与三档 CPU 难度自由挑战',
            bullets: [
              '特色像素分层舞台：白门雀台的高台对决、月球空间站的太空纵深，场景内置可跳跃分层平台。',
              '难度即时调整：按 F 键或点击难度按钮，可在「初级、标准、高手」三档难度中随时切换。',
              '支持同角色镜像决战：双方均可选择吕布或牛顿，纯凭走位与技能冷却拼细节。',
            ],
          },
          {
            badge: '扩展生态',
            title: '套图工坊导入与纯前端零网络依赖',
            bullets: [
              '支持自定义拓展包：支持一键导入 HeroStudio（套图工坊）制作的 .hgpk.zip 角色与地图拓展包。',
              '即时双语无缝切：顶部菜单可一秒切换英文与简体中文，界面文字与刀刻奥义字效同步重绘。',
              '纯本地即开即战：所有音画与引擎均随静态网页加载，绝不向第三方服务器回传任何个人数据。',
            ],
          },
        ],
      },
    },
  },
];
