// Animasi welcome message hilang setelah selesai
const welcome = document.getElementById('welcome-message');
welcome.addEventListener('animationend', () => {
  welcome.style.display = 'none';
});

const form = document.getElementById('contactForm');
const infoBox = document.getElementById('infoBox');

// Fungsi validasi sederhana
function validate() {
  let valid = true;

  // Ambil elemen input
  const name = document.getElementById('name');
  const birthdate = document.getElementById('birthdate');
  const gender = document.getElementById('gender');
  const message = document.getElementById('message');

  // Reset error
  ['name', 'birthdate', 'gender', 'message'].forEach(id => {
    document.getElementById(id).classList.remove('error');
    document.getElementById(id + 'Error').style.display = 'none';
  });

  // Validasi nama
  if (!name.value.trim()) {
    document.getElementById('nameError').style.display = 'block';
    name.classList.add('error');
    valid = false;
  }

  // Validasi tanggal lahir
  if (!birthdate.value) {
    document.getElementById('birthdateError').style.display = 'block';
    birthdate.classList.add('error');
    valid = false;
  }

  // Validasi gender
  if (!gender.value) {
    document.getElementById('genderError').style.display = 'block';
    gender.classList.add('error');
    valid = false;
  }

  // Validasi pesan
  if (!message.value.trim()) {
    document.getElementById('messageError').style.display = 'block';
    message.classList.add('error');
    valid = false;
  }

  return valid;
}

// Fungsi update info box
function updateInfo(data) {
  const now = new Date();
  const timeString = now.toUTCString();

  infoBox.innerHTML = `
    <p><b>Current time:</b> ${timeString}</p>
    <p><b>Name:</b> ${data.name}</p>
    <p><b>Gender:</b> ${data.gender}</p>
    <p><b>Birth Date:</b> ${data.birthdate}</p>
    <p><b>Message:</b> ${data.message}</p>
  `;
}

form.addEventListener('submit', function (e) {
  e.preventDefault();

  if (validate()) {
    // Ambil data form
    const formData = {
      name: form.name.value.trim(),
      birthdate: form.birthdate.value,
      gender: form.gender.value,
      message: form.message.value.trim(),
    };

    updateInfo(formData);
    validateForm(formData.name); // Tambahkan sapaan ke user

    // Reset form
    form.reset();
  }
});

// Fungsi menyapa user sesuai nama
function validateForm(name) {
  alert('Halo, ' + name + '! Terima kasih sudah mengisi form.');
}
