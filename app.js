/**
 * ==========================================================================
 * ETERNA — Configuración Central de Enlaces
 * Edita aquí tu número de WhatsApp y URLs oficiales cuando quieras.
 * ==========================================================================
 */
const ETERNA_CONFIG = {
  brandName: "ETERNA — Joyería & Bisutería",

  // Redes sociales
  socials: {
    instagram: "https://www.instagram.com/eterna_gye/",
    tiktok: "https://www.tiktok.com/@eterna_ecu?lang=es",
    facebook: "https://www.facebook.com/profile.php?id=61597690674049"
  },

  // WhatsApp: número con código de país sin '+' ni espacios
  whatsapp: {
    phone: "593967293859",
    message: "Hola Eterna, me gustaría saber más sobre...."
  },

  // Playlist oficial de Spotify
  spotifyPlaylistUrl: "https://open.spotify.com/playlist/2d8SG6jB3UDMpv1hDZqajT?si=17zhiySpQkCG0dsj4KTRMA"
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Inyectar enlaces desde ETERNA_CONFIG
  const linkInstagram = document.getElementById("linkInstagram");
  const linkTiktok = document.getElementById("linkTiktok");
  const linkFacebook = document.getElementById("linkFacebook");
  const linkWhatsapp = document.getElementById("linkWhatsapp");
  const linkSpotify = document.getElementById("linkSpotify");

  if (linkInstagram) linkInstagram.href = ETERNA_CONFIG.socials.instagram;
  if (linkTiktok) linkTiktok.href = ETERNA_CONFIG.socials.tiktok;
  if (linkFacebook) linkFacebook.href = ETERNA_CONFIG.socials.facebook;

  if (linkWhatsapp) {
    const cleanPhone = (ETERNA_CONFIG.whatsapp.phone || "").replace(/\D/g, "");
    const encodedText = encodeURIComponent(ETERNA_CONFIG.whatsapp.message);
    linkWhatsapp.href = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodedText}`
      : `https://wa.me/?text=${encodedText}`;
  }

  if (linkSpotify) {
    linkSpotify.href = ETERNA_CONFIG.spotifyPlaylistUrl;
  }

  // 2. Acordeón desplegable de Redes Sociales
  const socialsAccordion = document.getElementById("socialsAccordion");
  const socialsTrigger = document.getElementById("socialsTrigger");

  if (socialsAccordion && socialsTrigger) {
    socialsTrigger.addEventListener("click", () => {
      const isOpen = socialsAccordion.classList.toggle("is-open");
      socialsTrigger.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 3. Cambio de atmósfera: Editorial Perla <-> Terciopelo Vino
  const themeToggle = document.getElementById("themeToggle");
  const rootHtml = document.documentElement;
  const savedTheme = localStorage.getItem("eterna-theme");

  if (savedTheme === "wine" || savedTheme === "pearl") {
    rootHtml.setAttribute("data-theme", savedTheme);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = rootHtml.getAttribute("data-theme") === "wine" ? "wine" : "pearl";
      const next = current === "pearl" ? "wine" : "pearl";
      rootHtml.setAttribute("data-theme", next);
      localStorage.setItem("eterna-theme", next);
    });
  }

  // 4. Botón Compartir / Copiar enlace
  const shareBtn = document.getElementById("shareBtn");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  };

  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      const shareUrl = window.location.href.startsWith("http")
        ? window.location.href
        : ETERNA_CONFIG.socials.instagram;

      if (navigator.share && window.location.href.startsWith("http")) {
        try {
          await navigator.share({
            title: ETERNA_CONFIG.brandName,
            text: "Descubre ETERNA — Joyería y bisutería fina.",
            url: shareUrl
          });
          return;
        } catch (_) {
          // El usuario canceló el menú nativo
          return;
        }
      }

      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Enlace copiado al portapapeles");
      } catch (_) {
        showToast("Comparte @eterna_gye");
      }
    });
  }

  // 5. Año dinámico en el pie de página
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
