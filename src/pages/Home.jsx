import React from 'react';
import './Home.css';

const Home = () => {

  const programData = [
    { day: "1", title: "Tanishuv va 'Sirli Quti'", description: "Bolalar jamoalarga bo'linadi va birinchi sayaohat kvest topshiriqlarini 'Sirli Quti' ichidagi qog'ozda yozilgan yozuv orqali yechishadi." },
    { day: "2", title: "Tabiat bo'ylab sayohat", description: "Oromgoh hududidan uncha uzoq bo'lmagan joylarga sayohat qiladi , ko'plab hayvonlar va o'simliklar bilan tanishishadi." },
    { day: "3", title: "Tajriba qilish", description: "Bu vaqtda bolalar Kundalik hayotda uchraydigan xavfsiz o'zgarishlar va kashfiyotlar qiladi yani ranglar o'zgarishini kuzatishadi va qiziqarli va fantastik tajribalar qilisha." },
    { day: "4", title: "O'rmon bo'ylab sayohat", description: "Bunda bolalar o'zlari qayerga borishni tanlaydi va o'rmon bo'ylab sayohat qiladi bu vaqtda lagerdan ozgina uzoqlashadi lekin bizda lagerga olib boradigan va ko'rsatkichli  yo'l bo'ladi" },
    { day: "5", title: "Sayohatdan keyingi Kvest (Savol)", description: "Lager hududidan ucha uzoqda bo'lmagan joyda yashirilgan hayvonlar va o'simliklarni xarita yordamida qidirib topish va yakuniy Topshiriqni bajarish." },
    { day: "6", title: "Yosh Olimlar Taqdimoti", description: "Hafta davomida o'rganilgan darsliklar va loyihalarni kichik ko'rgazma hamda IT taqdimotlar shaklida namoyish etish." }
  ];

  return (
    <div className="lager-container">

      <section className="lager-hero">
        <div className="hero-content">
          <span className="badge">Yozgi Oromgoh — 2026</span>
          <h1 className="hero-title">SMART SCIENCE LAGERI</h1>
          <p className="hero-subtitle">
            Biologiya va Kimyo fanlarini eng zamonaviy va interaktiv metodlar bilan yozgi ta'tilda sarguzasht sifatida o'rganing!
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Lagerga Joy Band Qilish</button>
            <button className="btn-secondary">Dastur Bilan Tanishish</button>
          </div>
        </div>
      </section>

      <section id="stats" className="lager-stats-wrapper">
        <div className="lager-stats-container">
          <div className="stat-card"><h3>500+</h3><p>O'quvchilar</p></div>
          <div className="stat-card"><h3>30+</h3><p>Darsliklar</p></div>
          <div className="stat-card"><h3>12+</h3><p>Mentorlar</p></div>
          <div className="stat-card"><h3>100%</h3><p>Natija</p></div>
        </div>
      </section>

      <section id="program" className="lager-program-section">
        <div className="section-header">
          <h2>Bizning Lager Dasturimiz</h2>
          <div className="line"></div>
          <p>6 kun davomida bolalar zerikarli ma'ruzalardan uzoqlashib, amaliy tajribalar dunyosiga sho'ng'iydilar.</p>
        </div>

        <div className="program-grid">
          {programData.map((item, index) => (
            <div className="program-card" key={index}>
              <div className="card-day">{item.day}-kun</div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-desc">{item.description}</p>
              <div className="card-footer">
                <span>Interaktiv metodlar</span>
                <span className="tag">5E Metodi</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '60px 20px', backgroundColor: '#f4f6f9' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', padding: '35px', borderRadius: '12px', backgroundColor: 'white', boxShadow: '0px 10px 30px rgba(0, 0, 0, 0.08)', width: '100%', maxWidth: '400px' }}>
          <h2 style={{ textAlign: 'center', margin: '0 0 10px 0', color: '#333', fontSize: '24px', fontWeight: 'bold' }}>Tizimga kirish</h2>
          <p style={{ textAlign: 'center', color: '#666', margin: '0 0 10px 0', fontSize: '14px' }}>Lager tizimiga kirish uchun ma'lumotlarni kiriting</p>
          
          <input type="text" placeholder="Akkaunt (Username)" style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', width: '100%', boxSizing: 'border-box', fontSize: '15px' }} />
          <input type="text" placeholder="Ism va Familiya" style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', width: '100%', boxSizing: 'border-box', fontSize: '15px' }} />
          <input type="password" placeholder="Parol" style={{ padding: '12px', borderRadius: '6px', border: '1px solid #ccc', width: '100%', boxSizing: 'border-box', fontSize: '15px' }} />
          
          <button style={{ padding: '12px 20px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', width: '100%', fontWeight: 'bold', fontSize: '16px', marginTop: '10px', transition: '0.2s' }}>
            Kirish
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;