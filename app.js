(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const normalize = value => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim();

  const index = [];
  function entry(id, title, category, detail = "", filter = null) {
    index.push({ id, title, category, filter, name: normalize(title), keywords: normalize(title + " " + detail) });
  }

  for (const [id, title, category, detail] of [
    ["trang-chu", "Vương Quốc Rồng Cổ Đại", "Trang chủ", "DragonWorld Paper Minecraft Geyser Bedrock ViaVersion Java"],
    ["cau-chuyen", "Sau lớp phong ấn Hắc Diện Thạch", "Chương I · Truyền thuyết", "Lore thế giới world_dragon Long Vương sáu nguyên tố"],
    ["bat-dau", "Mở cổng vào thế giới rồng", "Chương II · Khởi hành", "Overworld cổng quay về đi lại world_dragon"],
    ["moi-lua", "Mồi Lửa Tim Rồng", "Công thức bàn chế tạo", "dragon_heart_igniter blaze powder bột quỷ lửa mắt ender bật lửa"],
    ["khung-cong", "Khung Hắc Diện Thạch Khóc", "Chương II · Khởi hành", "Crying Obsidian portal cấu trúc 2 x 3"],
    ["diem-sinh", "Dấu mốc quanh điểm đáp ban đầu", "Chương III · Quần xã", "spawn chunk 2 0 -2 0 shrine lò rèn chests làm mới 3600 7200"],
    ["dragon_king", "Long Vương", "Boss Đền Thờ", "DRAGON_KING 1350 HP 60 30 phase máu triệu hồi boss hồi sinh 7200"],
    ["lo-ren", "Lò Rèn Cổ Đại", "Chương V · Chế tạo", "ancient_forge giao diện 27 slot 34 công thức"],
    ["giap-nguyen-to", "Giáp Vảy Rồng (6 hệ · 24 món)", "Trang bị", "Kháng sát thương 10 phần trăm mỗi mảnh mũ áo quần giày 24 món"],
    ["vu-khi-cong-cu", "Vũ khí, Pháp khí & Chìa khóa", "Chế tạo", "Cung đại kiếm giày lướt gió kiếm dịch chuyển đá hồi thành chìa khóa"],
    ["giap-long-than", "Bộ Giáp Long Thần (Endgame)", "Trang bị", "dragon_god_helmet dragon_god_chestplate dragon_god_leggings dragon_god_boots"],
    ["ti-le-roi", "Bảng tỉ lệ rơi mặc định", "Chiến lợi phẩm", "loot rates config boss quái"],
    ["ap-trung", "Ấp trứng & Cưỡi rồng bay", "Chương VI · Bạn đồng hành", "hatching 300 giây 3 khối"],
    ["cuoi-rong", "Thuần hóa & Điều khiển trên không", "Chương VI · Bạn đồng hành", "mount camera bay ngạt ngã rơi phun nguyên tố geyser bedrock"],
    ["lenh", "Lệnh quản lý & Di chuyển", "Phụ lục · Sổ tay lệnh", "/dragonworld /dw quản trị quyền permissions"]
  ]) entry(id, title, category, detail);

  $("filters").innerHTML = '<button class="filter" data-filter="all" aria-pressed="true">Tất cả</button>' +
    wiki.elements.map(e => `<button class="filter" data-filter="${e.id}" style="--element:${e.color}" aria-pressed="false"><span aria-hidden="true">${e.mark}</span>${e.label}</button>`).join("");
  $("biome-filter").insertAdjacentHTML("beforeend", wiki.elements.map(e =>
    `<option value="${e.id}">${e.biome}</option>`).join(""));

  $("biome-grid").innerHTML = wiki.elements.map(e => {
    entry(e.biomeId, e.biome, "Quần xã", e.biomeId + " " + e.base + " " + e.terrain + " " + e.label, e.id);
    const sites = e.sites.map(([id, title, protect]) => {
      entry(id, title, "Công trình", id + " " + e.biome + (protect ? " bảo vệ" : ""), e.id);
      return `<li id="${id}"><span aria-hidden="true">◇</span><div>${title}${protect ? '<small class="protected">Có bảo vệ</small>' : ""}<code>${id}</code></div></li>`;
    }).join("");
    return `<article class="biome-card" id="${e.biomeId}" data-element="${e.id}" style="--element:${e.color}">
      <div class="card-art"><img src="assets/${e.id}.jpg" width="508" height="508" loading="lazy" alt=""><span class="element-tag"><span aria-hidden="true">${e.mark}</span> ${e.label}</span></div>
      <div class="card-content"><h3>${e.biome}</h3><code class="key">${e.biomeId} · <span class="base">${e.base}</span></code>
      <p>${esc(e.terrain)}</p><ul class="site-list">${sites}</ul></div>
    </article>`;
  }).join("");

  $("dragon-grid").innerHTML = wiki.elements.map(e => {
    const d = e.dragon;
    const skillText = d.skills.map(([name, info]) => name + " " + info).join(" ");
    entry(d.id, d.name, "Rồng nguyên tố", d.id + " " + d.hp + " " + d.melee + " dmg " + e.biome + " " + d.summary + " " + skillText, e.id);
    const skillsHtml = d.skills.map(([name, info]) => `<li><strong>${esc(name)}:</strong> <span>${esc(info)}</span></li>`).join("");
    return `<article id="${d.id}" class="panel dragon-card" data-element="${e.id}" style="--element:${e.color}">
      <div class="dragon-head"><h3>${d.name}</h3><strong class="hp">${d.hp} HP</strong></div>
      <div class="dragon-meta"><code class="key">${d.id}</code><span class="stat-pill">${d.melee} DMG cận chiến</span><span class="stat-pill">Chiêu mỗi ${esc(d.interval)}</span></div>
      <p>${esc(d.summary)}</p>
      <ul class="dragon-skills">${skillsHtml}</ul>
      <a class="dragon-biome" href="#${e.biomeId}">${e.mark} ${e.biome}</a>
    </article>`;
  }).join("");

  $("mob-table").tBodies[0].innerHTML = wiki.elements.flatMap(e => e.mobs.map(([id, name, hp, dmg, detail]) => {
    entry(id, name, "Sinh vật bản địa", id + " " + e.biome + " " + hp + " " + dmg + " " + detail, e.id);
    return `<tr id="${id}" data-element="${e.id}"><th scope="row">${name}<code class="key">${id}</code></th>
      <td><a href="#${e.biomeId}">${e.biome}</a></td><td>${hp} HP</td><td><code>${esc(dmg)}</code></td><td>${esc(detail)}</td></tr>`;
  })).join("");

  const elementsById = Object.fromEntries(wiki.elements.map(e => [e.id, e]));
  $("armor-grid").innerHTML = wiki.armorSets.map(set => {
    const element = elementsById[set.id];
    entry("giap-" + set.id, set.label, "Giáp Vảy Rồng", set.prefix + " " + set.scaleName + " " + set.bonus, set.id);
    const itemsHtml = set.pieces.map(([slot, title, scales]) => {
      const itemId = set.prefix + "_" + slot;
      entry(itemId, title, "Giáp Vảy Rồng", itemId + " " + set.label + " " + scales + " " + set.scaleName + " 1 Xương Rồng Cổ " + set.bonus, set.id);
      return `<li id="${itemId}"><div><strong>${esc(title)}</strong><code class="key">${itemId}</code></div><span>${scales} ${esc(set.scaleName)} + 1 Xương Rồng Cổ</span></li>`;
    }).join("");
    return `<article id="giap-${set.id}" class="panel armor-card" data-element="${set.id}" style="--element:${element.color}">
      <div class="armor-head"><h3>${esc(set.label)}</h3><span class="element-pill"><span aria-hidden="true">${element.mark}</span> ${esc(element.label)}</span></div>
      <p class="armor-bonus">${esc(set.bonus)}</p>
      <ul class="armor-pieces">${itemsHtml}</ul>
    </article>`;
  }).join("");

  $("recipe-grid").innerHTML = wiki.recipes.map(([id, title, mark, amounts, detail, label = id]) => {
    entry(id, title, "Lò Rèn", id + " " + label + " " + amounts.join(" ") + " " + detail);
    return `<article id="${id}" class="panel recipe-card"><span class="tile-symbol" aria-hidden="true">${mark}</span>
      <h3>${title}</h3><code class="key">${label}</code>
      <ul class="ingredients">${amounts.map(amount => `<li>${esc(amount)}</li>`).join("")}</ul><p>${esc(detail)}</p></article>`;
  }).join("");

  $("god-armor-grid").innerHTML = wiki.dragonGodPieces.map(([id, title, mark, amounts, detail]) => {
    entry(id, title, "Giáp Long Thần", id + " " + amounts.join(" ") + " " + detail);
    return `<article id="${id}" class="panel recipe-card god-card"><span class="tile-symbol" aria-hidden="true">${mark}</span>
      <h3>${esc(title)}</h3><code class="key">${id}</code>
      <ul class="ingredients">${amounts.map(amount => `<li>${esc(amount)}</li>`).join("")}</ul><p>${esc(detail)}</p></article>`;
  }).join("");

  $("loot-table").tBodies[0].innerHTML = wiki.loot.map(([name, elemental, king, mobs, id]) => {
    entry("loot-" + id, name, "Tỉ lệ rơi", id + " " + elemental + " " + king + " " + mobs
      + (id === "scale" ? " " + wiki.elements.map(e => e.scale).join(" ") : ""));
    return `<tr id="loot-${id}"><th scope="row">${name}${id === "scale" || id === "egg" ? "" : `<code class="key">${id}</code>`}</th>
      <td>${elemental}</td><td>${king}</td><td>${mobs}</td></tr>`;
  }).join("");

  $("hatch-table").tBodies[0].innerHTML = wiki.elements.map(e => {
    entry(e.egg, "Trứng Rồng " + e.label, "Ấp trứng", e.egg + " " + e.hatch + " " + e.dragon.name, e.id);
    return `<tr id="${e.egg}" data-element="${e.id}"><th scope="row">${e.label}<code class="key">${e.egg}</code></th><td>${e.hatch}</td></tr>`;
  }).join("");

  $("command-list").innerHTML = wiki.commands.map(([id, command, detail, perm]) => {
    entry("lenh-" + id, command, "Lệnh DragonWorld", command.replace("/dw", "/dragonworld") + " " + detail + " " + perm);
    return `<div class="command" id="lenh-${id}"><div><code>${esc(command)}</code><small>${perm}</small></div>
      <p>${esc(detail)}</p><button class="copy" aria-label="Sao chép ${esc(command)}" data-copy="${esc(command)}">Sao chép</button></div>`;
  }).join("");

  function setFilter(id, announce = true) {
    if (id !== "all" && !wiki.elements.some(e => e.id === id)) return;
    document.querySelectorAll("[data-element]").forEach(node => {
      node.hidden = id !== "all" && node.dataset.element !== id;
    });
    $("filters").querySelectorAll("button").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === id));
    });
    $("biome-filter").value = id;
    if (announce) $("filter-status").textContent = id === "all" ? "Hiển thị đủ sáu quần xã."
      : "Đang lọc theo hệ " + wiki.elements.find(e => e.id === id).label + ".";
  }
  $("filters").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (button) setFilter(button.dataset.filter);
  });
  $("biome-filter").addEventListener("change", event => setFilter(event.target.value));

  function reveal(hash) {
    if (!hash || hash === "#") return null;
    let id;
    try { id = decodeURIComponent(hash.slice(1)); } catch { return null; }
    const target = $(id);
    const filtered = target?.closest("[data-element]");
    if (filtered?.hidden) setFilter(filtered.dataset.element, false);
    document.querySelectorAll(".nav a").forEach(a => {
      if (a.hash === hash || a.hash === "#" + target?.closest(".chapter")?.id) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    return target;
  }
  window.addEventListener("hashchange", () => reveal(location.hash)?.scrollIntoView());
  if (location.hash) requestAnimationFrame(() => reveal(location.hash)?.scrollIntoView());

  const dialog = $("search-dialog");
  const input = $("search-input");
  const results = $("search-results");
  let selected = -1;
  let returnFocus;
  function search() {
    const phrase = normalize(input.value);
    const tokens = phrase.split(" ").filter(Boolean);
    const matches = tokens.length === 0 ? index.slice(1, 9) : index.filter(row =>
      tokens.every(word => row.keywords.includes(word))).sort((a, b) => {
        const rank = row => row.name === phrase ? 0 : row.name.startsWith(phrase) ? 1 : row.name.includes(phrase) ? 2 : 3;
        return rank(a) - rank(b);
      });
    selected = -1;
    $("search-count").textContent = tokens.length === 0 ? "Mục thường tra cứu"
      : matches.length ? `${matches.length} kết quả` : "Không tìm thấy. Hãy thử tên khác hoặc ID vật phẩm.";
    results.innerHTML = matches.map(row => `<li><a class="result" href="#${row.id}"><strong>${esc(row.title)}</strong>
      <small>${esc(row.category)}</small></a></li>`).join("");
    results.scrollTop = 0;
  }

  function openSearch() {
    if (dialog.open) return;
    returnFocus = document.activeElement;
    input.value = "";
    search();
    dialog.showModal();
    input.focus();
  }
  $("open-search").addEventListener("click", openSearch);
  input.addEventListener("input", search);
  document.addEventListener("keydown", event => {
    const editing = event.target instanceof HTMLElement && (event.target.isContentEditable ||
      ["INPUT", "SELECT", "TEXTAREA"].includes(event.target.tagName));
    if (!dialog.open && !editing && (event.key === "/" || ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k"))) {
      event.preventDefault();
      openSearch();
    }
  });

  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
      return;
    }
    const links = Array.from(results.querySelectorAll("a"));
    if (!links.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      selected = selected === -1 ? (step > 0 ? 0 : links.length - 1)
        : (selected + step + links.length) % links.length;
      links[selected].focus();
    } else if (event.key === "Enter" && document.activeElement === input) {
      event.preventDefault();
      links[Math.max(0, selected)].click();
    }
  });
  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)
        dialog.close();
    }
  });
  dialog.addEventListener("close", () => returnFocus?.focus());
  results.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    event.preventDefault();
    const target = reveal(link.hash);
    returnFocus = null;
    dialog.close();
    location.hash = link.hash;
    if (target) {
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    }
  });

  const menu = $("menu-trigger");
  const nav = $("navigation");
  function closeMenu() {
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "Mở điều hướng");
  }
  menu.addEventListener("click", () => {
    if (nav.classList.contains("open")) closeMenu();
    else {
      nav.classList.add("open");
      menu.setAttribute("aria-expanded", "true");
      menu.setAttribute("aria-label", "Đóng điều hướng");
    }
  });
  nav.addEventListener("click", event => {
    if (event.target.closest("a")) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open") && !dialog.open) {
      closeMenu();
      menu.focus();
    }
  });

  let toastTimer;
  $("command-list").addEventListener("click", async event => {
    const button = event.target.closest("button[data-copy]");
    if (!button) return;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      $("copy-status").textContent = "Đã sao chép lệnh.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(button.closest(".command").querySelector("code"));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $("copy-status").textContent = "Lệnh đã được chọn. Dùng chức năng sao chép của thiết bị.";
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { $("copy-status").textContent = ""; }, 3500);
  });
})();
