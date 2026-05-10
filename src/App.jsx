import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ThemeProvider, useTheme } from './ThemeContext'

const fadeUp = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }
const stagger = { visible: { transition: { staggerChildren: 0.1 } } }

const features = [
  { icon: '🏛️', title: 'Архитектура', desc: 'Авторский проект от бюро мирового уровня' },
  { icon: '🌳', title: 'Приватность', desc: 'Закрытая территория с ландшафтным парком' },
  { icon: '✨', title: 'Отделка', desc: 'Премиальные материалы и итальянская мебель' },
  { icon: '🔐', title: 'Безопасность', desc: 'Многоуровневая система охраны 24/7' },
  { icon: '🅿️', title: 'Паркинг', desc: 'Подземный паркинг с лифтом в квартиру' },
  { icon: '🏊', title: 'Инфраструктура', desc: 'SPA, бассейн, фитнес — всё в вашем доме' },
]

const gallery = [
  '/img/gallery-1.jpg',
  '/img/gallery-2.jpg',
  '/img/gallery-3.jpg',
  '/img/gallery-4.jpg',
]

const heroImg = '/img/hero.jpg'

function ThemeSwitch() {
  const { dark, toggle } = useTheme()
  return (
    <button onClick={toggle} aria-label="Toggle theme"
      className="fixed top-6 right-6 z-50 flex items-center px-1 py-1 rounded-full w-16 h-8 transition-colors duration-300"
      style={{ background: dark ? '#2a2a2a' : '#e0e0e0' }}>
      <motion.div layout className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
        style={{ background: dark ? '#f5f5f5' : '#1a1a1a', marginLeft: dark ? '0px' : 'auto' }}>
        {dark ? '☀️' : '🌙'}
      </motion.div>
    </button>
  )
}

function ParallaxHero() {
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 700], [0, 250])
  const textY = useTransform(scrollY, [0, 500], [0, -80])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <motion.img src={heroImg} alt="Elite residence" style={{ y: imgY }}
        className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/60" />
      <motion.div style={{ y: textY, opacity }} className="relative z-10 text-center px-6 max-w-3xl">
        <motion.p initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8 }}
          className="tracking-[0.3em] uppercase text-sm mb-6 text-white/60">
          Последняя квартира
        </motion.p>
        <motion.h1 initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-6xl font-light leading-tight mb-8 text-white">
          Когда осталось<br />только лучшее
        </motion.h1>
        <motion.p initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/60 text-lg md:text-xl mb-10">
          Единственная оставшаяся резиденция в закрытом клубном доме для тех, кто выбирает исключительное
        </motion.p>
        <motion.a href="#about" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.8, delay: 0.6 }}
          className="inline-block px-10 py-4 tracking-wider uppercase text-sm border border-white/40 text-white/80 hover:bg-white hover:text-black transition-all duration-300">
          Подробнее
        </motion.a>
      </motion.div>
    </section>
  )
}

function GiveawaySection() {
  const [phone, setPhone] = useState('')
  const [stage, setStage] = useState('form') // form | video | result
  const [discount, setDiscount] = useState(null)
  const [usedPhones] = useState(() => {
    try { return JSON.parse(localStorage.getItem('giveaway_phones') || '{}') } catch { return {} }
  })

  const PHONE_NUMBER = '+74951234567'
  const discounts = [3, 5, 7, 10, 12, 15]

  function handleSubmit(e) {
    e.preventDefault()
    if (phone.length < 10) return

    // Check if phone already used
    if (usedPhones[phone]) {
      setDiscount(usedPhones[phone])
      setStage('result')
      return
    }

    // Generate random discount
    const d = discounts[Math.floor(Math.random() * discounts.length)]
    usedPhones[phone] = d
    localStorage.setItem('giveaway_phones', JSON.stringify(usedPhones))
    setDiscount(d)
    setStage('video')
  }

  function handleVideoEnd() {
    setStage('result')
  }

  function handleCall() {
    window.location.href = `tel:${PHONE_NUMBER}`
  }

  return (
    <section id="giveaway" className="py-24 px-6 transition-colors duration-300" style={{ background: 'var(--bg-alt)' }}>
      <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
        variants={fadeUp} transition={{ duration: 0.7 }} className="max-w-2xl mx-auto text-center">
        <p className="tracking-[0.2em] uppercase text-sm mb-4" style={{ color: 'var(--text-muted)' }}>Розыгрыш</p>
        <h2 className="text-3xl md:text-4xl font-light mb-4">Выиграйте скидку на квартиру</h2>
        <p style={{ color: 'var(--text-muted)' }} className="mb-10">
          Введите номер телефона и узнайте вашу персональную скидку
        </p>

        {stage === 'form' && (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
              placeholder="+7 (___) ___-__-__"
              className="flex-1 px-5 py-4 rounded-lg outline-none text-center transition-colors duration-300"
              style={{ background: 'var(--input-bg)', border: '1px solid var(--border)', color: 'var(--text)' }} />
            <button type="submit"
              className="px-8 py-4 rounded-lg font-medium tracking-wider uppercase transition-opacity hover:opacity-80"
              style={{ background: 'var(--text)', color: 'var(--bg)' }}>
              Узнать
            </button>
          </form>
        )}

        {stage === 'video' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full aspect-video rounded-2xl overflow-hidden relative"
            style={{ background: '#000' }}>
            {/* TODO: Replace src with actual video */}
            <video
              className="w-full h-full object-cover"
              autoPlay muted playsInline
              onEnded={handleVideoEnd}
              src="/video/giveaway.mp4"
            />
            {/* Fallback: auto-advance after 5s if no video file */}
            <FallbackTimer onEnd={handleVideoEnd} />
          </motion.div>
        )}

        {stage === 'result' && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}>
            <div className="py-12 px-8 rounded-2xl cursor-pointer hover:scale-[1.02] transition-transform"
              style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
              onClick={handleCall}>
              <p className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>Ваша персональная скидка</p>
              <p className="text-6xl md:text-8xl font-light mb-4">{discount}%</p>
              <p className="text-lg mb-6">на последнюю квартиру в элитном ЖК</p>
              <div className="flex flex-col items-center gap-4">
                <button onClick={handleCall}
                  className="px-8 py-4 rounded-lg font-medium tracking-wider uppercase transition-opacity hover:opacity-80"
                  style={{ background: 'var(--text)', color: 'var(--bg)' }}>
                  📞 Позвонить и забронировать
                </button>
                <div className="mt-4">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=tel:${PHONE_NUMBER}`}
                    alt="QR для звонка" className="w-32 h-32 mx-auto rounded-lg" />
                  <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
                    Наведите камеру для звонка
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}

function FallbackTimer({ onEnd }) {
  useEffect(() => {
    const t = setTimeout(onEnd, 5000)
    return () => clearTimeout(t)
  }, [onEnd])
  return null
}

function Landing() {
  return (
    <div style={{ background: 'var(--bg)', color: 'var(--text)' }} className="font-sans transition-colors duration-300">
      <ThemeSwitch />
      <ParallaxHero />

      {/* About */}
      <section id="about" className="py-24 px-6">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp} transition={{ duration: 0.7 }} className="max-w-3xl mx-auto text-center">
          <p className="tracking-[0.2em] uppercase text-sm mb-4" style={{ color: 'var(--text-muted)' }}>О проекте</p>
          <h2 className="text-3xl md:text-4xl font-light mb-6">Элитный жилой комплекс класса De Luxe</h2>
          <p style={{ color: 'var(--text-muted)' }} className="text-lg leading-relaxed mb-6">
            Закрытый клубный дом в историческом центре города — всего 12 резиденций, каждая из которых
            создана для людей, привыкших к лучшему. Все квартиры проданы, кроме одной — последней и самой
            исключительной.
          </p>
          <p style={{ color: 'var(--text-muted)' }} className="text-lg leading-relaxed">
            Мы разыгрываем право на покупку этой квартиры среди ограниченного круга участников.
            Это не лотерея — это возможность для тех, кто ценит уникальность.
          </p>
        </motion.div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 max-w-6xl mx-auto">
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp} transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-light text-center mb-16">
          Привилегии резидента
        </motion.h2>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          variants={stagger} className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <motion.div key={f.title} variants={fadeUp} transition={{ duration: 0.5 }}
              className="p-8 transition-colors duration-300" style={{ border: '1px solid var(--border)' }}>
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-medium mb-2">{f.title}</h3>
              <p style={{ color: 'var(--text-muted)' }} className="text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Gallery */}
      <section className="py-24 px-6" style={{ background: 'var(--bg-alt)' }}>
        <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }}
          variants={fadeUp} transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-light text-center mb-16">
          Ваша будущая резиденция
        </motion.h2>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}
          variants={stagger} className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {gallery.map((src, i) => (
            <motion.img key={i} src={src} alt={`Interior ${i + 1}`}
              variants={fadeUp} transition={{ duration: 0.6 }}
              className="w-full h-64 md:h-80 object-cover" />
          ))}
        </motion.div>
      </section>

      {/* Giveaway */}
      <GiveawaySection />

      {/* Footer */}
      <footer className="py-8 px-6 text-center text-sm" style={{ borderTop: '1px solid var(--border)', color: 'var(--text-muted)' }}>
        © 2026 Элитный ЖК. Когда осталось только лучшее.
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Landing />
    </ThemeProvider>
  )
}
