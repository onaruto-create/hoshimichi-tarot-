/*
 * 自社サイト相互送客ネットワーク枠
 * 使い方: 各サイトのページに <div id="network-picks"></div> と
 * このスクリプトの読み込みを置く。他サイトからは
 * https://hoshimichi-tarot.netlify.app/network.js を読み込むことで、
 * 一覧の更新が全サイトへ一括で反映される。
 * 自サイトは自動で除外され、他サイトが無い場合は枠ごと表示されない。
 */
(function () {
  var SITES = [
    { name: "ホシミチ・タロット", url: "https://hoshimichi-tarot.netlify.app/", host: "hoshimichi-tarot.netlify.app", desc: "登録不要・無料のタロット3枚引き占い" },
    { name: "ホシミチ相性占い", url: "https://hoshimichi-aishou.netlify.app/", host: "hoshimichi-aishou.netlify.app", desc: "登録不要・無料の2人の相性占い" },
    { name: "ホシミチ夢占い辞典", url: "https://hoshimichi-yume.netlify.app/", host: "hoshimichi-yume.netlify.app", desc: "見た夢の意味を引ける夢占い辞典" },
    { name: "ホシミチ誕生日占い", url: "https://hoshimichi-birthday.netlify.app/", host: "hoshimichi-birthday.netlify.app", desc: "366日すべての誕生日を解説する誕生日占い" },
    { name: "ホシミチ数秘術", url: "https://hoshimichi-numerology.netlify.app/", host: "hoshimichi-numerology.netlify.app", desc: "生年月日から運命数を診断する数秘術" }
  ];
  function pickSites(sites, currentHost, max) {
    var picked = [];
    for (var i = 0; i < sites.length && picked.length < max; i++) {
      if (sites[i].host !== currentHost) picked.push(sites[i]);
    }
    return picked;
  }
  function renderNetwork(doc, loc) {
    var picks = pickSites(SITES, loc.hostname, 3);
    var box = doc.getElementById("network-picks");
    if (box) {
      if (!picks.length) {
        box.style.display = "none";
      } else {
        var html = "<h2>他の占い・診断サイト</h2>";
        for (var i = 0; i < picks.length; i++) {
          html += '<p><a href="' + picks[i].url + '">' + picks[i].name + "</a> - " + picks[i].desc + "</p>";
        }
        box.innerHTML = html;
      }
    }
    var top = doc.getElementById("network-top");
    if (top) {
      if (!picks.length) {
        top.style.display = "none";
      } else {
        var links = "";
        for (var j = 0; j < picks.length; j++) {
          links += '<a href="' + picks[j].url + '">' + picks[j].name + "</a>";
        }
        top.innerHTML = "<span>姉妹サイト</span>" + links;
        top.style.display = "flex";
      }
    }
    return picks.length;
  }
  if (typeof window !== "undefined") {
    window.__NETWORK__ = { SITES: SITES, pickSites: pickSites, renderNetwork: renderNetwork };
    if (typeof document !== "undefined") {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { renderNetwork(document, location); });
      } else {
        renderNetwork(document, location);
      }
    }
  }
})();
