import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  // A GitHub Pages alútvonal (pl. /pecer/) automatikus kezelése minden linkben.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");

  // Rendezvények: legújabb elöl
  eleventyConfig.addCollection("rendezvenyek", (api) =>
    api.getFilteredByGlob("src/rendezvenyek/*.md").sort((a, b) => b.date - a.date)
  );
  // Pincék / társaságok: név szerint
  eleventyConfig.addCollection("pincek", (api) =>
    api.getFilteredByGlob("src/pincek/*.md").sort((a, b) =>
      (a.data.title || "").localeCompare(b.data.title || "", "hu")
    )
  );

  const honapok = ["január", "február", "március", "április", "május", "június",
    "július", "augusztus", "szeptember", "október", "november", "december"];
  eleventyConfig.addFilter("datum", (d) => {
    const x = new Date(d);
    return `${x.getFullYear()}. ${honapok[x.getMonth()]} ${x.getDate()}.`;
  });
  eleventyConfig.addFilter("jovobeli", (items) => {
    const ma = new Date(); ma.setHours(0, 0, 0, 0);
    return items.filter((i) => i.date >= ma);
  });
  eleventyConfig.addFilter("multbeli", (items) => {
    const ma = new Date(); ma.setHours(0, 0, 0, 0);
    return items.filter((i) => i.date < ma);
  });
  eleventyConfig.addFilter("elso", (arr, n) => (arr || []).slice(0, n));

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
