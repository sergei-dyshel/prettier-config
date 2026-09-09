// @ts-check

/** @type {import("prettier").Config & import("prettier-plugin-jsdoc").Options} */
export default {
  // must preserve order of plugins, otherwise jsdoc plugin is not working
  plugins: [
    // see https://github.com/prettier/prettier/issues/15085#issuecomment-1636993346
    await import("prettier-plugin-organize-imports"),
    "prettier-plugin-jsdoc",
  ],
  printWidth: 100,
  jsdocCommentLineStrategy: "keep",
  overrides: [
    {
      files: "*.jsonc",
      options: {
        trailingComma: "none",
      },
    },
  ],
};
