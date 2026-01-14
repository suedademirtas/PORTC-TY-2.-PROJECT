// 1. Madde: Sayfa yüklendiğinde karşılama mesajı
window.addEventListener('load', () => {
    alert("PortCity Tanıtım Sitesine Hoş Geldiniz");
});

document.addEventListener('DOMContentLoaded', () => {
    
    // 2 & 3. Madde: Menü etkileşimi (Mouseover/Mouseout/Click)
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('mouseover', () => link.style.color = "orange");
        link.addEventListener('mouseout', () => link.style.color = "");
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 4. Madde: Tema Değiştirme (Açık/Koyu Tema)
    const themeBtn = document.getElementById('theme-btn');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
        });
    }

    // 7. Madde: Beğeni Sayacı
    const likeBtn = document.getElementById('like-btn');
    const likeCountDisp = document.getElementById('like-count');
    let count = 0;
    if (likeBtn && likeCountDisp) {
        likeBtn.addEventListener('click', () => {
            count++;
            likeCountDisp.textContent = count;
        });
    }

    // 9. Madde: Görsel Etkileşimi (Tıklayınca Büyütme)
    const mainImg = document.getElementById('main-image');
    if (mainImg) {
        mainImg.addEventListener('click', () => {
            mainImg.classList.toggle('büyük-görsel');
        });
    }

    // 6. Madde: Dinamik Aktivite Listesi (Döngü ile oluşturma)
    const activities = ["Tekne Turu", "Dalış Deneyimi", "Marina Restoranları", "Gün Batımı Yürüyüşü"];
    const activityList = document.getElementById('dynamic-activities');
    
    if (activityList) {
        activities.forEach(activity => {
            let li = document.createElement('li');
            li.textContent = activity;
            li.style.cursor = "pointer";
            li.style.padding = "5px";

            // 5. Madde: Liste öğeleri üzerine gelince bilgi verme
            li.addEventListener('mouseover', () => {
                li.style.backgroundColor = "#e0f7fa";
                li.title = "Detaylı bilgi için tıklayın";
            });
            li.addEventListener('mouseout', () => {
                li.style.backgroundColor = "";
            });
            
            activityList.appendChild(li);
        });
    }

    // 8. Madde: İletişim Formu Kontrolü
    const contactForm = document.getElementById('quick-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const isim = document.querySelector('input[name="isim"]').value;
            const eposta = document.querySelector('input[name="eposta"]').value;
            const mesaj = document.querySelector('textarea[name="mesaj"]').value;

            if (!isim || !eposta || !mesaj) {
                alert("Lütfen tüm alanları doldurunuz!");
            } else {
                alert("Mesajınız başarıyla gönderildi!");
                contactForm.reset();
            }
        });
    }
});