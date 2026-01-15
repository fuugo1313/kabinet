import React, { useState, useRef } from 'react';
import './App.css';

function MilitaryProfile() {
  // Nomzod ma'lumotlari
  const [candidate, setCandidate] = useState({
    fullName: "Olimov Alijon To'lqin o'g'li",
    birthDate: "1998-05-15",
    age: 26,
    birthPlace: "Toshkent viloyati, Parkent tumani",
    nationality: "O'zbek",
    education: "Toshkent Davlat Texnika Universiteti, Axborot texnologiyalari fakulteti",
    degree: "Bakalavr",
    specialization: "Axborot xavfsizligi",
    militaryRank: "Kursant",
    militarySpecialty: "Kompyuter texnikasi bo'yicha mutaxassis",
    fitnessLevel: "Yuqori",
    bloodType: "A(II) Rh+",
    height: 178,
    weight: 72,
    maritalStatus: "Bo'ydoq",
    phone: "+99890 123 45 67",
    email: "alijon.olimov@example.uz",
    address: "Toshkent sh., Mirzo Ulug'bek tumani, Navoiy ko'chasi, 45-uy",
    medicalStatus: "Sog'lom",
    previousService: null,
    pnfl: "12345678901234",
    passportSeries: "AA",
    passportNumber: "1234567",
    driverLicense: "AB1234567",
    skills: ["Dasturlash", "Tarmoq administrirovkasi", "Kiberxavfsizlik asoslari", "Ingliz tili", "Jismoniy tayyorgarlik"],
    awards: ["Jismoniy tayyorgarlik chempioni", "Vatanparvarlik o'quv kursi sertifikati"],
    nationalCertificates: ["IELTS 7.0", "CEH (Certified Ethical Hacker)", "Cisco CCNA"],
    familyMembers: [
      { 
        name: "Olimov To'lqin Sobirovich", 
        relation: "Ota", 
        pnfl: "12345678901235",
        birthPlace: "Toshkent viloyati",
        occupation: "Muhandis",
        workplace: "Toshkent Metro Qurilish",
        residence: "Toshkent sh., Mirzo Ulug'bek tumani",
        married: true
      },
      { 
        name: "Olimova Gulnora Rahimovna", 
        relation: "Ona", 
        pnfl: "12345678901236",
        birthPlace: "Toshkent viloyati",
        occupation: "O'qituvchi",
        workplace: "87-maktab",
        residence: "Toshkent sh., Mirzo Ulug'bek tumani",
        married: true
      },
      { 
        name: "Olimova Dilnoza To'lqin qizi", 
        relation: "Opa", 
        pnfl: "12345678901237",
        birthPlace: "Toshkent shahri",
        occupation: "Shifokor",
        workplace: "1-son klinik shifoxona",
        residence: "Toshkent sh., Yashnabod tumani",
        married: false
      }
    ],
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    rank: "Kursant",
    serviceNumber: "H-2457-2024",
  });

  // Yangi holatlar
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Tibbiy ko'rik kuni", message: "Sizning tibbiy ko'rik kuningiz 15-Mart kuni belgilandi", time: "2 kun oldin", read: false },
    { id: 2, title: "Hujjatlar tasdiqlandi", message: "Barcha topshirgan hujjatlaringiz tasdiqlandi", time: "1 hafta oldin", read: true },
    { id: 3, title: "Jismoniy tayyorgarlik", message: "Jismoniy tayyorgarlik testi natijalari tayyor", time: "3 kun oldin", read: false },
    { id: 4, title: "Intervyu chaqiruvi", message: "Intervyu uchun chaqiruv habar yuborildi", time: "Bugun", read: false }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [editingField, setEditingField] = useState(null);
  const [editValue, setEditValue] = useState('');
  
  const fileInputRef = useRef(null);
  const notificationRef = useRef(null);
  const documentInputRef = useRef(null);

  // Saralash jarayoni bosqichlari
  const [selectionStages] = useState([
    { 
      id: 1, 
      stage: "Ro'yxatdan o'tish", 
      status: "Yakunlangan", 
      date: "2024-01-10",
      details: null
    },
    { 
      id: 2, 
      stage: "Hujjatlar o'rganilishi", 
      status: "Yakunlangan", 
      date: "2024-01-25",
      details: "Barcha hujjatlar to'liq topshirildi va tekshirildi"
    },
    { 
      id: 3, 
      stage: "Jismoniy tayyorgarlik", 
      status: "Yakunlangan", 
      date: "2024-02-15",
      details: "Turnikdan: 10, 100m: 12.23s, 3km: 12:30, Umumiy baho: 5"
    },
    { 
      id: 4, 
      stage: "Psixologik test", 
      status: "Yakunlangan", 
      date: "2024-02-05",
      details: "1-bosqich: 4, 2-bosqich: 4, Umumiy: 4"
    },
    { 
      id: 5, 
      stage: "Tibbiy ko'rik", 
      status: "Jarayonda", 
      date: "2024-03-01",
      details: "Jarayonda"
    },
    { 
      id: 6, 
      stage: "Maxsus tekshiruv", 
      status: "Kutilmoqda", 
      date: "2024-03-15",
      details: null
    },
    { 
      id: 7, 
      stage: "Qabul qilish", 
      status: "Kutilmoqda", 
      date: "2024-04-01",
      details: null
    }
  ]);

  // Bildirishnomalar panelini tashqariga bosilganda yopish
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target) &&
          !event.target.closest('.notification-btn')) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Tizimdan chiqish funksiyasi
  const handleLogout = () => {
    if (window.confirm("Tizimdan chiqishni istaysizmi?")) {
      setIsLoggedIn(false);
      alert("Siz tizimdan chiqdingiz. Sahifani yangilang yoki qayta kiring.");
    }
  };

  // Kun/tun rejimini o'zgartirish
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode', !darkMode);
  };

  // Bildirishnomalarni ko'rsatish/yashirish
  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  // Bildirishnomani o'qilgan deb belgilash
  const markAsRead = (id) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? {...notif, read: true} : notif
    ));
  };

  // Barcha bildirishnomalarni o'qilgan qilish
  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({...notif, read: true})));
  };

  // O'qilmagan bildirishnomalar soni
  const unreadCount = notifications.filter(n => !n.read).length;

  // Rasmni yuklash funksiyasi
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          setCandidate({
            ...candidate,
            photo: event.target.result
          });
        };
        reader.readAsDataURL(file);
      } else {
        alert('Iltimos, faqat rasm fayllarini yuklang!');
      }
    }
  };

  // Hujjat yuklash funksiyasi
  const handleDocumentUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      alert(`"${file.name}" fayli muvaffaqiyatli yuklandi! (Namuna)`);
      // Bu yerda haqiqiy yuklash logikasi bo'lishi kerak
    }
  };

  // Rasm yuklash tugmasini bosish
  const triggerImageUpload = () => {
    fileInputRef.current.click();
  };

  // Hujjat yuklash tugmasini bosish
  const triggerDocumentUpload = () => {
    documentInputRef.current.click();
  };

  // Ma'lumotlarni tahrirlashni boshlash
  const startEditing = (fieldName, currentValue) => {
    setEditingField(fieldName);
    setEditValue(currentValue);
  };

  // Tahrirlashni saqlash
  const saveEditing = () => {
    if (editingField) {
      setCandidate({
        ...candidate,
        [editingField]: editValue
      });
      setEditingField(null);
      setEditValue('');
    }
  };

  // Tahrirlashni bekor qilish
  const cancelEditing = () => {
    setEditingField(null);
    setEditValue('');
  };

  // Harbiy ma'lumotlarni yangilash
  const updateMilitaryInfo = (field, value) => {
    setCandidate({
      ...candidate,
      [field]: value
    });
  };

  // Aloqa ma'lumotlarini yangilash
  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert("Aloqa ma'lumotlari yangilandi!");
  };

  return (
    <div className={`military-profile ${darkMode ? 'dark-mode' : ''}`}>
      {/* Yuqori navbar */}
      <nav className="top-navbar">
        <div className="container nav-container">
          <div className="nav-left">
            <div className="logo">
              <span className="logo-icon">🛡️</span>
              <span className="logo-text">Mudofaa Vazirligi</span>
            </div>
            <div className="nav-info">
              <span className="nav-rank">{candidate.militaryRank}</span>
              <span className="nav-service-number">ID: {candidate.serviceNumber}</span>
            </div>
          </div>
          
          <div className="nav-right">
            {/* Kun/tun rejimi tugmasi */}
            <button className="nav-btn theme-toggle" onClick={toggleDarkMode} title={darkMode ? "Kun rejimiga o'tish" : "Tun rejimiga o'tish"}>
              {darkMode ? "☀️" : "🌙"}
            </button>
            
            {/* Bildirishnomalar tugmasi */}
            <div className="notification-container" ref={notificationRef}>
              <button className="nav-btn notification-btn" onClick={toggleNotifications} title="Bildirishnomalar">
                🔔
                {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
              </button>
              
              {/* Bildirishnomalar paneli */}
              {showNotifications && (
                <div className="notification-panel">
                  <div className="notification-header">
                    <h3>Bildirishnomalar</h3>
                    <button className="mark-all-btn" onClick={markAllAsRead}>Barchasini o'qilgan deb belgilash</button>
                  </div>
                  <div className="notification-list">
                    {notifications.map(notification => (
                      <div 
                        key={notification.id} 
                        className={`notification-item ${notification.read ? 'read' : 'unread'}`}
                        onClick={() => markAsRead(notification.id)}
                      >
                        <div className="notification-icon">📢</div>
                        <div className="notification-content">
                          <div className="notification-title">{notification.title}</div>
                          <div className="notification-message">{notification.message}</div>
                          <div className="notification-time">{notification.time}</div>
                        </div>
                        {!notification.read && <div className="unread-dot"></div>}
                      </div>
                    ))}
                  </div>
                  <div className="notification-footer">
                    <button className="view-all-btn">Barchasini ko'rish</button>
                  </div>
                </div>
              )}
            </div>
            
            {/* Chiqish tugmasi */}
            <button className="nav-btn logout-btn" onClick={handleLogout} title="Tizimdan chiqish">
              👤
            </button>
            
            {/* Foydalanuvchi nomi va chiqish tugmasi */}
            <div className="user-info">
              <span className="user-name">{candidate.fullName.split(' ')[0]}</span>
              <button className="logout-text-btn" onClick={handleLogout}>Chiqish</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Sahifa sarlavhasi */}
      <header className="profile-header">
        <div className="container">
          <div className="header-content">
            {/* Profil rasmi va Ism - CHAP TOMONDA */}
            <div className="profile-image-section">
              <div className="profile-image-container">
                <div className="profile-image-wrapper">
                  <img 
                    src={candidate.photo} 
                    alt="Nomzod rasmi" 
                    className="profile-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/180/1a365d/FFFFFF?text=AOT";
                    }}
                  />
                  <div className="profile-image-frame"></div>
                  <button className="change-photo-btn" onClick={triggerImageUpload} title="Rasmni o'zgartirish">
                    📷
                  </button>
                  <input 
                    type="file" 
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                </div>
                <div className="fullname-container">
                  <div className="fullname-label">To'liq Ism</div>
                  <div className="fullname-value">{candidate.fullName}</div>
                </div>
              </div>
            </div>
            
            {/* Sarlavha matni - O'NG TOMONDA */}
            <div className="header-text-section">
              <h1>Harbiy Hizmat Nomzodi Shaxsiy Sahifasi</h1>
              <div className="header-badge">
                <span className="badge">Saralash Jarayonida</span>
                <p>Harbiy xizmatga qabul qilish saralash jarayoni</p>
              </div>
              <div className="profile-status">
                <span className="status-indicator active"></span>
                <span className="status-text">Faol nomzod</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container main-content">
        <div className="profile-grid">
          {/* Asosiy ma'lumotlar paneli - YANGILANGAN */}
          <div className="profile-card main-info">
            <div className="card-header">
              <h2>Shaxsiy Ma'lumotlar</h2>
            </div>
            
            <div className="card-body">
              <div className="info-row">
                <span className="label">To'liq ismi:</span>
                <div className="value-container">
                  {editingField === 'fullName' ? (
                    <div className="edit-field">
                      <input 
                        type="text" 
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="edit-input"
                      />
                      <div className="edit-buttons">
                        <button className="save-btn" onClick={saveEditing}>✓</button>
                        <button className="cancel-btn" onClick={cancelEditing}>✗</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="value">{candidate.fullName}</span>
                      <button 
                        className="edit-icon" 
                        onClick={() => startEditing('fullName', candidate.fullName)}
                        title="Tahrirlash"
                      >
                        ✎
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="info-row">
                <span className="label">Tug'ilgan sana:</span>
                <span className="value">{candidate.birthDate} ({candidate.age} yosh)</span>
              </div>
              <div className="info-row">
                <span className="label">Tug'ilgan joyi:</span>
                <span className="value">{candidate.birthPlace}</span>
              </div>
              <div className="info-row">
                <span className="label">Millati:</span>
                <span className="value">{candidate.nationality}</span>
              </div>
              <div className="info-row">
                <span className="label">PNFL:</span>
                <span className="value">{candidate.pnfl}</span>
              </div>
              <div className="info-row">
                <span className="label">Pasport:</span>
                <span className="value">{candidate.passportSeries} {candidate.passportNumber}</span>
              </div>
              <div className="info-row">
                <span className="label">Haydovchilik guvohnomasi:</span>
                <span className="value">{candidate.driverLicense}</span>
              </div>
              <div className="info-row">
                <span className="label">Ma'lumoti:</span>
                <span className="value">{candidate.education}</span>
              </div>
            </div>
          </div>

          {/* Harbiy ma'lumotlar paneli - YANGILANGAN */}
          <div className="profile-card military-info">
            <div className="card-header">
              <h2>Harbiy Ma'lumotlar</h2>
              <div className="military-badge">NOMZOD</div>
            </div>
            
            <div className="card-body">
              <div className="info-row">
                <span className="label">Harbiy unvoni:</span>
                <div className="value-container">
                  {editingField === 'militaryRank' ? (
                    <div className="edit-field">
                      <select 
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="edit-input"
                      >
                        <option value="Kursant">Kursant</option>
                        <option value="Serjant">Serjant</option>
                        <option value="Leytenant">Leytenant</option>
                        <option value="Kapitan">Kapitan</option>
                        <option value="Mayor">Mayor</option>
                      </select>
                      <div className="edit-buttons">
                        <button className="save-btn" onClick={saveEditing}>✓</button>
                        <button className="cancel-btn" onClick={cancelEditing}>✗</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="value">{candidate.militaryRank}</span>
                      <button 
                        className="edit-icon" 
                        onClick={() => startEditing('militaryRank', candidate.militaryRank)}
                        title="Tahrirlash"
                      >
                        ✎
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="info-row">
                <span className="label">Harbiy mutaxassisligi:</span>
                <div className="value-container">
                  {editingField === 'militarySpecialty' ? (
                    <div className="edit-field">
                      <select 
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="edit-input"
                      >
                        <option value="Kompyuter texnikasi bo'yicha mutaxassis">Kompyuter texnikasi bo'yicha mutaxassis</option>
                        <option value="Tarmoq xavfsizligi mutaxassisi">Tarmoq xavfsizligi mutaxassisi</option>
                        <option value="Dasturiy ta'minot muhandisi">Dasturiy ta'minot muhandisi</option>
                        <option value="Ma'lumotlar tahlilchisi">Ma'lumotlar tahlilchisi</option>
                      </select>
                      <div className="edit-buttons">
                        <button className="save-btn" onClick={saveEditing}>✓</button>
                        <button className="cancel-btn" onClick={cancelEditing}>✗</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="value">{candidate.militarySpecialty}</span>
                      <button 
                        className="edit-icon" 
                        onClick={() => startEditing('militarySpecialty', candidate.militarySpecialty)}
                        title="Tahrirlash"
                      >
                        ✎
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="info-row">
                <span className="label">Qon guruhi:</span>
                <div className="value-container">
                  {editingField === 'bloodType' ? (
                    <div className="edit-field">
                      <select 
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="edit-input"
                      >
                        <option value="A(II) Rh+">A(II) Rh+</option>
                        <option value="B(III) Rh+">B(III) Rh+</option>
                        <option value="AB(IV) Rh+">AB(IV) Rh+</option>
                        <option value="O(I) Rh+">O(I) Rh+</option>
                        <option value="A(II) Rh-">A(II) Rh-</option>
                      </select>
                      <div className="edit-buttons">
                        <button className="save-btn" onClick={saveEditing}>✓</button>
                        <button className="cancel-btn" onClick={cancelEditing}>✗</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="value">{candidate.bloodType}</span>
                      <button 
                        className="edit-icon" 
                        onClick={() => startEditing('bloodType', candidate.bloodType)}
                        title="Tahrirlash"
                      >
                        ✎
                      </button>
                    </>
                  )}
                </div>
              </div>
              <div className="info-row">
                <span className="label">Bo'y / Vazn:</span>
                <div className="value-container">
                  {editingField === 'height' ? (
                    <div className="edit-field double-edit">
                      <div className="double-inputs">
                        <input 
                          type="number" 
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="edit-input"
                          placeholder="Bo'y (sm)"
                        />
                        <span className="separator">/</span>
                        <input 
                          type="number" 
                          value={candidate.weight}
                          onChange={(e) => updateMilitaryInfo('weight', e.target.value)}
                          className="edit-input"
                          placeholder="Vazn (kg)"
                        />
                      </div>
                      <div className="edit-buttons">
                        <button className="save-btn" onClick={saveEditing}>✓</button>
                        <button className="cancel-btn" onClick={cancelEditing}>✗</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <span className="value">{candidate.height} sm / {candidate.weight} kg</span>
                      <button 
                        className="edit-icon" 
                        onClick={() => startEditing('height', candidate.height)}
                        title="Tahrirlash"
                      >
                        ✎
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Aloqa ma'lumotlari */}
          <div className="profile-card contact-info">
            <div className="card-header">
              <h2>Aloqa Ma'lumotlari</h2>
            </div>
            
            <form onSubmit={handleContactSubmit} className="card-body">
              <div className="info-row">
                <span className="label">Telefon:</span>
                <div className="value-container">
                  <input
                    type="tel"
                    value={candidate.phone}
                    onChange={(e) => setCandidate({...candidate, phone: e.target.value})}
                    className="contact-input"
                  />
                </div>
              </div>
              <div className="info-row">
                <span className="label">Elektron pochta:</span>
                <div className="value-container">
                  <input
                    type="email"
                    value={candidate.email}
                    onChange={(e) => setCandidate({...candidate, email: e.target.value})}
                    className="contact-input"
                  />
                </div>
              </div>
              <div className="info-row">
                <span className="label">Manzil:</span>
                <div className="value-container">
                  <textarea
                    value={candidate.address}
                    onChange={(e) => setCandidate({...candidate, address: e.target.value})}
                    className="contact-textarea"
                    rows="2"
                  />
                </div>
              </div>
              <div className="form-submit-section">
                <button type="submit" className="submit-btn">
                  📝 Ma'lumotlarni saqlash
                </button>
              </div>
            </form>
            
            <div className="update-section">
              <h3>Qo'shimcha funksiyalar</h3>
              <div className="additional-buttons">
                <button className="additional-btn" onClick={() => alert("Parol o'zgartirish funksiyasi ishga tushdi")}>
                  🔐 Parolni o'zgartirish
                </button>
                <button className="additional-btn" onClick={() => alert("Xavfsizlik sozlamalari ochildi")}>
                  ⚙️ Xavfsizlik sozlamalari
                </button>
                <button className="additional-btn logout-full-btn" onClick={handleLogout}>
                  🚪 Tizimdan chiqish
                </button>
              </div>
            </div>
          </div>

          {/* Sertifikatlar va Yutuqlar - YANGILANGAN */}
          <div className="profile-card skills-info">
            <div className="card-header">
              <h2>Sertifikatlar va Yutuqlar</h2>
            </div>
            
            <div className="card-body">
              <div className="section">
                <h3>Maxsus ko'nikmalar</h3>
                <div className="skills-list">
                  {candidate.skills.map((skill, index) => (
                    <span key={index} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
              
              <div className="section">
                <h3>Milliy sertifikatlar</h3>
                <div className="awards-list">
                  {candidate.nationalCertificates.map((certificate, index) => (
                    <div key={index} className="award-item">
                      <span className="award-icon">📜</span>
                      <span>{certificate}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="section">
                <h3>Mukofotlar va yutuqlar</h3>
                <div className="awards-list">
                  {candidate.awards.map((award, index) => (
                    <div key={index} className="award-item">
                      <span className="award-icon">🏆</span>
                      <span>{award}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="upload-section">
                <button className="upload-document-btn" onClick={triggerDocumentUpload}>
                  📎 Diplom va sertifikatlarni yuklash
                </button>
                <input 
                  type="file" 
                  ref={documentInputRef}
                  onChange={handleDocumentUpload}
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                  style={{ display: 'none' }}
                />
                <p className="upload-hint">PDF, JPG, PNG, DOC formatlari qabul qilinadi</p>
              </div>
            </div>
          </div>

          {/* Oilaviy ma'lumotlar - YANGILANGAN */}
          <div className="profile-card family-info">
            <div className="card-header">
              <h2>Oilaviy Ma'lumotlar</h2>
            </div>
            
            <div className="card-body">
              <div className="family-members">
                {candidate.familyMembers.map((member, index) => (
                  <div key={index} className="family-member">
                    <div className="member-header">
                      <div className="member-relation">{member.relation}</div>
                      <div className={`member-marital-status ${member.married ? 'married' : 'single'}`}>
                        {member.married ? '✓ Uylangan' : '✗ Uylanmagan'}
                      </div>
                    </div>
                    <div className="member-name">{member.name}</div>
                    <div className="member-details">
                      <div className="detail-item">
                        <span className="detail-label">PNFL:</span>
                        <span className="detail-value">{member.pnfl}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Tug'ilgan joyi:</span>
                        <span className="detail-value">{member.birthPlace}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Kasbi:</span>
                        <span className="detail-value">{member.occupation}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Ish joyi:</span>
                        <span className="detail-value">{member.workplace}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Yashash joyi:</span>
                        <span className="detail-value">{member.residence}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Saralash Jarayoni - YANGILANGAN */}
          <div className="profile-card process-info">
            <div className="card-header">
              <h2>Saralash Jarayoni</h2>
            </div>
            
            <div className="card-body">
              <div className="process-timeline">
                {selectionStages.map((stage) => (
                  <div key={stage.id} className={`process-stage ${stage.status.toLowerCase().replace(' ', '-')}`}>
                    <div className="stage-icon">
                      {stage.status === "Yakunlangan" && "✓"}
                      {stage.status === "Jarayonda" && "⏳"}
                      {stage.status === "Kutilmoqda" && "⏱"}
                    </div>
                    <div className="stage-info">
                      <div className="stage-header">
                        <div className="stage-name">{stage.stage}</div>
                        <div className="stage-status">{stage.status}</div>
                      </div>
                      <div className="stage-date">{stage.date}</div>
                      {stage.details && (
                        <div className="stage-details">
                          {stage.details}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="process-summary">
                <div className="summary-item">
                  <span className="summary-count">4</span>
                  <span className="summary-label">Yakunlangan</span>
                </div>
                <div className="summary-item">
                  <span className="summary-count">1</span>
                  <span className="summary-label">Jarayonda</span>
                </div>
                <div className="summary-item">
                  <span className="summary-count">2</span>
                  <span className="summary-label">Kutilmoqda</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sahifa pastki qismi */}
        <footer className="profile-footer">
          <p>© 2024 O'zbekiston Respublikasi Mudofaa vazirligi. Barcha huquqlar himoyalangan.</p>
          <p>Ushbu sahifa harbiy xizmatga topshirilgan nomzodlarning ma'lumotlarini boshqarish uchun mo'ljallangan.</p>
          <div className="footer-links">
            <a href="#help">Yordam</a>
            <a href="#privacy">Maxfiylik siyosati</a>
            <a href="#terms">Foydalanish shartlari</a>
            <a href="#contact">Aloqa</a>
          </div>
        </footer>
      </div>

      {/* Tizimdan chiqildi xabari */}
      {!isLoggedIn && (
        <div className="logout-modal">
          <div className="logout-modal-content">
            <h2>Tizimdan chiqdingiz</h2>
            <p>Hurmatli foydalanuvchi, siz tizimdan chiqdingiz. Qayta kirish uchun iltimos, tizimga qayta kiring.</p>
            <button onClick={() => setIsLoggedIn(true)}>Qayta kirish</button>
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <MilitaryProfile />
    </div>
  );
}

export default App;