import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {
  // A GitHub Pages alútvonal (pl. /pecer/) automatikus kezelése minden linkben.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // A képekből építéskor kisebb WebP és JPG változatok készülnek, méretmegadással.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"],
    widths: [480, 900, 1400],
    urlPath: "/img/opt/",
    outputDir: "_site/img/opt/",
    htmlOptions: {
      imgAttributes: { loading: "lazy", decoding: "async", sizes: "(max-width: 960px) 100vw, 960px" },
    },
  });

  // Forráshivatkozások: a szövegben írt [3] vagy [9] [11] jelölésből felső indexes,
  // a forráslistára ugró link lesz; a „Források” lista elemei azonosítót kapnak.
  eleventyConfig.addTransform("hivatkozasok", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    const i = content.indexOf("<h2>Források</h2>");
    if (i < 0) return content;
    let eleje = content.slice(0, i);
    let vege = content.slice(i);
    eleje = eleje.replace(/(?:\s*\[\d+\])+/g, (m) => {
      const szamok = m.match(/\d+/g);
      return '<sup class="hiv">' + szamok.map((n) => `<a href="#forras-${n}" title="Forrás: ${n}.">${n}</a>`).join(", ") + "</sup>";
    });
    let n = 0;
    vege = vege.replace(/(<h2>Források<\/h2>\s*<ol>)([\s\S]*?)(<\/ol>)/, (all, a, lista, z) =>
      a + lista.replace(/<li>/g, () => `<li id="forras-${++n}">`) + z);
    return eleje + vege;
  });

  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/fonts");
  eleventyConfig.addPassthroughCopy("src/img");

  // Hagyományos események: évközi sorrend szerint
  eleventyConfig.addCollection("esemenyek", (api) =>
    api.getFilteredByGlob("src/esemenyek/*.md").sort((a, b) => (a.data.sorrend || 99) - (b.data.sorrend || 99))
  );
  // Konkrét meghívók: legújabb elöl
  eleventyConfig.addCollection("meghivok", (api) =>
    api.getFilteredByGlob("src/esemenyek/meghivok/*.md").sort((a, b) => b.date - a.date)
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
  eleventyConfig.addFilter("concat", (a, b) => [...(a || []), ...(b || [])]);
  eleventyConfig.addFilter("elso", (arr, n) => (arr || []).slice(0, n));

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
