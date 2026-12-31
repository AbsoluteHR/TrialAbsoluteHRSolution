import { animate } from "motion/mini";

export function initializeSite() {
  const loader = document.querySelector("[data-site-loader]");

  if (loader instanceof HTMLElement) {
    const loaderMessage = loader.querySelector("[data-loader-message]");
    const retryButton = loader.querySelector("[data-loader-retry]");
    const minimumVisibleTime = 360;
    const shownAt = performance.now();
    let hideTimeout;
    let pendingUrl = null;
    let navigationAttempt = 0;

    const hideLoader = () => {
      hideTimeout = window.setTimeout(() => {
        loader.classList.add("is-hidden");
        loader.setAttribute("aria-hidden", "true");
      }, Math.max(0, minimumVisibleTime - (performance.now() - shownAt)));
    };

    const showLoader = () => {
      window.clearTimeout(hideTimeout);
      loader.classList.remove("is-hidden");
      loader.setAttribute("aria-hidden", "false");
    };

    const showLoadError = (message) => {
      loader.classList.add("has-error");
      if (loaderMessage instanceof HTMLElement) {
        loaderMessage.textContent = message;
      }
      if (retryButton instanceof HTMLButtonElement) {
        retryButton.hidden = false;
      }
    };

    const navigateWithLoader = async (url) => {
      pendingUrl = url;
      const currentAttempt = ++navigationAttempt;
      showLoader();
      loader.classList.remove("has-error");
      if (loaderMessage instanceof HTMLElement) {
        loaderMessage.textContent = "Loading page…";
      }
      if (retryButton instanceof HTMLButtonElement) {
        retryButton.hidden = true;
      }

      if (!navigator.onLine) {
        showLoadError("Your internet connection appears to be offline. Reconnect, then retry.");
        return;
      }

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 20000);

      try {
        const response = await fetch(url, {
          method: "HEAD",
          cache: "no-store",
          credentials: "same-origin",
          signal: controller.signal,
        });

        if (currentAttempt !== navigationAttempt) {
          return;
        }

        if (response.status >= 500) {
          showLoadError("We couldn't load that page right now. Check your connection and retry.");
          return;
        }

        window.location.assign(url);
      } catch {
        if (currentAttempt === navigationAttempt) {
          showLoadError(
            navigator.onLine
              ? "The page couldn't be reached. Check your connection and retry."
              : "Your internet connection was lost. Reconnect, then retry.",
          );
        }
      } finally {
        window.clearTimeout(timeout);
      }
    };

    window.addEventListener("load", hideLoader, { once: true });
    if (document.readyState === "complete") {
      hideLoader();
    }

    retryButton?.addEventListener("click", () => {
      if (pendingUrl) {
        void navigateWithLoader(pendingUrl);
      }
    });

    window.addEventListener("online", () => {
      if (pendingUrl && retryButton instanceof HTMLButtonElement && !retryButton.hidden) {
        void navigateWithLoader(pendingUrl);
      }
    });

    document.addEventListener(
      "click",
      (event) => {
        if (!(event.target instanceof Element)) {
          return;
        }

        const link = event.target.closest("a");
        if (
          !(link instanceof HTMLAnchorElement) ||
          link.origin !== window.location.origin ||
          link.target === "_blank" ||
          link.hasAttribute("download") ||
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        ) {
          return;
        }

        const destination = new URL(link.href);
        const isDocumentNavigation =
          destination.pathname !== window.location.pathname ||
          destination.search !== window.location.search;

        if (isDocumentNavigation) {
          event.preventDefault();
          void navigateWithLoader(destination.href);
        }
      },
      true,
    );
  }

  const menuButton = document.querySelector("[data-nav-toggle]");
  const navigation = document.querySelector("[data-nav-menu]");

  if (menuButton instanceof HTMLButtonElement && navigation instanceof HTMLElement) {
    const setMenuOpen = (isOpen) => {
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu",
      );
      navigation.dataset.open = String(isOpen);
      navigation.classList.toggle("hidden", !isOpen && window.innerWidth < 1024);
    };

    menuButton.addEventListener("click", () => {
      setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
    });

    navigation.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
        navigation.classList.remove("hidden");
      } else if (menuButton.getAttribute("aria-expanded") !== "true") {
        navigation.classList.add("hidden");
      }
    });
  }

  const header = document.querySelector(".site-header");
  if (header instanceof HTMLElement) {
    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  document.querySelectorAll("[data-service-dialog]").forEach((dialog) => {
    if (!(dialog instanceof HTMLDialogElement)) {
      return;
    }

    const trigger = dialog.parentElement?.querySelector("[data-service-dialog-open]");
    if (!(trigger instanceof HTMLButtonElement)) {
      return;
    }

    trigger.addEventListener("click", () => {
      if (!dialog.open) {
        dialog.showModal();
      }
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        dialog.close();
      }
    });
  });

  document.querySelectorAll(".inquiry-menu").forEach((menu) => {
    if (!(menu instanceof HTMLDetailsElement)) {
      return;
    }

    menu.addEventListener("click", (event) => {
      const link = event.target instanceof Element
        ? event.target.closest("a")
        : null;

      if (link) {
        menu.open = false;
      }
    });

    document.addEventListener("click", (event) => {
      if (event.target instanceof Node && !menu.contains(event.target)) {
        menu.open = false;
      }
    });
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (revealItems.length === 0) {
    return;
  }

  document.documentElement.dataset.motion = "ready";
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }

        animate(
          entry.target,
          { opacity: 1, y: 0 },
          { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
        );
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -64px 0px" },
  );

  revealItems.forEach((element) => revealObserver.observe(element));
}
