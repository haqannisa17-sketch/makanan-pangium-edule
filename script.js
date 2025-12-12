// --- 1. Kluwek Explorer Function ---
function showKluwekInfo() {
    const infoBox = document.getElementById('kluwek-info');

    if (infoBox.classList.contains('hidden')) {
        infoBox.classList.remove('hidden');
        setTimeout(() => infoBox.style.opacity = '1', 10);
    } else {
        infoBox.style.opacity = '0';
        setTimeout(() => infoBox.classList.add('hidden'), 300);
    }
}


// --- 2. Kalkulator Resep Data & Function ---

// Resep Dasar (Base Recipe) untuk 4 Porsi
const baseRecipe = {
    'Daging Sapi (Potongan)': 500, // gram
    'Kluwek (Isi)': 4, // biji
    'Bawang Merah': 8, // butir
    'Bawang Putih': 5, // butir
    'Kunyit': 2, // cm
    'Air/Kaldu': 1000 // ml
};

const units = {
    'Daging Sapi (Potongan)': 'gram',
    'Kluwek (Isi)': 'biji',
    'Bawang Merah': 'butir',
    'Bawang Putih': 'butir',
    'Kunyit': 'cm',
    'Air/Kaldu': 'ml'
};

const basePorsi = 4;

function calculateRecipe() {
    const porsiInput = document.getElementById('porsi-input');
    const targetPorsi = parseInt(porsiInput.value);
    const resultList = document.getElementById('resep-result');

    resultList.innerHTML = '';

    if (isNaN(targetPorsi) || targetPorsi <= 0) {
        resultList.innerHTML = '<li>Masukkan jumlah porsi yang valid (minimal 1).</li>';
        return;
    }

    const multiplier = targetPorsi / basePorsi;

    for (const [bahan, jumlahDasar] of Object.entries(baseRecipe)) {
        const jumlahBaru = jumlahDasar * multiplier;
        const listItem = document.createElement('li');

        let formattedJumlah;

        if (bahan === 'Bawang Merah' || bahan === 'Bawang Putih' || bahan === 'Kluwek (Isi)') {
            formattedJumlah = Math.ceil(jumlahBaru);
        } else {
            formattedJumlah = Math.round(jumlahBaru);
        }

        listItem.textContent = `${bahan}: ${formattedJumlah} ${units[bahan]}`;
        resultList.appendChild(listItem);
    }
}

// --- Inisialisasi Program ---
document.addEventListener('DOMContentLoaded', () => {
    // Hitung resep saat halaman dimuat (default 4 porsi)
    calculateRecipe();

    // Tambahkan event listener agar perhitungan berjalan otomatis
    const porsiInput = document.getElementById('porsi-input');
    if (porsiInput) {
        porsiInput.addEventListener('input', calculateRecipe);
    }
});
