export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
      },
      colors: {
        purple: {
          primary: "#6C4EF2",
          light: "#EDE9FF",
          label: "#6C4EF2",
        },
        gray: {
          input: "#D0D0D0",
          placeholder: "#BBBBBB",
          body: "#888888",
          disabled: "#C8C8C8",
          card: "#F2F2F2",
          page: "#F7F7F7",
        },
      },
    },
  },
  plugins: [],
};
