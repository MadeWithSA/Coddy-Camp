import { useEffect, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { SHOP } from '../data.js'

export default function Coinshop() {
  const [balance, setBalance] = useState(500)
  const [toast, setToast] = useState('')

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(''), 2600)
    return () => clearTimeout(t)
  }, [toast])

  const buy = (item) => {
    if (balance >= item.price) {
      setBalance(balance - item.price)
      setToast(`🎉 ${item.name} uchun buyurtma qabul qilindi!`)
    } else {
      setToast("😅 Coin yetarli emas. Ko'proq o'rganing va coin yig'ing!")
    }
  }

  return (
    <>
      <div className="page-head">
        <div className="container">
          <h1>Coinshop</h1>
          <p>Darslarda yig'gan coinlaringizni sovg'alarga almashtiring!</p>
          <p style={{ marginTop: 14 }}>
            <span className="coins-balance">🪙 Balans: {balance} coin</span>
          </p>
        </div>
      </div>
      <section>
        <div className="container">
          <div className="cards">
            {SHOP.map((item, i) => (
              <Reveal key={item.name} delay={(i % 4) * 90}>
                <div className="card" style={{ textAlign: 'center' }}>
                  <div className="coin">{item.icon}</div>
                  <h3>{item.name}</h3>
                  <div className="price">🪙 {item.price} coin</div>
                  <button className="btn btn-primary" onClick={() => buy(item)}>
                    Olish
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {toast && <div className="toast" key={toast}>{toast}</div>}
    </>
  )
}
