module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#F6F7FB',
          100: '#EEF0F7',
          200: '#D9DDEB',
          300: '#B7BFD8',
          400: '#8A97BE',
          500: '#6474A2',
          600: '#4A5A86',
          700: '#38456A',
          800: '#28324B',
          900: '#1B2234'
        },
        sand: {
          50: '#FBFBFA',
          100: '#F5F4F2',
          200: '#E8E5DF',
          300: '#D7D2C8',
          400: '#B7AE9F',
          500: '#998D7B',
          600: '#7E7262',
          700: '#5F564A',
          800: '#3D3831',
          900: '#26231F'
        }
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif']
      },
      boxShadow: {
        soft: '0 10px 30px rgba(0,0,0,0.10)',
        glow: '0 0 0 1px rgba(100,116,162,0.25), 0 20px 40px rgba(0,0,0,0.14)'
      }
    }
  },
  plugins: []
};
