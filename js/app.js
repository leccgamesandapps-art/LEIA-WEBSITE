/**
 * LEIA App helpers
 */
(function () {
  console.log("LEIA App loaded");
  window.LEIA = {
    version: "0.1.0",
    getUser() {
      try {
        return JSON.parse(localStorage.getItem("leia_user") || "{}");
      } catch {
        return {};
      }
    }
  };
})();
