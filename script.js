// Prescription App Logic
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements - Cached for performance
    const elements = {
        themeToggle: document.getElementById('theme-toggle'),
        dateInput: document.getElementById('date'),
        printBtn: document.getElementById('print-btn'),
        medications: document.getElementById('medications'),
        body: document.body
    };

    // --- Date Initialization ---
    if (elements.dateInput) elements.dateInput.valueAsDate = new Date();

    // --- Textarea Auto-Resize ---
    if (elements.medications) {
        elements.medications.addEventListener('input', function () {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    }

    // --- Print Functionality ---
    elements.printBtn?.addEventListener('click', () => window.print());

    // --- Dark Mode Logic ---
    const THEME_KEY = 'theme';
    const savedTheme = localStorage.getItem(THEME_KEY);
    const systemQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function applyTheme(isDark) {
        if (isDark) elements.body.classList.add('dark-mode');
        else elements.body.classList.remove('dark-mode');
    }

    // Initial Apply
    applyTheme(savedTheme === 'dark' || (!savedTheme && systemQuery.matches));

    // Toggle Handler
    elements.themeToggle?.addEventListener('click', () => {
        const isDark = elements.body.classList.toggle('dark-mode');
        localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    });

    // System Change Listener (Smart Sync)
    systemQuery.addEventListener('change', (e) => {
        if (!localStorage.getItem(THEME_KEY)) {
            applyTheme(e.matches);
        }
    });
});
