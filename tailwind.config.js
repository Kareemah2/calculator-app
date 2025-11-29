module.exports = {
  content: ["./*.{html,js}"],

  theme: {
    extend: {
      textColor: {
        skin: {
          'key-base': 'var(--text-dark)',
          'key-del': 'var(--text-primary)',
          'key-eq': 'var(--text-primary)',
           title: 'var(--text-title)',
        },
      },
      backgroundColor: {
        skin: {
          base: 'var(--main-bg)',
          keypad: 'var(--keypad-bg)',
          screen: 'var(--screen-bg)',
          'key-base': 'var(--key-bg)',
          'key-del': 'var(--key-bg-del)',
          'key-eq': 'var(--key-bg-eq)',
        },
      },
      boxShadow: {
        'key-shadow-base': '0px 4px var(--key-shadow)',
        'key-shadow-del': '0px 4px var(--key-shadow-del)',
        'key-shadow-eq': '0px 4px var(--key-shadow-eq)',
      },
      fontFamily: {
        Spartan: ['League Spartan', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
