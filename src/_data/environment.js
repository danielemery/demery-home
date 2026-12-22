module.exports = function () {
  return {
    versionName: process.env.SITE_VERSION_NAME || "local_development",
    versionLink:
      process.env.SITE_VERSION_LINK ||
      "https://github.com/danielemery/demery-home",
  };
};
