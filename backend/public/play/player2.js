(function () {
    if (window.__casinoPlayer2GuardLoaded) return;
    window.__casinoPlayer2GuardLoaded = true;

    var tripped = false;

    function stopCasinoTv() {
        if (tripped) return;
        tripped = true;

        // 1. Stop/destroy NanoPlayer if exposed
        try {
            if (window.player) {
                if (typeof window.player.pause === "function") window.player.pause();
                if (typeof window.player.destroy === "function") window.player.destroy();
            }
        } catch (e) {}

        // 2. Stop/clear any <video> elements
        document.querySelectorAll("video").forEach(function (v) {
            try {
                v.pause();
                v.removeAttribute("src");
                v.srcObject = null;
                v.load();
            } catch (e) {}
        });

        // 3. Remove spinner overlay & hide player containers
        var spinnerOverlay = document.getElementById("customNanoSpinnerOverlay");
        if (spinnerOverlay && spinnerOverlay.parentNode) {
            spinnerOverlay.parentNode.removeChild(spinnerOverlay);
        }

        document.querySelectorAll("canvas").forEach(function (c) {
            if (c.id !== "casinoGuardCanvas") {
                c.style.setProperty("display", "none", "important");
            }
        });

        // 4. Single debugger trap (no infinite freeze loop)
        try {
            (new Function("debugger"))();
        } catch (e) {}

        // 5. Block screen
        if (!document.getElementById("casino-devtools-guard")) {
            var guard = document.createElement("div");
            guard.id = "casino-devtools-guard";
            guard.style.cssText = [
                "position:fixed",
                "inset:0",
                "z-index:2147483647",
                "display:flex",
                "justify-content:center",
                "align-items:center",
                "background:#000",
                "color:#fff",
                "font-family:Arial,sans-serif",
                "font-size:18px",
                "text-align:center",
                "padding:0 20px"
            ].join(";");
            guard.textContent = "Inspection is not allowed for this stream.";
            (document.body || document.documentElement).appendChild(guard);
        }
    }

    // Docked DevTools size check (top-level only to reduce iframe false positives)
    if (window.top === window.self) {
        var sizeTimer = setInterval(function () {
            if (tripped) {
                clearInterval(sizeTimer);
                return;
            }
            var widthGap = (window.outerWidth - window.innerWidth) > 220;
            var heightGap = (window.outerHeight - window.innerHeight) > 220;
            if (widthGap || heightGap) {
                stopCasinoTv();
            }
        }, 800);
    }

    // Common DevTools keyboard shortcuts
    window.addEventListener("keydown", function (e) {
        var key = (e.key || "").toUpperCase();
        var isDevShortcut =
            key === "F12" ||
            (e.ctrlKey && e.shiftKey && (key === "I" || key === "J" || key === "C" || key === "U")) ||
            (e.metaKey && e.altKey && (key === "I" || key === "J" || key === "C"));

        if (isDevShortcut) {
            stopCasinoTv();
        }
    }, true);

    // Optional: expose manual trigger for debugging/testing
    window.__stopCasinoTv = stopCasinoTv;
})();