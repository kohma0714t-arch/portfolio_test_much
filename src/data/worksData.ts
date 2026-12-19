import { WorkItem } from '../types/portfolio';
import { getAssetUrl } from '../utils/assets';

export const worksData: WorkItem[] = [
  {
    id: 'stack',
    projectNumber: '01',
    category: 'Mobile App',
    title: 'Stack',
    subtitle: 'タスクと学びが一冊の本になって積み上がるタスク管理アプリ',
    tagline: '「こなしたタスクと学びが、一冊の本になって積み上がる。」',
    iconImage: getAssetUrl('/images/Stack_icon.png'),
    screenshotImage: getAssetUrl('/images/Stack_screen_shelf.jpg'),
    galleryImages: [
      {
        src: getAssetUrl('/images/Stack_screen_shelf.jpg'),
        alt: 'Stack 本棚画面（積み上がった本の背表紙タワー）',
      },
      {
        src: getAssetUrl('/images/Stack_screen_tasks.jpg'),
        alt: 'Stack やること画面（作業机の栞と進行中タスク）',
      },
      {
        src: getAssetUrl('/images/Stack_screen_stats_top.jpg'),
        alt: 'Stack きろく画面（累計冊数・総高さ・直近7日間の積み上げグラフ）',
      },
      {
        src: getAssetUrl('/images/Stack_screen_stats_bottom.jpg'),
        alt: 'Stack きろく画面（カテゴリ別比率と最近の学びハイライト）',
      },
    ],
    period: '2026.11 - 2026.12（LT発表作品）',
    role: '企画・要件定義・UI/UXデザイン・実装・テスト（個人開発）',
    description:
      '着手中のタスクを「作業机の上に置かれた栞が挟まった本」として可視化し、完了時に記録した振り返りや学びを綴じて本の塔を積み上げる達成感・内省型タスク管理アプリです。',
    longDescription: [
      '一般的なToDoアプリではタスクを完了するとリストから消えてしまい、積み上げた実感やそこから得た学びが残りにくいという課題から企画しました。',
      'Stackでは着手中のタスクを作業机に置かれた「栞が挟まった本」として表示し、完了時に振り返りと手応えを綴じて製本します。タスクの重さと記述量に応じてページ数や本の厚みが変わり、背表紙タワーとして下から上へと積み上がっていきます。',
      '1タスク1冊の「単冊モード」、プロジェクトを章立てで綴じる「シリーズ本モード」、累計7日分の記録で1冊完成する「7日間合本モード」の3方式を自由に選べる設計としました。',
    ],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Zustand', 'Zod', 'Reanimated'],
    highlights: [
      '進行中タスクを「作業机×栞が挟まった本」として表現し、途中メモ追記や完了製本へすぐ戻れるUI',
      '単冊・シリーズ本・累計7日間合本の3つの製本モードを統一モデルで切り替え可能',
      'タスクの重さと振り返り文字量に応じてページ数・本の厚み（mm）が動的に変化する背表紙タワーと紙面風ブックリーダー',
      'Expo HapticsとReact Native Reanimatedによる手触りのある積み上げ演出と、オフライン完全動作・マルチプロフィール対応',
    ],
    challenges: [
      '単冊・シリーズ本・7日間合本という異なる製本ルールを破綻なく扱うため、BookItemとBookChapterを1対多で分離したデータモデルを設計',
      'ローカル保存時のデータ破損を防ぐため、AsyncStorageをRepository抽象層でラップしZodスキーマによる実行時バリデーションを徹底',
      '本の厚み算出・累計7日判定・連続ストリーク集計などのコアロジックをJest（23テスト）とTypeScript Strictで自動検証',
    ],
    architecture: [
      'Navigation: Expo Router（ファイルベース＆typedRoutes）による4タブ構成とブックリーダー詳細画面',
      'State & Persistence: Zustandストア＋StackRepository抽象層（AsyncStorage実装・テスト用インメモリ実装の差し替え対応）',
      'Validation & Quality: Zod実行時スキーマ検証、Jest単体・ストア結合テスト、ADR（意思決定記録）による設計履歴管理',
    ],
    futurePlans: [
      'Repository抽象層を活かしたクラウド同期および複数端末間バックアップ対応',
      '積み上げた本の学びメモを横断検索・タグ整理できるナレッジ参照機能の強化',
      'ウィジェット対応によるホーム画面からのタスク着手・積み上げ確認',
    ],
    status: 'published',
    accentColor: 'pop-blue',
  },
  {
    id: 'astral-chronicle',
    projectNumber: '02',
    category: 'Game',
    title: 'アストラル・クロニクル',
    subtitle: '星屑の迷宮と英雄の遺物（縦画面リアルタイムCTハクスラRPG）',
    tagline: '指先ひとつで繋ぐ星辰の連撃、魂の遺物を掘り起こす縦画面ハクスラRPG',
    iconImage: getAssetUrl('/images/Astral_icon.png'),
    screenshotImage: getAssetUrl('/images/Astral_title.png'),
    secondaryImage: {
      src: getAssetUrl('/images/Astral_battle.png'),
      alt: 'アストラル・クロニクルのリアルタイムバトル画面',
    },
    period: '2026.12',
    role: 'ゲーム設計・バランス設計・UI/演出・フロントエンド＆Worker実装（個人開発）',
    demoUrl: 'https://astral-chronicle.kohma0714-t.workers.dev/',
    description:
      'スキル連携の爽快感と、スキルスロット換装・一斉ガード駆け引き・装備厳選を融合させた縦画面リアルタイムCTハック＆スラッシュRPGです。Webブラウザ（PWA対応）と将来のiOS展開を見据えて構築しました。',
    longDescription: [
      '通常攻撃はオートでテンポよく進行しつつ、3人の英雄に装着した9枠のアクティブスキルを手動で連続発動してコンボ倍率（最大2.00x）を繋ぎ、ボスの大技予兆に合わせて一斉GUARD（JUST GUARDで被ダメ75%軽減＆全員CT短縮）やBREAKを狙うリアルタイムバトルを設計しました。',
      'ダンジョン攻略では「撤退して戦利品を確実に持ち帰るか、連続潜行ボーナスを狙って奥へ進むか（全滅時は未確定ドロップ全ロスト）」というシビアなリスクとリターンの駆け引きを核に据えています。',
      '鍛冶屋での装備強化・スキル抽出によるオーブ化・重複オーブ合成・色/ランク条件付きスロット装着に加え、全12エピソードのストーリー回想シアターやスポットライト型チュートリアルまで一貫して作り込みました。',
    ],
    techStack: ['React', 'TypeScript', 'HTML5 Canvas', 'Zustand', 'Cloudflare Workers', 'Supabase'],
    highlights: [
      '4.5秒以内のスキル連鎖コンボ、JUST GUARD、累進耐性付きBREAKを組み合わせた緊張感あるリアルタイムCTバトル',
      '装備のランダムOP厳選・スキル抽出オーブ化・色/ランク別スロット装着による自由度の高いパーティビルド',
      '縦画面9:16片手操作に最適化した非重複HUD設計と、320ms長押しによる戦闘を止めない技クイック詳細カード',
      'ストーリー全5章（4段階難易度）＋エンドレス「深淵の星塔」＋素材/イベントクエストと全12話の回想シアター',
    ],
    challenges: [
      'HTML5 2D Canvasの固定刻みバトルシミュレーションとReact HUDの同期負荷を抑えるため、オフスクリーン背景キャッシュ・DPR制御・同期スロットリング・軽量モードを実装',
      'Web（PWA / Cloudflare Workers）と将来のiOSアプリ化（Capacitor）を同一コードベースで両立するため、ストレージ・広告・課金・触覚の4プロバイダを完全抽象化',
      'Playwrightを用いた自動プレイテストスクリプト（playtest_agent.mjs）を整備し、タイトルからチュートリアル・戦闘・鍛冶屋までの導線と画面崩れを継続検証',
    ],
    architecture: [
      'Domain & Engine: React/DOM非依存の純粋TypeScriptドメイン層（damage / loot / progression）とCanvas 2Dバトルエンジン（BattleEngine / BattleRenderer）',
      'Platform Abstraction: StorageProvider / AdProvider / PurchaseProvider / HapticsProvider によるWeb・iOS差し替え境界',
      'Backend & Audio: Cloudflare Workers + Supabase連携、Web Audio APIによる外部音声ファイル非依存のプロシージャル効果音生成',
    ],
    futurePlans: [
      'CapacitorによるiOSネイティブビルドおよびAdMob・StoreKit 2連携の仕上げ',
      '追加イベントボス・高難易度エンドコンテンツと装備固有特性の拡張',
      'クラウドセーブ同期・ランキング機能などのオンライン要素の強化',
    ],
    status: 'published',
    accentColor: 'pop-mint',
  },
  {
    id: 'dateplanner',
    projectNumber: '03',
    category: 'Web',
    title: 'DatePlanner',
    subtitle: '渋川の海と夕日を味方に、最高のデートをAIがプロデュース',
    tagline: 'Gemini AIが移動時間・費用・告白の成功率まで計算するスマートデートプランナビ',
    iconImage: getAssetUrl('/images/DatePlanner_icon.png'),
    screenshotImage: getAssetUrl('/images/DatePlanner_hero.jpg'),
    period: '2026.10（ハッカソン 2日間）',
    role: '企画・プロンプト設計・開発全般（バイブコーディング）',
    demoUrl: 'https://dateplanner-eta.vercel.app/',
    description:
      '玉野・渋川海岸の魅力を最大限に引き出し、デートプランを考える手間や迷いを解消するために開発したAIスマートデートプラン生成Webサービスです。',
    longDescription: [
      '「渋川の海をもっと盛り上げたい」「特別な日や告白のデートコースを考えるのが大変で迷ってしまう」という課題に着目し、ハッカソンにて2日間で開発したプロトタイプです。',
      '目的（記念日、初デート、告白・プロポーズ等）や希望の雰囲気を選ぶだけで、Gemini AIが玉野・渋川エリアの実在する絶景スポット、カフェ、温泉などを組み合わせた1日の最適コースを自動生成します。',
      'さらに、独自の「告白成功度」スコアリングやタイムスケジュール、移動手段別の所要時間・予算シミュレーション、他ユーザーが作成したプランの閲覧機能を備えています。',
    ],
    techStack: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Gemini AI', 'Vercel'],
    highlights: [
      '渋川海岸や王子が岳の絶景・夕日を組み込んだAIデートプラン自動提案',
      'AIが雰囲気や時間帯から算出する独自の「告白成功度」シミュレーション',
      'カップルに人気の厳選コースや他ユーザー作成プランの閲覧・共有機能',
      'ハッカソン2日間でのスピード開発と、瀬戸内の海を想起させる洗練されたUI/UX',
    ],
    challenges: [
      'Antigravityによるバイブコーディング（Vibe Coding）を駆使しつつ、AI生成デザイン特有の無機質さやAI感を排除し、情緒と洗練された世界観を追求',
      '玉野・渋川エリアの地域特性（海・夕日・絶景スポット等）に合わせたプロンプトエンジニアリングとレスポンス精度の最適化',
      '2日間という限られた時間の中で、プラン生成からスポット詳細・告白成功度判定まで動く完動プロトタイプを構築',
    ],
    architecture: [
      'Framework: Next.js (App Router) + TypeScript による高速レンダリングと型安全性',
      'AI Engine: Gemini APIを活用した文脈連動型プランニング＆スコアリング推論',
      'UI/UX: Tailwind CSS による瀬戸内の海と空をテーマにしたクリーンなデザイン',
      'Platform: Vercel による高速ホスティングとCI/CDデプロイ',
    ],
    futurePlans: [
      '地域自治体や地元飲食店・宿泊施設との公式連携機能の検討',
      'リアルタイム潮汐・日没時刻APIと連動したダイナミックなタイムテーブル生成',
      'お気に入りプランの保存やオフラインでの旅程しおり機能',
    ],
    retrospective: {
      title: 'ハッカソンの振り返り・チームリーダーシップの学び',
      items: [
        {
          subtitle: '通算4回目のハッカソンにして、初の「チームリーダー」への挑戦',
          description:
            '過去3回のハッカソンでは主にメンバーの一人として実装作業に集中していましたが、今回は自らチームの中でリーダーシップをとる役割に初挑戦。プロダクト全体の方向性決めから進捗管理まで、全体を俯瞰しながら意思決定を進める責任とやりがいを経験しました。',
        },
        {
          subtitle: 'チームメイトへの役割分担とタスクマネジメントの難しさ',
          description:
            '初めてのリーダー経験ということもあり、「限られた48時間の中で、チームメイト各自にどう役割を振れば最大限に力を発揮してもらえるか」「フロントエンド・AIプロンプト・データ設計の並行開発をどう噛み合わせるか」など、常に頭をフル回転させながら考える場面が多くありました。自分の頭の中にある完成形や優先度をチーム全員に明確に言語化して伝えることの重要性と難しさを痛感しました。',
        },
        {
          subtitle: '次回に向けた改善とチーム開発の学び',
          description:
            '短期間でのアジャイル開発では、タスクの粒度をより細かく切り出し、インターフェースやゴールを序盤で明確に固定しておくことがチームの推進力に直結すると実感。今回の反省と経験を糧に、次回はメンバーの得意領域を引き出しつつ、よりスムーズに自走できるタスク設計とコミュニケーションの仕組みづくりを実践していきます。',
        },
      ],
    },
    disclaimer:
      '※本サービスは、ハッカソン（2026年10月）における研究開発・プロトタイプとして制作された非公式のデモ作品です。掲載されている実在の店舗・施設・自治体等とは一切の提携・公式関係はございません。また、掲載画像は技術検証およびプレゼンテーション目的のサンプル引用です。',
    status: 'published',
    accentColor: 'pop-orange',
  },
];
