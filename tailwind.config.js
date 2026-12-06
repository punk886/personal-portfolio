/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#0a0a0a', // 页面背景
        surface: '#141414', // 卡片背景
        content: '#ffffff', // 主文字
        muted: '#a3a3a3', // 次要文字
      },
      backgroundImage: {
        accent: 'linear-gradient(135deg, #6366f1, #ec4899)', // 统一渐变强调色
      },
    },
  },
  plugins: [],
};
