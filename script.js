async function loadProducts() {
  let livePosts = [];

  // १. नवीन Supabase डेटाबेसमधून लाइव्ह फोटो/व्हिडिओ आणणे
  try {
    if (window.isConfigured && window.isConfigured() && window.supabase) {
      const C = window.APP_CONFIG;
      const sb = window.supabase.createClient(C.SUPABASE_URL, C.SUPABASE_ANON_KEY);
      const { data, error } = await sb.from("feta_posts")
        .select("id,feta_title,description_update,media_url,media_type,created_at")
        .order("created_at", { ascending: false });

      if (!error && Array.isArray(data)) {
        livePosts = data.map(p => ({
          id: "live-" + p.id,
          name: p.feta_title,
          category: "नवरदेव फेटा",
          description: p.description_update || "",
          price: 0,
          image: p.media_type === "video"
            ? optimizeUrl(p.media_url, "video", { poster: true, width: 720 })
            : optimizeUrl(p.media_url, "image", { width: 800 }),
          videoUrl: p.media_type === "video" ? optimizeUrl(p.media_url, "video", { width: 720 }) : null,
          tag: "new"
        }));
      }
    }
  } catch (e) {
    console.log("Supabase fetch fallback:", e);
  }

  // २. जुने ३१ फेटे (products.json किंवा defaultProducts) लोड करणे
  let base = defaultProducts;
  try {
    const res = await fetch("products.json", { cache: "no-cache" });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length) base = data;
    }
  } catch (e) {}

  // ३. नवीन लाइव्ह पोस्ट + जुने ३१ फेटे एकत्र करणे
  allProducts = livePosts.concat(getExtraProducts()).concat(base);
  renderProducts();
  renderGallery();
}
