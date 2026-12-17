/* ============================================================
   config.js  —  THE ONLY FILE WHERE YOU PASTE YOUR KEYS
   (Both index.html and admin.html read from here.)
   ============================================================ */
window.APP_CONFIG = {
  // 1) Supabase → Project Settings → API
  SUPABASE_URL: "https://ojgliaraeocycwzydsmr.supabase.co/rest/v1/",            // e.g. https://abcdxyz.supabase.co
  SUPABASE_ANON_KEY: "sb_publishable_AjbDD0eKRVaIqECAIq3PBA_SNQEeTqX",  // the "anon / public" key (NOT service_role!)

  // 2) Cloudinary → Dashboard + Settings → Upload → Upload presets
  CLOUDINARY_CLOUD_NAME: "rspaniyx",
  CLOUDINARY_UPLOAD_PRESET: "417927399162166", // must be an UNSIGNED preset

  // 3) Business details
  BUSINESS_NAME: "नंदकुमार फेटेवाले",
  WHATSAPP_NUMBER: "919766114461",   // country code + number, no "+" or spaces
  PHONE_DISPLAY: "9766114461",
  LOCATION_TEXT: "आखाडा बाळापूर, ता. कळमनुरी, जि. हिंगोली",

  // 4) Photo watermark (applied on delivery by Cloudinary; original is untouched)
  ENABLE_WATERMARK: true,
  WATERMARK_TEXT: "Nandkumar Fetewale",   // keep English letters; avoid commas

  // 5) Upload limits (Cloudinary free plan: 10 MB image, 100 MB video)
  MAX_IMAGE_MB: 10,
  MAX_VIDEO_MB: 100
};

/* ---------- Helpers shared by both pages ---------- */
window.isConfigured = function () {
  const c = window.APP_CONFIG;
  return ![c.SUPABASE_URL, c.SUPABASE_ANON_KEY, c.CLOUDINARY_CLOUD_NAME, c.CLOUDINARY_UPLOAD_PRESET]
    .some(v => !v || String(v).startsWith("YOUR_"));
};

/**
 * Build an optimized Cloudinary delivery URL from the stored secure_url.
 *  Photos : e_improve (auto colour/brightness) + optional text watermark + f_auto + q_auto
 *  Videos : q_auto + f_auto (mobile-friendly streaming), width capped at 720px
 *  opts.width  -> max width in px
 *  opts.poster -> for videos: return a JPG thumbnail of the first frame
 *  opts.mark   -> false to skip the watermark (e.g. for tiny admin thumbnails)
 */
window.optimizeUrl = function (url, type, opts) {
  opts = opts || {};
  if (!url || url.indexOf("/upload/") === -1) return url;
  const C = window.APP_CONFIG;
  const w = opts.width || 800;
  let t;
  if (type === "video") {
    if (opts.poster) {
      t = "so_0,f_jpg,q_auto,w_" + w + ",c_limit";
      return url.replace("/upload/", "/upload/" + t + "/").replace(/\.[a-z0-9]+$/i, ".jpg");
    }
    t = "q_auto,f_auto,w_" + Math.min(w, 720) + ",c_limit";
  } else {
    t = "e_improve,w_" + w + ",c_limit";
    if (C.ENABLE_WATERMARK && opts.mark !== false && C.WATERMARK_TEXT) {
      t += "/l_text:Arial_30_bold:" + encodeURIComponent(C.WATERMARK_TEXT) +
           ",co_white,o_70,g_south_east,x_12,y_12";
    }
    t += "/f_auto,q_auto";
  }
  return url.replace("/upload/", "/upload/" + t + "/");
};
