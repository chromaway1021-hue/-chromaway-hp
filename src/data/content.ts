// すべてのデータをここで管理

export const LINE_URL = 'https://s.lmes.jp/landing-qr/2010561705-nUUIhsZc?uLand=mNQYht'

export const industries = ['美容室','エステサロン','ネイルサロン','整体・整骨院','リラクゼーション','パーソナルジム','個人サロン','小規模クリニック']

export const pains = [
  { no: '01', icon: 'globe', text: 'ホームページが古いまま放置されている' },
  { no: '02', icon: 'chat',  text: 'LINEを作ったけど、活用できていない' },
  { no: '03', icon: 'calendar', text: '予約管理がバラバラで、毎回面倒' },
  { no: '04', icon: 'yen',  text: '修正のたびに費用や見積りが発生する' },
  { no: '05', icon: 'help', text: 'IT・Webのことを相談できる人がいない' },
  { no: '06', icon: 'layers', text: '業者が複数で、管理がとにかく大変' },
]

export const scattered = [
  { icon: 'globe',    label: 'HP制作会社',  rot: '-3deg' },
  { icon: 'chat',     label: 'LINE',         rot: '2deg' },
  { icon: 'calendar', label: '予約システム', rot: '-2deg' },
  { icon: 'server',   label: 'サーバー',     rot: '3deg' },
  { icon: 'megaphone',label: '広告',         rot: '-2deg' },
  { icon: 'mobile',   label: 'SNS',          rot: '2deg' },
]

export const funnel = [
  { num: '01', icon: 'megaphone', label: '広告・SNS' },
  { num: '02', icon: 'globe',     label: 'HP・LP' },
  { num: '03', icon: 'chat',      label: 'LINE登録' },
  { num: '04', icon: 'calendar',  label: '予約' },
  { num: '05', icon: 'store',     label: '来店' },
  { num: '06', icon: 'card',      label: '決済' },
  { num: '07', icon: 'star',      label: '口コミ' },
  { num: '08', icon: 'repeat',    label: 'リピート' },
]

export const services = [
  { icon: 'globe',    title: 'ホームページ管理',    items: ['更新・お知らせ投稿','画像・写真の変更','メニュー追加','スマホ最適化'] },
  { icon: 'target',   title: 'LP制作・改善',        items: ['キャンペーンLP','求人LP','新メニューLP','広告用ページ'] },
  { icon: 'chat',     title: 'LINE公式アカウント',  items: ['リッチメニュー設計','クーポン・自動返信','来店後フォロー','配信導線の構築'] },
  { icon: 'calendar', title: '予約管理システム',    items: ['24時間予約受付','スタッフ・メニュー管理','スマホで管理','売上レポート自動生成'] },
  { icon: 'shield',   title: '保守・相談',          items: ['サーバー・ドメイン管理','SSL対応','修正相談','運用サポート'] },
]

export const reservationFeatures = [
  'メニューごとの施術時間を設定',
  'スタッフごとの受付時間を設定',
  '1人営業〜複数スタッフまで対応',
  '予約可能枠を自動で調整',
  'スマホで予約確認・変更',
  '営業日・休業日の設定',
  'クーポン・回数券に対応',
]

export const lineUses = ['初回来店後のフォロー','クーポン配信','次回予約の案内','口コミ依頼','キャンペーン告知','リッチメニュー設計']

export const improveItems = ['新メニュー追加','キャンペーン反映','写真差し替え','料金変更','求人ページ追加','広告用LP作成']

export const compareRows = [
  { label: 'ホームページ管理',    a: true,  b: false, c: false },
  { label: 'LP制作・改善',        a: true,  b: false, c: false },
  { label: 'LINE運用',            a: false, b: false, c: true },
  { label: '予約管理',            a: false, b: true,  c: false },
  { label: 'サーバー・保守',      a: true,  b: false, c: false },
  { label: '相談窓口の一本化',    a: false, b: false, c: false },
  { label: '毎月の改善サポート',  a: false, b: false, c: false },
]

export const voices = [
  { quote: '別々の業者に頼んでいたのが、一本化できて本当に楽になりました。予約もLINEも全部任せられます。', name: '佐藤 美咲 様', role: '美容室オーナー', img: '/assets/voice-1.png' },
  { quote: 'ITが苦手な私でも、更新は全部やってもらえる。お店の接客に集中できるようになりました。', name: '田中 健一 様', role: '整体院 院長', img: '/assets/voice-2.png' },
  { quote: '毎月ちゃんと改善してくれるので、ホームページが「生きている」感覚があります。新規予約も増えました。', name: '鈴木 彩 様', role: 'ネイルサロン経営', img: '/assets/voice-3.png' },
]

export const included = ['ホームページ管理','LP制作・改善','LINE構築・運用','予約システム利用','保守・サーバー管理','月次改善サポート']

export const steps = [
  { n: '1', title: '無料相談' },
  { n: '2', title: '現状ヒアリング' },
  { n: '3', title: '導線設計' },
  { n: '4', title: '制作・初期設定' },
  { n: '5', title: '公開・運用開始' },
  { n: '6', title: '毎月改善' },
]

export const faqs = [
  { q: '既存のホームページがあっても利用できますか？', a: '可能です。既存サイトの改善、または新規制作のどちらにも対応できます。' },
  { q: 'Squareやホットペッパーと併用できますか？', a: '可能です。決済や集客媒体は既存サービスを活かしながら、予約・LINE・HPの導線を整えます。' },
  { q: 'ITが苦手でも大丈夫ですか？', a: '大丈夫です。操作や更新も含めて、こちらでサポートします。' },
  { q: '月額費用には何が含まれますか？', a: 'HP管理、LP改善、LINE運用、予約システム、保守、相談サポートがすべて含まれます。' },
  { q: '最低契約期間はありますか？', a: 'ありません。継続の縛りはなく、ご状況に合わせていつでも見直し・解約いただけます。' },
]
