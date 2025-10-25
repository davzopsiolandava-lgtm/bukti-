uploadButton.addEventListener('click', function() {
    const file = fileInput.files[0];

    if (file) {
        statusUnggah.textContent = "Mengunggah...";

        const reader = new FileReader();
        reader.onload = function(e) {
            const dataURLGambar = e.target.result;

            // Simpan data URL gambar di localStorage
            localStorage.setItem('buktiTransaksi', dataURLGambar);

            // Alihkan ke halaman "web controlled"
            window.location.href = '../controlled/controlled.html'; // Perhatikan perubahan path
        }

        reader.readAsDataURL(file);

    } else {
        statusUnggah.textContent = "Pilih file terlebih dahulu.";
    }
});
