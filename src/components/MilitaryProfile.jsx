import React, { useState } from 'react';
import './MilitaryProfile.css';

const MilitaryProfile = () => {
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
    skills: ["Dasturlash", "Tarmoq administrirovkasi", "Kiberxavfsizlik asoslari", "Ingliz tili", "Jismoniy tayyorgarlik"],
    awards: ["Jismoniy tayyorgarlik chempioni", "Vatanparvarlik o'quv kursi sertifikati"],
    familyMembers: [
      { name: "Olimov To'lqin Sobirovich", relation: "Ota", occupation: "Muhandis" },
      { name: "Olimova Gulnora Rahimovna", relation: "Ona", occupation: "O'qituvchi" },
      { name: "Olimova Dilnoza To'lqin qizi", relation: "Opa", occupation: "Shifokor" }
    ]
  });

  // Harbiy xizmat jarayoni bosqichlari
  const [serviceStages] = useState([ // setServiceStages olib tashlandi, chunki uni ishlatmaymiz
    { id: 1, stage: "Ro'yxatdan o'tish", status: "Yakunlangan", date: "2024-01-10" },
    { id: 2, stage: "Tibbiy ko'rik", status: "Yakunlangan", date: "2024-01-25" },
    { id: 3, stage: "Psixologik test", status: "Yakunlangan", date: "2024-02-05" },
    { id: 4, stage: "Jismoniy tayyorgarlik testi", status: "Yakunlangan", date: "2024-02-15" },
    { id: 5, stage: "Intervyu", status: "Jarayonda", date: "2024-03-01" },
    { id: 6, stage: "Qabul qilish", status: "Kutilmoqda", date: "2024-03-15" },
    { id: 7, stage: "Harbiy qasamyod", status: "Kutilmoqda", date: "2024-04-01" },
    { id: 8, stage: "Harbiy xizmat boshlanishi", status: "Kutilmoqda", date: "2024-04-15" }
  ]);

  // Foydalanuvchi ma'lumotlarini yangilash funksiyasi
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCandidate({
      ...candidate,
      [name]: value
    });
  };

  // Ma'lumotlarni yangilash
  const updateProfile = () => {
    alert("Ma'lumotlar saqlandi! (Bu haqiqiy backendga ulanish emas, namuna sifatida)");
  };

  return (
    <div className="military-profile">
      {/* Sahifa sarlavhasi */}
      <header className="profile-header">
        <div className="container">
          <h1>Harbiy Hizmat Nomzodi Shaxsiy Sahifasi</h1>
          <div className="header-badge">
            <span className="badge">Jarayonda</span>
            <p>Harbiy xizmatga qabul qilish jarayoni</p>
          </div>
        </div>
      </header>

      <div className="container main-content">
        <div className="profile-grid">
          {/* Asosiy ma'lumotlar paneli */}
          <div className="profile-card main-info">
            <div className="card-header">
              <h2>Shaxsiy Ma'lumotlar</h2>
              <div className="profile-photo">
                <div className="photo-placeholder">
                  <span>AOT</span>
                </div>
              </div>
            </div>
            
            <div className="card-body">
              <div className="info-row">
                <span className="label">To'liq ismi:</span>
                <span className="value">{candidate.fullName}</span>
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
                <span className="label">Ma'lumoti:</span>
                <span className="value">{candidate.education}</span>
              </div>
              <div className="info-row">
                <span className="label">Darajasi:</span>
                <span className="value">{candidate.degree}</span>
              </div>
              <div className="info-row">
                <span className="label">Mutaxassisligi:</span>
                <span className="value">{candidate.specialization}</span>
              </div>
            </div>
          </div>

          {/* Harbiy ma'lumotlar paneli */}
          <div className="profile-card military-info">
            <div className="card-header">
              <h2>Harbiy Ma'lumotlar</h2>
              <div className="military-badge">NOMZOD</div>
            </div>
            
            <div className="card-body">
              <div className="info-row">
                <span className="label">Harbiy mutaxassislik:</span>
                <span className="value">{candidate.militarySpecialty}</span>
              </div>
              <div className="info-row">
                <span className="label">Jismoniy tayyorgarlik:</span>
                <span className="value">
                  {candidate.fitnessLevel}
                  <div className="fitness-bar">
                    <div className="fitness-level" style={{width: '85%'}}></div>
                  </div>
                </span>
              </div>
              <div className="info-row">
                <span className="label">Qon guruhi:</span>
                <span className="value">{candidate.bloodType}</span>
              </div>
              <div className="info-row">
                <span className="label">Bo'y / Vazn:</span>
                <span className="value">{candidate.height} sm / {candidate.weight} kg</span>
              </div>
              <div className="info-row">
                <span className="label">Tibbiy holati:</span>
                <span className="value medical-status">{candidate.medicalStatus}</span>
              </div>
              <div className="info-row">
                <span className="label">Oldingi xizmat:</span>
                <span className="value">{candidate.previousService || "Yo'q"}</span>
              </div>
            </div>
          </div>

          {/* Aloqa ma'lumotlari */}
          <div className="profile-card contact-info">
            <div className="card-header">
              <h2>Aloqa Ma'lumotlari</h2>
            </div>
            
            <div className="card-body">
              <div className="info-row">
                <span className="label">Telefon:</span>
                <span className="value">{candidate.phone}</span>
              </div>
              <div className="info-row">
                <span className="label">Elektron pochta:</span>
                <span className="value">{candidate.email}</span>
              </div>
              <div className="info-row">
                <span className="label">Manzil:</span>
                <span className="value">{candidate.address}</span>
              </div>
              <div className="info-row">
                <span className="label">Oilaviy holati:</span>
                <span className="value">{candidate.maritalStatus}</span>
              </div>
            </div>
            
            <div className="update-section">
              <h3>Ma'lumotlarni yangilash</h3>
              <div className="form-group">
                <label>Telefon raqami:</label>
                <input 
                  type="text" 
                  name="phone"
                  value={candidate.phone}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-group">
                <label>Elektron pochta:</label>
                <input 
                  type="email" 
                  name="email"
                  value={candidate.email}
                  onChange={handleInputChange}
                />
              </div>
              <button className="update-btn" onClick={updateProfile}>Ma'lumotlarni yangilash</button>
            </div>
          </div>

          {/* Qobiliyatlar va yutuqlar */}
          <div className="profile-card skills-info">
            <div className="card-header">
              <h2>Qobiliyatlar va Yutuqlar</h2>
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
                <h3>Mukofotlar va sertifikatlar</h3>
                <div className="awards-list">
                  {candidate.awards.map((award, index) => (
                    <div key={index} className="award-item">
                      <span className="award-icon">🏆</span>
                      <span>{award}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Oilaviy ma'lumotlar */}
          <div className="profile-card family-info">
            <div className="card-header">
              <h2>Oilaviy Ma'lumotlar</h2>
            </div>
            
            <div className="card-body">
              <div className="family-members">
                {candidate.familyMembers.map((member, index) => (
                  <div key={index} className="family-member">
                    <div className="member-relation">{member.relation}</div>
                    <div className="member-name">{member.name}</div>
                    <div className="member-occupation">{member.occupation}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Jarayon bosqichlari */}
          <div className="profile-card process-info">
            <div className="card-header">
              <h2>Harbiy Xizmat Jarayoni</h2>
            </div>
            
            <div className="card-body">
              <div className="process-timeline">
                {serviceStages.map((stage) => (
                  <div key={stage.id} className={`process-stage ${stage.status.toLowerCase().replace(' ', '-')}`}>
                    <div className="stage-icon">
                      {stage.status === "Yakunlangan" && "✓"}
                      {stage.status === "Jarayonda" && "⏳"}
                      {stage.status === "Kutilmoqda" && "⏱"}
                    </div>
                    <div className="stage-info">
                      <div className="stage-name">{stage.stage}</div>
                      <div className="stage-status">{stage.status}</div>
                      <div className="stage-date">{stage.date}</div>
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
                  <span className="summary-count">3</span>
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
        </footer>
      </div>
    </div>
  );
};

export default MilitaryProfile;