const htmlmin = require("html-minifier-terser");
const pluginWebc = require("@11ty/eleventy-plugin-webc");

module.exports = function(eleventyConfig) {
	eleventyConfig.addPlugin(pluginWebc, {
    components: "src/components/**/*.webc",
  });

  eleventyConfig.addTransform("htmlmin", async function(content, outputPath) {
    if( outputPath && outputPath.endsWith(".html") ) {
      let minified = await htmlmin.minify(content, {
        useShortDoctype: true,
        removeComments: true,
        collapseWhitespace: true,
        minifyCSS: true,
      });
      return minified;
    }

    return content;
  });

  return {
    dir: {
      input: "src",
      output: "_site",
    }
  };
};
