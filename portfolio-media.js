(function () {
  "use strict";

  const getVimeoEmbedUrl = (value) => {
    if (typeof value !== "string" || !value.trim()) return null;

    let url;
    try {
      const input = value.trim();
      url = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
    } catch {
      return null;
    }

    if (
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      url.username ||
      url.password ||
      url.port
    ) return null;

    const segments = url.pathname.split("/").filter(Boolean);
    let videoId;
    let pathHash = "";
    if (url.hostname === "player.vimeo.com") {
      if (segments.length !== 2 || segments[0] !== "video") return null;
      videoId = segments[1];
    } else if (url.hostname === "vimeo.com" || url.hostname === "www.vimeo.com") {
      if (segments.length < 1 || segments.length > 2) return null;
      [videoId, pathHash = ""] = segments;
    } else {
      return null;
    }

    const queryHashes = url.searchParams.getAll("h");
    if (queryHashes.length > 1) return null;
    const queryHash = queryHashes[0] || "";
    if (pathHash && queryHash && pathHash !== queryHash) return null;

    const hash = pathHash || queryHash;
    if (!/^\d+$/.test(videoId) || (hash && !/^[a-zA-Z0-9]+$/.test(hash))) return null;
    return `https://player.vimeo.com/video/${videoId}${hash ? `?h=${encodeURIComponent(hash)}` : ""}`;
  };

  window.PORTFOLIO_MEDIA = Object.freeze({ getVimeoEmbedUrl });
})();
