tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: '#FFFF00',
        brandHover: '#ECEC00',
        onBrand: '#171815',
        canvas: '#F0F0EE',
        shell: '#E9E9E5',
        surface: '#FFFFFF',
        recessed: '#F4F4F1',
        ink: '#171815',
        muted: '#555752',
        line: '#D8D9D3',
        outline: '#82847B',
        route: '#3344B7',
        success: '#176044',
        successBg: '#E1F0E8',
        warning: '#79500B',
        warningBg: '#F7EDD8',
        danger: '#9B3032',
        dangerBg: '#F9E7E7',
        info: '#344D89',
        infoBg: '#E6EBF8',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        control: '0.75rem',
        panel: '1.625rem',
        shell: '2.125rem',
      },
      boxShadow: {
        float: '0 3px 8px rgb(23 24 21 / 6%)',
        panel: '0 12px 32px rgb(23 24 21 / 7%)',
      },
    },
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('hidden');
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.classList.add('hidden');
      });
    });
  }
});
