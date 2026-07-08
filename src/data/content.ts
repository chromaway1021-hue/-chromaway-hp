// すべてのデータをここで管理（デザインハンドオフ ChromaWay LP.dc.html 準拠）

export const LINE_URL = 'https://s.lmes.jp/landing-qr/2010561705-nUUIhsZc?uLand=mNQYht'
export const MAIL_TO = 'mailto:info@chromaway.jp'

// こんな店舗におすすめです！
export const targets = [
  '本業に集中したいのに、Web対応に時間を取られている方',
  'ホームページやLINEを、作ったまま放置している方',
  '予約・集客・リピートの仕組みを整えたい方',
  'IT・Webを気軽に相談できる相手が欲しい方',
  '複数の業者管理をやめて、窓口を一つにまとめたい方',
  'いま使っている予約管理が使いにくく、使いやすい予約管理システムを探している方',
]

// こんな「お悩み」ありませんか？
export const worries = [
  'ホームページが古いまま放置されている',
  'LINEを作ったけど、活用できていない',
  '予約管理がバラバラで、毎回手間がかかる',
  '修正のたびに費用や見積りが発生する',
  'IT・Webのことを相談できる人がいない',
  '業者が複数で、管理がとにかく大変',
]

// 選ばれる6つの理由
export const points = [
  { num: '01', icon: 'hand',   title: '窓口はひとつだけ',       body: 'HP・LP・LINE・予約・保守まで。担当は一人。「誰に聞けばいい？」がなくなります。' },
  { num: '02', icon: 'repeat', title: '作って終わりにしない',   body: '毎月しっかり改善。新メニューやキャンペーンに合わせて、ずっと最新の状態に。' },
  { num: '03', icon: 'hand',   title: 'IT知識ゼロでもOK',       body: '更新も操作もこちらで対応。あなたはお店の本業に集中できます。' },
  { num: '04', icon: 'wallet', title: '初期費用0円・縛りなし',  body: 'はじめやすく、やめやすく。月額39,800円で必要なものがすべて含まれます。' },
  { num: '05', icon: 'clock',  title: '24時間いつでも予約',     body: '営業時間外も予約を取りこぼさない。お店が休みの間も予約が入ります。' },
  { num: '06', icon: 'spark',  title: '既存サービスを活かせる', body: 'Squareやホットペッパーと併用OK。今の環境を無駄にしません。' },
]

// 集客〜リピートの導線
export const funnel = [
  { num: '01', icon: 'megaphone', label: '広告・SNS', arrow: true },
  { num: '02', icon: 'globe',     label: 'HP・LP',    arrow: true },
  { num: '03', icon: 'chat',      label: 'LINE登録',  arrow: true },
  { num: '04', icon: 'calendar',  label: '予約',      arrow: true },
  { num: '05', icon: 'store',     label: '来店',      arrow: true },
  { num: '06', icon: 'wallet',    label: '決済',      arrow: true },
  { num: '07', icon: 'star',      label: '口コミ',    arrow: true },
  { num: '08', icon: 'repeat',    label: 'リピート',  arrow: false },
]

// サービス内容（5領域）
export const services = [
  { num: '01', icon: 'globe',    title: 'ホームページ管理',   items: ['更新・お知らせ投稿', '画像・写真の変更', 'メニュー追加', 'スマホ最適化'] },
  { num: '02', icon: 'target',   title: 'LP制作・改善',       items: ['キャンペーンLP', '求人LP', '新メニューLP', '広告用ページ'] },
  { num: '03', icon: 'chat',     title: 'LINE公式アカウント', items: ['リッチメニュー設計', 'クーポン・自動返信', '来店後フォロー', '配信導線の構築'] },
  { num: '04', icon: 'calendar', title: '予約管理システム',   items: ['24時間予約受付', 'スタッフ・メニュー管理', 'スマホで管理', '予約枠の自動調整'] },
  { num: '05', icon: 'shield',   title: '保守・相談',         items: ['サーバー・ドメイン管理', 'SSL対応', '修正相談', '運用サポート'] },
]

// 予約フロー チェックリスト
export const reservation = [
  'メニューごとの施術時間を設定',
  'スタッフごとの受付時間を設定',
  '1人営業〜複数スタッフまで対応',
  '予約可能枠を自動で調整',
  'スマホで予約確認・変更',
  '売上データの確認',
  '物販の登録も可能',
  '営業日・休業日の設定',
]

// LINE活用タイル（\n はタイル内改行）
export const lineUses = [
  '初回来店後の\nフォロー',
  'クーポン配信',
  '次回予約の案内',
  '口コミ依頼',
  'キャンペーン告知',
  'リッチメニュー\n設計',
]

// 料金に含まれるもの
export const included = ['ホームページ管理', 'LP制作・改善', 'LINE構築・運用', '予約システム利用', '保守・サーバー管理', '月次改善サポート']

// 導入までの流れ
export const steps = [
  { n: '1', title: '無料相談',       body: 'まずはお気軽に。現状の課題やご要望をお聞かせください。', line: true },
  { n: '2', title: '現状ヒアリング', body: '既存のHP・LINE・予約環境を確認し、最適な進め方をご提案します。', line: true },
  { n: '3', title: '導線設計',       body: '集客〜リピートまで、売上につながる仕組みを設計します。', line: true },
  { n: '4', title: '制作・初期設定', body: 'HP・LP・LINE・予約システムをまとめて構築します。', line: true },
  { n: '5', title: '公開・運用開始', body: '公開後はすぐに運用スタート。予約もLINEも動き出します。', line: true },
  { n: '6', title: '毎月改善',       body: '毎月しっかり改善を続けて、お店の成長に伴走します。', line: false },
]

// お客様の声
export const voices = [
  { quote: '別々の業者に頼んでいたのが、一本化できて本当に楽になりました。予約もLINEも全部任せられます。', name: '佐藤 美咲 様', role: '美容室オーナー' },
  { quote: 'ITが苦手な私でも、更新は全部やってもらえる。お店の接客に集中できるようになりました。', name: '田中 健一 様', role: '整体院 院長' },
  { quote: '毎月ちゃんと改善してくれるので、ホームページが生きている感覚。新規予約も増えました。', name: '鈴木 彩 様', role: 'ネイルサロン経営' },
]

// FAQ
export const faqs = [
  { q: '既存のホームページがあっても利用できますか？', a: '可能です。既存サイトの改善、または新規制作のどちらにも対応できます。' },
  { q: 'Squareやホットペッパーと併用できますか？', a: '可能です。決済や集客媒体は既存サービスを活かしながら、予約・LINE・HPの導線を整えます。' },
  { q: 'ITが苦手でも大丈夫ですか？', a: '大丈夫です。操作や更新も含めて、こちらでサポートします。' },
  { q: '月額費用には何が含まれますか？', a: 'HP管理、LP改善、LINE運用、予約システム、保守、相談サポートがすべて含まれます。' },
  { q: '最低契約期間はありますか？', a: 'ありません。継続の縛りはなく、ご状況に合わせていつでも見直し・解約いただけます。' },
]
