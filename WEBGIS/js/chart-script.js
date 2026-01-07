// ================= DATA UNTUK GRAFIK =================
// Data kelurahan di Kecamatan Semarang Utara
const kelurahan = [
    'Bandarharjo',
    'Tanjungmas',
    'Bulu Lor',
    'Kuningan',
    'Plombonan',
    'Panggung Kidul',
    'Panggung Lor',
    'Purwosari',
    'Dadapsari'
];

// Data jumlah balita stunting tahun 2022
const data2022 = [61, 94, 3, 22, 3, 2, 6, 1, 14];

// Data jumlah balita stunting tahun 2023
const data2023 = [44, 70, 2, 21, 2, 3, 2, 0, 15];

// ================= KONFIGURASI CHART =================
// Konfigurasi umum untuk kedua chart
const commonOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            display: false
        },
        tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleFont: {
                size: 14,
                weight: 'bold'
            },
            bodyFont: {
                size: 13
            },
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
                label: function(context) {
                    return 'Jumlah: ' + context.parsed.y + ' balita';
                }
            }
        }
    },
    scales: {
        y: {
            beginAtZero: true,
            ticks: {
                stepSize: 10,
                font: {
                    size: 11
                },
                color: '#666'
            },
            grid: {
                color: 'rgba(0, 0, 0, 0.05)',
                drawBorder: false
            },
            title: {
                display: true,
                text: 'Jumlah Balita',
                font: {
                    size: 12,
                    weight: 'bold'
                },
                color: '#333'
            }
        },
        x: {
            ticks: {
                font: {
                    size: 10
                },
                maxRotation: 45,
                minRotation: 45,
                color: '#666'
            },
            grid: {
                display: false
            }
        }
    },
    animation: {
        duration: 1000,
        easing: 'easeInOutQuart'
    }
};

// ================= GRAFIK 2022 =================
const ctx2022 = document.getElementById('chart2022');
if (ctx2022) {
    new Chart(ctx2022, {
        type: 'bar',
        data: {
            labels: kelurahan,
            datasets: [{
                label: 'Jumlah Balita Stunting 2022',
                data: data2022,
                backgroundColor: [
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(30, 64, 175, 0.8)',
                    'rgba(147, 197, 253, 0.8)',
                    'rgba(59, 130, 246, 0.8)',
                    'rgba(147, 197, 253, 0.8)',
                    'rgba(191, 219, 254, 0.8)',
                    'rgba(147, 197, 253, 0.8)',
                    'rgba(191, 219, 254, 0.8)',
                    'rgba(59, 130, 246, 0.8)'
                ],
                borderColor: [
                    'rgba(59, 130, 246, 1)',
                    'rgba(30, 64, 175, 1)',
                    'rgba(147, 197, 253, 1)',
                    'rgba(59, 130, 246, 1)',
                    'rgba(147, 197, 253, 1)',
                    'rgba(191, 219, 254, 1)',
                    'rgba(147, 197, 253, 1)',
                    'rgba(191, 219, 254, 1)',
                    'rgba(59, 130, 246, 1)'
                ],
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
                hoverBackgroundColor: 'rgba(59, 130, 246, 1)',
                hoverBorderColor: 'rgba(30, 64, 175, 1)',
                hoverBorderWidth: 3
            }]
        },
        options: commonOptions
    });
}

// ================= GRAFIK 2023 =================
const ctx2023 = document.getElementById('chart2023');
if (ctx2023) {
    new Chart(ctx2023, {
        type: 'bar',
        data: {
            labels: kelurahan,
            datasets: [{
                label: 'Jumlah Balita Stunting 2023',
                data: data2023,
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(5, 150, 105, 0.8)',
                    'rgba(110, 231, 183, 0.8)',
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(110, 231, 183, 0.8)',
                    'rgba(167, 243, 208, 0.8)',
                    'rgba(110, 231, 183, 0.8)',
                    'rgba(167, 243, 208, 0.8)',
                    'rgba(16, 185, 129, 0.8)'
                ],
                borderColor: [
                    'rgba(16, 185, 129, 1)',
                    'rgba(5, 150, 105, 1)',
                    'rgba(110, 231, 183, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(110, 231, 183, 1)',
                    'rgba(167, 243, 208, 1)',
                    'rgba(110, 231, 183, 1)',
                    'rgba(167, 243, 208, 1)',
                    'rgba(16, 185, 129, 1)'
                ],
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
                hoverBackgroundColor: 'rgba(16, 185, 129, 1)',
                hoverBorderColor: 'rgba(5, 150, 105, 1)',
                hoverBorderWidth: 3
            }]
        },
        options: commonOptions
    });
}

// ================= SCROLL ANIMATION UNTUK CHARTS =================
// Intersection Observer untuk animasi saat chart muncul di viewport
const chartObserverOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, chartObserverOptions);

// Observe semua elemen yang perlu animasi
document.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll(
        '.chart-wrapper, .summary-box, .info-box, .analysis-box'
    );
    
    elementsToAnimate.forEach(el => {
        // Set initial state untuk animasi
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        
        // Observe element
        chartObserver.observe(el);
    });
});

// ================= STATISTIK PERHITUNGAN =================
// Fungsi untuk menghitung total
function calculateTotal(data) {
    return data.reduce((sum, value) => sum + value, 0);
}

// Fungsi untuk menghitung perubahan
function calculateChange(oldValue, newValue) {
    const difference = newValue - oldValue;
    const percentage = ((difference / oldValue) * 100).toFixed(1);
    return {
        difference: difference,
        percentage: percentage
    };
}

// Hitung statistik
const total2022 = calculateTotal(data2022);
const total2023 = calculateTotal(data2023);
const change = calculateChange(total2022, total2023);

// Log statistik ke console
console.log('%c📊 Statistik Balita Stunting', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('Total 2022:', total2022, 'balita');
console.log('Total 2023:', total2023, 'balita');
console.log('Perubahan:', change.difference, 'balita (' + change.percentage + '%)');

// ================= EXPORT DATA (Optional) =================
// Fungsi untuk export data ke CSV (uncomment jika diperlukan)
/*
function exportToCSV() {
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Kelurahan,2022,2023,Perubahan\n";
    
    kelurahan.forEach((name, index) => {
        const change = data2023[index] - data2022[index];
        csvContent += `${name},${data2022[index]},${data2023[index]},${change}\n`;
    });
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "data_stunting_semarang_utara.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Tambahkan tombol export jika diperlukan
const exportBtn = document.createElement('button');
exportBtn.textContent = '📥 Export Data';
exportBtn.className = 'export-btn';
exportBtn.onclick = exportToCSV;
// document.querySelector('.chart-section').appendChild(exportBtn);
*/

// ================= PRINT CHART (Optional) =================
// Fungsi untuk print chart (uncomment jika diperlukan)
/*
function printChart() {
    window.print();
}
*/

// ================= DATA COMPARISON HIGHLIGHT =================
// Highlight kelurahan dengan perubahan tertinggi/terendah
document.addEventListener('DOMContentLoaded', () => {
    const changes = kelurahan.map((name, index) => ({
        name: name,
        change: data2023[index] - data2022[index]
    }));
    
    const maxDecrease = Math.min(...changes.map(c => c.change));
    const maxIncrease = Math.max(...changes.map(c => c.change));
    
    console.log('%cPerubahan Tertinggi:', 'color: #10b981; font-weight: bold');
    changes.filter(c => c.change === maxIncrease).forEach(c => {
        console.log(`${c.name}: +${c.change} balita`);
    });
    
    console.log('%cPenurunan Tertinggi:', 'color: #3b82f6; font-weight: bold');
    changes.filter(c => c.change === maxDecrease).forEach(c => {
        console.log(`${c.name}: ${c.change} balita`);
    });
});