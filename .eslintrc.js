module.exports = {
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint", "prettier"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier", // Desliga as regras do ESLint que conflitam com o Prettier
    "plugin:prettier/recommended", // Habilita o plugin do Prettier
  ],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: "module",
  },
  env: {
    node: true,
    jest: true, // Adicionamos o Jest para reconhecer `describe`, `it`, etc.
  },
};
