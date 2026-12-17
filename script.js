grid.innerHTML = list.map(p => `
    <div class="card product-card" data-category="${esc(p.category)}">
      <div class="img-wrap">
        ${p.tag === "new" ? `<span class="tag tag-new">${esc(t.tagNew)}</span>` : ""}
        ${p.tag === "popular" ? `<span class="tag tag-popular">${esc(t.tagPopular)}</span>` : ""}
        ${p.videoUrl
          ? `<video src="${esc(p.videoUrl)}" poster="${esc(p.image)}" controls playsinline preload="none"></video>`
          : `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.visibility='hidden'">`}
      </div>
      <div class="card-info">
        <div>
          <h4>${esc(p.name)}</h4>
          ${p.description ? `<p class="card-desc">${esc(p.description)}</p>` : ""}
          ${hasPrice(p)
            ? `<div class="price-amount">${esc(priceText(p, t))}</div>`
            : `<div class="price">${esc(t.contactPrice)}</div>`}
        </div>
        <a class="order-btn" href="${buildWaLink(p, t)}" target="_blank" rel="noopener">
          <i class="fab fa-whatsapp"></i> ${esc(t.orderBtn)}
        </a>
      </div>
    </div>`).join("");
