// Fungsi toggle menu tetap ada
function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

function sendToWhatsApp() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !phone || !service || !date || !time) {
        alert('Harap isi semua field yang wajib.');
        return;
    }

    const whatsappMessage =
        "=====================%0A" +
        "       FORM BOOKING%0A" +
        "=====================%0A" +
        "Layanan : " + service + "%0A" +
        "Tanggal : " + date + "%0A" +
        "Waktu   : " + time + "%0A" +
        "----------------------------%0A" +
        "Nama    : " + name + "%0A" +
        "Email   : " + email + "%0A" +
        "Telepon : " + phone + "%0A" +
        "----------------------------%0A" +
        "Pesan:%0A" +
        (message || "-") + "%0A" +
        "================";

    const whatsappURL = `https://wa.me/6289519702306?text=${whatsappMessage}`;
    window.open(whatsappURL, '_blank');
}

// Animasi fade-in tetap ada
window.addEventListener('scroll', () => {
    const elements = document.querySelectorAll('.fade-in');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
            el.classList.add('visible');
        }
    });
});