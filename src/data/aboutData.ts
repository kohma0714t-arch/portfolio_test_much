import { TimelineItem } from '../types/portfolio';

export const coreValues = [
  {
    title: 'Student Curiosity',
    subtitle: '知的好奇心と行動力',
    description:
      '新しい技術やツールに躊躇せず飛び込み、まずは手を動かして動くものを作る。学生ならではの柔軟さと熱量を最大の武器にしています。',
    accentColor: 'border-pop-blue text-pop-blue',
  },
  {
    title: 'AI-Native Craft',
    subtitle: 'AIと共創する高速開発',
    description:
      'AIを単なる補助ではなく開発パートナーとして位置づけ、仕様策定からプロトタイピングまで圧倒的なスピードで形にします。',
    accentColor: 'border-pop-orange text-pop-orange',
  },
  {
    title: 'Detail & Touch',
    subtitle: '手触りとUI/UXへのこだわり',
    description:
      '「動けばいい」で終わらせず、触れたときの気持ちよさ、見やすいレイアウト、心地よいマイクロインタラクションに妥協しません。',
    accentColor: 'border-pop-mint text-pop-mint',
  },
];

export const timelineData: TimelineItem[] = [
  {
    period: '2025.04',
    title: '大学入学（情報工学専攻）',
    subtitle: 'コンピュータサイエンスの探求開始',
    description:
      'アルゴリズム、データ構造、C言語など基礎を学びつつ、React NativeやTypeScriptによるアプリ開発の独学を開始。',
  },
  {
    period: '2026.07',
    title: 'ハッカソン 優秀賞 受賞',
    subtitle: '生成AI Procthon 2026 チーム「岡山ゴミ箱探検隊」',
    description:
      'チーム開発ハッカソンに参加。迅速なUIプロトタイピングと実装を行い、アイデアと完成度が高く評価され優秀賞を受賞。',
    badge: 'Award',
  },
  {
    period: '2026.10',
    title: 'DatePlanner 開発',
    subtitle: 'ハッカソン初のチームリーダーとして48時間でAIサービスを制作',
    description:
      '玉野・渋川エリアのデートコースをGemini AIが提案するWebアプリを企画・開発。役割分担とタスク設計を主導。',
    badge: 'Web',
  },
  {
    period: '2026.11 - 12',
    title: 'Stack 開発・LT発表',
    subtitle: 'タスクと学びが一冊の本になって積み上がるモバイルアプリ',
    description:
      'Expo・React Native・Zustand・Zodを用い、作業机の栞と3つの製本モードを備えた内省型タスク管理アプリを設計・実装。',
    badge: 'Mobile App',
  },
  {
    period: '2026.12',
    title: 'アストラル・クロニクル 開発',
    subtitle: '縦画面リアルタイムCTハック＆スラッシュRPG',
    description:
      'HTML5 2D Canvas・React・Cloudflare Workers・Supabaseを組み合わせ、スキル連携・ガード駆け引き・装備厳選を備えたWebゲームを開発。',
    badge: 'Game',
  },
  {
    period: '2026.12',
    title: 'ポートフォリオ刷新',
    subtitle: 'Paper & Toybox：シンプルと遊び心の両立',
    description:
      '自身の開発ストーリーと制作物をより直感的に伝えるため、余白を活かした紙面にスプリング物理のインタラクションを融合したサイトへ刷新。',
    badge: 'Current',
  },
];
