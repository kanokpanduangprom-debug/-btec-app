'use client';

export default function Home() {
  return (
    <div className="site-root">
      <header className="site-header">
        <div className="brand-group">
          <span className="eyebrow">บริการออนไลน์</span>
          <div className="brand">รับซ่อมอุปกรณ์ไอที</div>
        </div>
        <a className="btn primary header-action" href="#contact">
          แจ้งซ่อมเลย
        </a>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow">แจ้งซ่อมง่าย ติดตามสถานะได้</span>
            <h1>ระบบรับซ่อมอุปกรณ์ไอทีออนไลน์ พร้อมรับ-ส่งถึงบ้าน</h1>
            <p>
              แจ้งซ่อมผ่านมือถือได้ทันที พร้อมทีมช่างมืออาชีพดูแลทั้งคอมพิวเตอร์,
              โน้ตบุ๊ก แท็บเล็ต และโทรศัพท์มือถือ
            </p>
            <div className="hero-cta">
              <a className="btn primary" href="#contact">แจ้งซ่อม</a>
              <a className="btn secondary" href="#services">ดูบริการ</a>
            </div>
          </div>

          <div className="hero-sidebar">
            <div className="hero-card">
              <strong>8,500+</strong>
              <p>งานซ่อมสำเร็จพร้อมลูกค้าพึงพอใจ</p>
            </div>
            <div className="hero-card">
              <strong>รับ-ส่งถึงบ้าน</strong>
              <p>ไม่ต้องเดินทาง สะดวกและปลอดภัย</p>
            </div>
            <div className="hero-card">
              <strong>รับประกันชัดเจน</strong>
              <p>ซ่อมเสร็จพร้อมรับประกันหลังงาน</p>
            </div>
          </div>
        </section>

        <section id="services" className="services">
          <div className="section-heading">
            <h2>บริการของเรา</h2>
            <p>บริการครบทั้งฮาร์ดแวร์และซอฟต์แวร์ ตอบโจทย์ทุกอุปกรณ์ไอที</p>
          </div>
          <ul className="service-list">
            <li className="service-card">
              <strong>ตรวจเช็คระบบ</strong>
              <span>วิเคราะห์ปัญหาและตรวจเช็คทุกอาการอย่างละเอียด</span>
            </li>
            <li className="service-card">
              <strong>เปลี่ยนอะไหล่</strong>
              <span>อะไหล่แท้หรือเทียบคุณภาพสูง พร้อมติดตั้งโดยช่าง</span>
            </li>
            <li className="service-card">
              <strong>กู้ข้อมูล</strong>
              <span>กู้ข้อมูลจาก HDD, SSD, โทรศัพท์ และแล็ปท็อปอย่างปลอดภัย</span>
            </li>
            <li className="service-card">
              <strong>อัพเกรด-ติดตั้ง</strong>
              <span>ติดตั้งซอฟต์แวร์ อัพเกรด RAM และเพิ่มพื้นที่เก็บข้อมูล</span>
            </li>
          </ul>
        </section>

        <section className="why">
          <div className="section-heading">
            <h2>ทำไมต้องเลือกเรา</h2>
            <p>ออกแบบมาเพื่อมือถือ ใช้งานง่าย ติดตามสถานะได้ทุกขั้นตอน</p>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <strong>แจ้งงานได้ทันที</strong>
              <p>กรอกข้อมูลง่ายผ่านมือถือ ไม่ต้องดาวน์โหลดแอป</p>
            </div>
            <div className="why-card">
              <strong>ติดตามสถานะ</strong>
              <p>รู้สถานะงานซ่อมและกำหนดส่งคืนได้ชัดเจน</p>
            </div>
            <div className="why-card">
              <strong>ช่างเชี่ยวชาญ</strong>
              <p>ทีมช่างมืออาชีพดูแลทั้ง Mac, Windows, Android และ iOS</p>
            </div>
          </div>
        </section>

        <section className="process">
          <div className="section-heading">
            <h2>ขั้นตอนการใช้งาน</h2>
            <p>เพียง 4 ขั้นตอน ก็จัดการงานซ่อมได้อย่างรวดเร็ว</p>
          </div>
          <ol className="steps">
            <li>
              <strong>1</strong>
              <div>แจ้งอาการหรือเลือกบริการออนไลน์</div>
            </li>
            <li>
              <strong>2</strong>
              <div>เลือกวันรับ-ส่งหรือเข้าศูนย์บริการ</div>
            </li>
            <li>
              <strong>3</strong>
              <div>ช่างตรวจเช็ค แจ้งราคาพร้อมอนุมัติ</div>
            </li>
            <li>
              <strong>4</strong>
              <div>ซ่อมเสร็จ ส่งคืนพร้อมรับประกัน</div>
            </li>
          </ol>
        </section>

        <section id="contact" className="contact">
          <div className="section-heading">
            <h2>แจ้งซ่อม / ติดต่อทีมช่าง</h2>
            <p>กรอกแบบฟอร์มด้านล่าง หรือโทรหาเราเพื่อเริ่มงานซ่อมทันที</p>
          </div>
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <label>
              ชื่อ-นามสกุล
              <input name="name" type="text" placeholder="เช่น สมชาย ใจดี" />
            </label>
            <label>
              เบอร์ติดต่อ
              <input name="phone" type="tel" placeholder="081-234-5678" />
            </label>
            <label>
              อุปกรณ์และอาการ
              <textarea name="issue" placeholder="ระบุประเภทอุปกรณ์และปัญหา" />
            </label>
            <div className="form-actions">
              <button className="btn primary" type="submit">ส่งคำขอ</button>
              <button className="btn secondary" type="button">โทรหาเรา</button>
            </div>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <small>© {new Date().getFullYear()} ระบบรับซ่อมอุปกรณ์ไอทีออนไลน์</small>
      </footer>
    </div>
  );
}
