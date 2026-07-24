// ============================================
// THEME LIST - Dipisah agar HTML tetap bersih
// ============================================

const THEME_LIST = [
    {
        id: 'galaxy',
        name: 'Dark Galaxy',
        icon: '🌙',
        colors: {
            bgPrimary: '#0a0a0f',
            bgSecondary: '#12121a',
            textPrimary: '#ffffff',
            textSecondary: 'rgba(255,255,255,0.6)',
            borderColor: 'rgba(255,255,255,0.08)',
            bubbleOther: 'rgba(255,255,255,0.08)',
            gradientPrimary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            bubbleOwn: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            shadowGlow: '0 8px 32px rgba(102,126,234,0.3)',
            bgCard: 'rgba(255,255,255,0.05)',
            bgCardHover: 'rgba(255,255,255,0.08)'
        }
    },
    {
        id: 'light',
        name: 'Light Clean',
        icon: '☀️',
        colors: {
            bgPrimary: '#f0f2f5',
            bgSecondary: '#ffffff',
            textPrimary: '#1a1a2e',
            textSecondary: 'rgba(0,0,0,0.5)',
            borderColor: 'rgba(0,0,0,0.06)',
            bubbleOther: '#ffffff',
            gradientPrimary: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            bubbleOwn: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            shadowGlow: '0 8px 32px rgba(0,0,0,0.08)',
            bgCard: 'rgba(0,0,0,0.03)',
            bgCardHover: 'rgba(0,0,0,0.05)'
        }
    },
    {
        id: 'purple',
        name: 'Purple Haze',
        icon: '💜',
        colors: {
            bgPrimary: '#1a0a2e',
            bgSecondary: '#2d1b4e',
            textPrimary: '#f0e6ff',
            textSecondary: 'rgba(240,230,255,0.5)',
            borderColor: 'rgba(200,150,255,0.15)',
            bubbleOther: 'rgba(200,150,255,0.1)',
            gradientPrimary: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
            bubbleOwn: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
            shadowGlow: '0 8px 32px rgba(168,85,247,0.3)',
            bgCard: 'rgba(200,150,255,0.05)',
            bgCardHover: 'rgba(200,150,255,0.1)'
        }
    },
    {
        id: 'ocean',
        name: 'Ocean Blue',
        icon: '💙',
        colors: {
            bgPrimary: '#0a1628',
            bgSecondary: '#0f2847',
            textPrimary: '#e0f0ff',
            textSecondary: 'rgba(224,240,255,0.5)',
            borderColor: 'rgba(100,200,255,0.12)',
            bubbleOther: 'rgba(100,200,255,0.08)',
            gradientPrimary: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
            bubbleOwn: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
            shadowGlow: '0 8px 32px rgba(59,130,246,0.3)',
            bgCard: 'rgba(100,200,255,0.05)',
            bgCardHover: 'rgba(100,200,255,0.1)'
        }
    },
    {
        id: 'forest',
        name: 'Forest Green',
        icon: '💚',
        colors: {
            bgPrimary: '#0a1a0a',
            bgSecondary: '#0f2a0f',
            textPrimary: '#e0f5e0',
            textSecondary: 'rgba(224,245,224,0.5)',
            borderColor: 'rgba(100,200,100,0.12)',
            bubbleOther: 'rgba(100,200,100,0.08)',
            gradientPrimary: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            bubbleOwn: 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)',
            shadowGlow: '0 8px 32px rgba(34,197,94,0.3)',
            bgCard: 'rgba(100,200,100,0.05)',
            bgCardHover: 'rgba(100,200,100,0.1)'
        }
    },
    {
        id: 'sunset',
        name: 'Sunset Orange',
        icon: '🧡',
        colors: {
            bgPrimary: '#1a0e08',
            bgSecondary: '#2f1a0f',
            textPrimary: '#fff0e0',
            textSecondary: 'rgba(255,240,224,0.5)',
            borderColor: 'rgba(255,180,100,0.15)',
            bubbleOther: 'rgba(255,180,100,0.08)',
            gradientPrimary: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
            bubbleOwn: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
            shadowGlow: '0 8px 32px rgba(249,115,22,0.3)',
            bgCard: 'rgba(255,180,100,0.05)',
            bgCardHover: 'rgba(255,180,100,0.1)'
        }
    },
    {
        id: 'cherry',
        name: 'Cherry Red',
        icon: '❤️',
        colors: {
            bgPrimary: '#1a0a0a',
            bgSecondary: '#2f0f0f',
            textPrimary: '#ffe0e0',
            textSecondary: 'rgba(255,224,224,0.5)',
            borderColor: 'rgba(255,100,100,0.15)',
            bubbleOther: 'rgba(255,100,100,0.08)',
            gradientPrimary: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            bubbleOwn: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
            shadowGlow: '0 8px 32px rgba(239,68,68,0.3)',
            bgCard: 'rgba(255,100,100,0.05)',
            bgCardHover: 'rgba(255,100,100,0.1)'
        }
    },
    {
        id: 'minimal',
        name: 'Minimal White',
        icon: '🤍',
        colors: {
            bgPrimary: '#fafafa',
            bgSecondary: '#ffffff',
            textPrimary: '#111111',
            textSecondary: 'rgba(0,0,0,0.4)',
            borderColor: 'rgba(0,0,0,0.06)',
            bubbleOther: '#f0f0f0',
            gradientPrimary: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
            bubbleOwn: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
            shadowGlow: '0 8px 32px rgba(0,0,0,0.05)',
            bgCard: 'rgba(0,0,0,0.02)',
            bgCardHover: 'rgba(0,0,0,0.04)'
        }
    },
    {
        id: 'noir',
        name: 'Dark Noir',
        icon: '🖤',
        colors: {
            bgPrimary: '#0a0a0a',
            bgSecondary: '#141414',
            textPrimary: '#f0f0f0',
            textSecondary: 'rgba(255,255,255,0.4)',
            borderColor: 'rgba(255,255,255,0.05)',
            bubbleOther: 'rgba(255,255,255,0.05)',
            gradientPrimary: 'linear-gradient(135deg, #3f3f46 0%, #18181b 100%)',
            bubbleOwn: 'linear-gradient(135deg, #3f3f46 0%, #18181b 100%)',
            shadowGlow: '0 8px 32px rgba(0,0,0,0.4)',
            bgCard: 'rgba(255,255,255,0.03)',
            bgCardHover: 'rgba(255,255,255,0.06)'
        }
    },
    {
        id: 'crystal',
        name: 'Crystal Blue',
        icon: '💎',
        colors: {
            bgPrimary: '#0a1628',
            bgSecondary: '#112240',
            textPrimary: '#e0f0ff',
            textSecondary: 'rgba(224,240,255,0.5)',
            borderColor: 'rgba(100,200,255,0.1)',
            bubbleOther: 'rgba(100,200,255,0.06)',
            gradientPrimary: 'linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)',
            bubbleOwn: 'linear-gradient(135deg, #38bdf8 0%, #0ea5e9 100%)',
            shadowGlow: '0 8px 32px rgba(56,189,248,0.25)',
            bgCard: 'rgba(100,200,255,0.04)',
            bgCardHover: 'rgba(100,200,255,0.08)'
        }
    }
];

// ============================================
// FUNGSI UNTUK MEMBUAT THEME PICKER HTML
// ============================================
function createThemePickerHTML() {
    let html = '';
    THEME_LIST.forEach(theme => {
        html += `
            <div class="theme-option" onclick="applyTheme('${theme.id}')" title="${theme.name}">
                <span>${theme.icon}</span>
                <span class="theme-name">${theme.name}</span>
            </div>
        `;
    });
    return html;
}

// ============================================
// FUNGSI UNTUK MENERAPKAN TEMA
// ============================================
function applyTheme(themeId) {
    const theme = THEME_LIST.find(t => t.id === themeId);
    if (!theme) return;

    const colors = theme.colors;
    const root = document.documentElement;

    // Terapkan semua warna ke CSS variables
    root.style.setProperty('--bg-primary', colors.bgPrimary);
    root.style.setProperty('--bg-secondary', colors.bgSecondary);
    root.style.setProperty('--text-primary', colors.textPrimary);
    root.style.setProperty('--text-secondary', colors.textSecondary);
    root.style.setProperty('--border-color', colors.borderColor);
    root.style.setProperty('--bubble-other', colors.bubbleOther);
    root.style.setProperty('--gradient-primary', colors.gradientPrimary);
    root.style.setProperty('--bubble-own', colors.bubbleOwn);
    root.style.setProperty('--shadow-glow', colors.shadowGlow);
    root.style.setProperty('--bg-card', colors.bgCard);
    root.style.setProperty('--bg-card-hover', colors.bgCardHover);

    // Simpan tema yang dipilih
    localStorage.setItem('selectedTheme', themeId);

    // Update tombol tema di header
    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) {
        themeBtn.textContent = theme.icon;
        themeBtn.title = `Tema: ${theme.name}`;
    }

    // Tampilkan notifikasi
    if (typeof showNotificationToast === 'function') {
        showNotificationToast('🎨 Tema Berubah', `${theme.icon} ${theme.name}`, theme.icon);
    }

    console.log(`✅ Tema berubah ke: ${theme.icon} ${theme.name}`);
}

// ============================================
// FUNGSI UNTUK LOAD TEMA TERSIMPAN
// ============================================
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('selectedTheme');
    if (savedTheme) {
        const theme = THEME_LIST.find(t => t.id === savedTheme);
        if (theme) {
            applyTheme(savedTheme);
            return true;
        }
    }
    // Default: galaxy
    applyTheme('galaxy');
    return false;
}

// ============================================
// FUNGSI UNTUK TOGGLE THEME PICKER
// ============================================
function toggleThemePicker() {
    const picker = document.getElementById('themePicker');
    if (picker) {
        picker.classList.toggle('show');
    }
}