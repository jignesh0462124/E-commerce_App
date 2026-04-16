module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#25493F',
        'primary-light': '#3d6b5a',
        secondary: '#7A9D96',
        accent: '#FDF1E7',
        dark: '#1a1a1a',
        light: '#f8f9fa',
        gray: '#6b7280',
        error: '#dc2626',
        success: '#16a34a',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      borderRadius: {
        'card': '1rem',
      },
    },
  },
  plugins: [],
}