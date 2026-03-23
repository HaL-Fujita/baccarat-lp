import { motion } from 'framer-motion'
import { Zap, Palette, BarChart3, Shield } from 'lucide-react'

const serif = "font-['Instrument_Serif'] italic"

const floatingCards = [
  { suit: '♠️', top: '15%', left: '8%', size: 'text-5xl' },
  { suit: '♥️', top: '25%', right: '10%', size: 'text-6xl' },
  { suit: '♣️', top: '60%', left: '5%', size: 'text-4xl' },
  { suit: '♦️', top: '70%', right: '7%', size: 'text-5xl' },
  { suit: '♠️', top: '40%', left: '85%', size: 'text-3xl' },
  { suit: '♥️', top: '80%', left: '15%', size: 'text-4xl' },
]

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex justify-center mb-6">
      <span className="liquid-glass rounded-full px-5 py-2 text-sm text-white/70">{children}</span>
    </div>
  )
}

/* NAVBAR */
function Navbar() {
  const links = ['Home', '必勝法', '実績', '理論', '料金']
  return (
    <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 py-4">
      <div className={`text-xl font-semibold ${serif} text-white`}>♠️ BaccaratAI</div>
      <div className="hidden md:flex liquid-glass rounded-full px-2 py-1.5 gap-1">
        {links.map((l) => (
          <button key={l} className="px-4 py-1.5 rounded-full text-sm text-white/70 hover:text-white hover:bg-white/10 transition">
            {l}
          </button>
        ))}
      </div>
      <button className="bg-white text-black rounded-full px-5 py-2 text-sm font-semibold hover:bg-white/90 transition">
        今すぐ勝つ
      </button>
    </nav>
  )
}

/* HERO */
function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(200,160,60,0.15)_0%,_transparent_70%)]" />
      {floatingCards.map((c, i) => (
        <span
          key={i}
          className={`floating-card absolute ${c.size} opacity-10 select-none pointer-events-none`}
          style={{ top: c.top, left: (c as any).left, right: (c as any).right }}
        >
          {c.suit}
        </span>
      ))}
      <div className="relative z-10 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="flex justify-center mb-8">
          <span className="liquid-glass rounded-full px-5 py-2 text-sm text-white/70">
            🤖 AI搭載 — バンカーを予測します（たぶん）
          </span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className={`${serif} text-5xl md:text-[5rem] leading-tight text-white mb-4`}
        >
          バカラで負けない唯一の方法
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-white/50 text-sm mb-6">
          ※ただし勝てるとは言っていない
        </motion.p>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="text-white/70 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          AIが数兆件のバカラ結果を学習。導き出した答えは「運」でした。でも、見た目だけは完璧です。
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="liquid-glass-strong rounded-full px-8 py-3 text-white font-semibold hover:bg-white/15 transition">
            必勝法を入手する（無料）
          </button>
          <button className="text-white/50 hover:text-white transition text-sm">
            負けた実績を見る →
          </button>
        </motion.div>
      </div>
    </section>
  )
}

/* PARTNERS */
function Partners() {
  const partners = ['マカオ', 'モナコ', 'ラスベガス', '近所のパチンコ屋', '実家の茶の間']
  return (
    <section className="px-6 md:px-16 py-16 border-t border-white/10">
      <Badge>信頼のパートナー</Badge>
      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
        {partners.map((p) => (
          <span key={p} className={`${serif} text-xl md:text-2xl text-white/40`}>{p}</span>
        ))}
      </div>
    </section>
  )
}

/* HOW IT WORKS */
function HowItWorks() {
  return (
    <section className="px-6 md:px-16 py-20">
      <Badge>仕組み</Badge>
      <h2 className={`${serif} text-3xl md:text-5xl text-white text-center mb-6`}>
        負け方は3通り。勝ち方は0通り。
      </h2>
      <p className="text-white/60 text-center max-w-2xl mx-auto mb-10 leading-relaxed">
        STEP 1: AIが予測する。STEP 2: あなたがベットする。STEP 3: カジノが勝つ。完璧なプロセスです。
      </p>
      <div className="flex justify-center">
        <button className="liquid-glass-strong rounded-full px-8 py-3 text-white font-semibold hover:bg-white/15 transition">
          この仕組みを信じる
        </button>
      </div>
    </section>
  )
}

/* FEATURES CHESS */
function FeaturesChess() {
  return (
    <section className="px-6 md:px-16 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
        <div className="text-left">
          <h3 className={`${serif} text-2xl md:text-4xl text-white mb-4`}>AIが過去のデータを完全解析。</h3>
          <p className="text-white/60 leading-relaxed">
            バカラの結果はランダムです。しかし本ツールは、ランダムに見える結果の中から、ランダムなパターンを、ランダムに発見します。
          </p>
        </div>
        <div className="liquid-glass rounded-2xl h-48 md:h-64 flex items-center justify-center">
          <span className="text-6xl opacity-30">🎰</span>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="liquid-glass rounded-2xl h-48 md:h-64 flex items-center justify-center order-2 md:order-1">
          <span className="text-6xl opacity-30">📊</span>
        </div>
        <div className="text-left order-1 md:order-2">
          <h3 className={`${serif} text-2xl md:text-4xl text-white mb-4`}>リアルタイム予測（±100%の誤差あり）</h3>
          <p className="text-white/60 leading-relaxed">
            精度は常に50%前後で安定しています。コインを投げても同じ精度が出ます。
          </p>
        </div>
      </div>
    </section>
  )
}

/* FEATURES GRID */
const features = [
  { icon: Zap, title: '爆速で全財産を失う', desc: '他のどの方法より効率的に資金を溶かせます' },
  { icon: Palette, title: 'こだわりのUI', desc: '負けた瞬間も美しく表示されます' },
  { icon: BarChart3, title: '根拠のある敗北', desc: 'グラフで可視化するので、なぜ負けたか分かります（役立たない）' },
  { icon: Shield, title: '安心のセキュリティ', desc: 'あなたの損失データは暗号化されて保護されます' },
]

function FeaturesGrid() {
  return (
    <section className="px-6 md:px-16 py-20">
      <Badge>選ばれる理由</Badge>
      <h2 className={`${serif} text-3xl md:text-4xl text-white text-center mb-12`}>ちがいは、ごまかし方にある。</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f) => (
          <div key={f.title} className="liquid-glass rounded-2xl p-6 text-left">
            <f.icon className="w-8 h-8 text-white/60 mb-4" />
            <h4 className="text-white font-semibold mb-2">{f.title}</h4>
            <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* STATS */
const stats = [
  { value: '2兆回', label: 'AI学習済みバカラ結果' },
  { value: '50%', label: '予測精度（コイン並み）' },
  { value: '¥0', label: 'ユーザーの平均収益' },
  { value: '5秒', label: '全財産を失う平均時間' },
]

function Stats() {
  return (
    <section className="px-6 md:px-16 py-20">
      <div className="liquid-glass rounded-3xl p-10 md:p-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className={`${serif} text-4xl md:text-5xl text-white mb-2`}>{s.value}</div>
              <div className="text-white/50 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* TESTIMONIALS */
const testimonials = [
  { name: '田中 誠', title: '元会社員', quote: '使う前から負けていました。でも負け方が洗練されました。' },
  { name: '鈴木 K', title: 'フリーランス', quote: 'AIの予測が外れるたびに学びがありました。主に「賭けるな」という学びです。' },
  { name: '匿名希望', title: 'カジノ常連', quote: 'このサービスのおかげで、妻に怒られる回数が増えました。★5' },
]

function Testimonials() {
  return (
    <section className="px-6 md:px-16 py-20">
      <Badge>ユーザーの声</Badge>
      <h2 className={`${serif} text-3xl md:text-4xl text-white text-center mb-12`}>みなさん正直です。</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t) => (
          <div key={t.name} className="liquid-glass rounded-2xl p-8 text-left">
            <p className="text-white/70 mb-6 leading-relaxed italic">"{t.quote}"</p>
            <div>
              <div className="text-white font-semibold">{t.name}</div>
              <div className="text-white/40 text-sm">{t.title}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* CTA FOOTER */
function CtaFooter() {
  return (
    <section className="px-6 md:px-16 py-20 border-t border-white/10">
      <h2 className={`${serif} text-3xl md:text-5xl text-white text-center mb-4`}>
        まだ諦めてないの？ 偉いね。
      </h2>
      <p className="text-white/60 text-center max-w-xl mx-auto mb-10 leading-relaxed">
        無料相談受付中。ただし「勝てますか？」という質問には答えられません。
      </p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
        <button className="liquid-glass-strong rounded-full px-8 py-3 text-white font-semibold hover:bg-white/15 transition">
          とりあえず試してみる
        </button>
        <button className="text-white/50 hover:text-white transition text-sm">
          損失の試算を見る →
        </button>
      </div>
      <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-white/30 text-sm">
        <span>© 2026 BaccaratAI（責任は持ちません）</span>
        <div className="flex gap-6 mt-4 md:mt-0">
          <span className="hover:text-white/60 cursor-pointer transition">プライバシー</span>
          <span className="hover:text-white/60 cursor-pointer transition">利用規約</span>
          <span className="hover:text-white/60 cursor-pointer transition">返金不可ポリシー</span>
        </div>
      </div>
    </section>
  )
}

/* APP */
export default function App() {
  return (
    <div className="bg-black min-h-screen text-white" style={{ fontFamily: 'Barlow, sans-serif' }}>
      <Navbar />
      <Hero />
      <Partners />
      <HowItWorks />
      <FeaturesChess />
      <FeaturesGrid />
      <Stats />
      <Testimonials />
      <CtaFooter />
    </div>
  )
}
