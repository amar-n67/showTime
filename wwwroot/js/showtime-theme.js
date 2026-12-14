/* Shared theme resolution for customer pages, admin pages and the intro. */
(function () {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const choices = ['system', 'dark', 'white', 'cinema'];
    function normalize(choice) {
        if (choice === 'light') return 'white';
        return choices.includes(choice) ? choice : 'system';
    }
    function read() {
        try { return normalize(localStorage.getItem('showTimeTheme')); }
        catch { return 'system'; }
    }
    function apply(choice, persist = false) {
        choice = normalize(choice);
        const resolved = choice === 'system' ? (media.matches ? 'dark' : 'white') : choice;
        const root = document.documentElement;
        root.dataset.themeChoice = choice;
        root.dataset.theme = resolved;
        root.style.colorScheme = resolved === 'dark' ? 'dark' : 'light';
        if (persist) {
            try {
                localStorage.setItem('showTimeTheme', choice);
                localStorage.setItem('showTimeThemeVersion', '3');
            } catch { /* The theme still works when storage is unavailable. */ }
        }
        document.querySelectorAll('[data-theme-choice], [data-admin-theme]').forEach(button => {
            const selected = (button.dataset.adminTheme || button.dataset.themeChoice) === choice;
            button.classList.toggle('active', selected);
            button.setAttribute('aria-pressed', String(selected));
        });
        return choice;
    }
    window.ShowTimeTheme = { apply, read, normalize };
    media.addEventListener('change', () => {
        if (document.documentElement.dataset.themeChoice === 'system') apply('system');
    });
    window.addEventListener('storage', event => {
        if (event.key === 'showTimeTheme' || event.key === null) apply(read());
    });
    document.addEventListener('DOMContentLoaded', () => {
        apply(read());
        document.querySelectorAll('[data-theme-choice], [data-admin-theme]').forEach(button => {
            const choice = button.dataset.adminTheme || button.dataset.themeChoice;
            // Preview never writes storage; existing click handlers save the choice.
            button.addEventListener('mouseenter', () => apply(choice));
            button.addEventListener('mouseleave', () => apply(read()));
            button.addEventListener('focus', () => apply(choice));
            button.addEventListener('blur', () => apply(read()));
            button.addEventListener('keydown', event => {
                if (event.key === 'Escape') apply(read());
            });
        });
    });
    apply(read());
})();
