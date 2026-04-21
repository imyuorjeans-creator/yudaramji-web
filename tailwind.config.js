/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // 이 줄이 있어야 src 안의 파일들을 디자인합니다!
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
