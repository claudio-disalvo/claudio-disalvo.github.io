(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (_) {
      // Ignore storage errors in restricted browsing modes.
    }
    if (themeBtn) {
      const next = theme === "dark" ? "light" : "dark";
      themeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
      themeBtn.setAttribute("title", `Switch to ${next} theme`);
    }
  }

  if (themeBtn) {
    const initial = root.getAttribute("data-theme") || "light";
    setTheme(initial);
    themeBtn.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  // Assemble contact address dynamically so no plain email string appears in static HTML.
  const emailBtn = document.getElementById("email-btn");
  const emailReveal = document.getElementById("email-reveal");
  const emailLink = document.getElementById("email-link");
  const emailStatus = document.getElementById("email-copied");

  if (emailBtn && emailReveal && emailLink && emailStatus) {
    emailBtn.addEventListener("click", async () => {
      const user = emailBtn.dataset.u || "";
      const domain = emailBtn.dataset.d || "";
      const address = `${user}@${domain}`;

      emailLink.textContent = address;
      emailLink.setAttribute("href", `mailto:${address}`);
      emailReveal.hidden = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(address);
          emailStatus.hidden = false;
          window.setTimeout(() => {
            emailStatus.hidden = true;
          }, 2200);
        } catch (_) {
          emailStatus.hidden = true;
        }
      }
    });
  }

  // Expandable Abstract / BibTeX drawers per publication card.
  document.querySelectorAll(".pub-card").forEach((card) => {
    const buttons = card.querySelectorAll("[data-drawer-target]");
    const drawers = card.querySelectorAll(".pub-drawer");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-drawer-target");
        const targetDrawer = targetId ? document.getElementById(targetId) : null;
        if (!targetDrawer) return;

        const willOpen = targetDrawer.hidden;

        drawers.forEach((d) => {
          d.hidden = true;
        });
        buttons.forEach((b) => {
          b.setAttribute("aria-expanded", "false");
        });

        if (willOpen) {
          targetDrawer.hidden = false;
          btn.setAttribute("aria-expanded", "true");
        }
      });
    });

    const copyBtn = card.querySelector("[data-copy-bib]");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const targetId = copyBtn.getAttribute("data-copy-bib");
        const pre = targetId ? document.getElementById(targetId) : null;
        if (!pre) return;

        const orig = copyBtn.textContent;
        try {
          await navigator.clipboard.writeText(pre.textContent || "");
          copyBtn.textContent = "Copied";
        } catch (_) {
          copyBtn.textContent = "Select & Copy";
        }
        window.setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1800);
      });
    }
  });
})();
