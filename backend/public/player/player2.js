(function () {
    var tripped = false;
    var hasUplineError = false;
    var isPlaying = false;
    var playerInstance = null;
    var started = false;

    // 1. Steady CSS spinner + Aliplayer default blink/overlay suppression
    var style = document.createElement('style');
    style.id = 'steady-loader-style';
    style.textContent = [
        '#J_prismPlayer .prism-loading,',
        '#J_prismPlayer .prism-error-content,',
        '#J_prismPlayer .prism-big-play-btn,',
        '#play-overlay { display: none !important; opacity: 0 !important; pointer-events: none !important; }',
        '#steady-stream-loader {',
        '  position: fixed; inset: 0; z-index: 99999;',
        '  display: flex; justify-content: center; align-items: center;',
        '  background: #000;',
        '}',
        '#steady-stream-spinner {',
        '  width: 46px; height: 46px;',
        '  border: 4px solid rgba(255,255,255,0.22);',
        '  border-top-color: #fff;',
        '  border-radius: 50%;',
        '  animation: steadySpin 0.85s linear infinite;',
        '}',
        '@keyframes steadySpin { to { transform: rotate(360deg); } }'
    ].join('\n');
    document.head.appendChild(style);

    var loader = document.createElement('div');
    loader.id = 'steady-stream-loader';
    loader.innerHTML = '<div id="steady-stream-spinner"></div>';
    document.body.appendChild(loader);

    function hideLoader() {
        if (loader) loader.style.display = 'none';
    }

    function showLoader() {
        if (!hasUplineError && !tripped && loader) loader.style.display = 'flex';
    }

    // function killPlayerOnDevTools() {
    //     if (tripped) return;
    //     tripped = true;

    //     try {
    //         if (playerInstance) {
    //             if (playerInstance.pause) playerInstance.pause();
    //             if (playerInstance.dispose) playerInstance.dispose();
    //         }
    //     } catch (e) {}

    //     document.querySelectorAll('#J_prismPlayer video').forEach(function (v) {
    //         try {
    //             v.pause();
    //             v.src = '';
    //             v.load();
    //         } catch (e) {}
    //     });

    //     var container = document.getElementById('J_prismPlayer');
    //     if (container) container.innerHTML = '';

    //     hideLoader();

    //     try {
    //         (new Function('debugger'))();
    //     } catch (e) {}

    //     var guard = document.createElement('div');
    //     guard.id = 'devtools-guard-screen';
    //     guard.style.cssText = [
    //         'position:fixed', 'inset:0', 'z-index:2147483647',
    //         'display:flex', 'justify-content:center', 'align-items:center',
    //         'background:#000', 'color:#fff', 'font-family:Arial,sans-serif',
    //         'font-size:18px', 'text-align:center', 'padding:0 20px'
    //     ].join(';');
    //     guard.textContent = 'Inspection is not allowed for this stream.';
    //     document.body.appendChild(guard);
    // }

    // Sirf top-level window par docked DevTools size check (iframe false positives avoid)
    if (window.top === window.self) {
        var sizeCheck = setInterval(function () {
            if (tripped) {
                clearInterval(sizeCheck);
                return;
            }
            var wGap = (window.outerWidth - window.innerWidth) > 220;
            var hGap = (window.outerHeight - window.innerHeight) > 220;
            // if (wGap || hGap) {
            //     killPlayerOnDevTools();
            // }
        }, 800);
    }

    // Common DevTools shortcuts
    window.addEventListener('keydown', function (e) {
        var k = (e.key || '').toUpperCase();
        if (
            k === 'F12' ||
            (e.ctrlKey && e.shiftKey && (k === 'I' || k === 'J' || k === 'C')) ||
            (e.metaKey && e.altKey && (k === 'I' || k === 'J' || k === 'C'))
        ) {
            killPlayerOnDevTools();
        }
    }, true);

    function showUplineNotAvailable() {
        if (hasUplineError || tripped || document.getElementById('upline-not-available')) return;
        hasUplineError = true;
        try { if (playerInstance && playerInstance.pause) playerInstance.pause(); } catch (e) {}
        hideLoader();

        var msg = document.createElement('div');
        msg.id = 'upline-not-available';
        msg.style.cssText = [
            'position:fixed', 'inset:0', 'z-index:999999',
            'display:flex', 'justify-content:center', 'align-items:center',
            'background:#000', 'color:#fff', 'font-family:Arial,sans-serif',
            'font-size:18px', 'text-align:center', 'padding:0 20px'
        ].join(';');
        msg.textContent = 'Stream not available from upline';
        document.body.appendChild(msg);
    }

    function isStreamURL(url) {
        if (typeof url !== 'string') return false;
        return (
            url.indexOf('stream-cdnx.uhdmovies.online/stream-') !== -1 ||
            url.indexOf('jokerzet.com/artc-stream') !== -1
        );
    }

    var origFetch = window.fetch;
    if (origFetch) {
        window.fetch = function (input, init) {
            var url = (typeof input === 'string') ? input : (input && input.url);
            return origFetch.apply(this, arguments).then(function (resp) {
                if (!hasUplineError && !tripped && isStreamURL(url) && resp && resp.status === 404) {
                    showUplineNotAvailable();
                }
                return resp;
            });
        };
    }

    var origOpen = XMLHttpRequest.prototype.open;
    XMLHttpRequest.prototype.open = function (method, url) {
        this.__streamURL = url;
        return origOpen.apply(this, arguments);
    };
    var origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function () {
        this.addEventListener('load', function () {
            if (!hasUplineError && !tripped && isStreamURL(this.__streamURL) && this.status === 404) {
                showUplineNotAvailable();
            }
        });
        return origSend.apply(this, arguments);
    };

    function bindVideoEvents() {
        var video = document.querySelector('#J_prismPlayer video');
        if (!video || video.__steadyBound) return;
        video.__steadyBound = true;

        video.muted = true;
        video.addEventListener('playing', function () {
            isPlaying = true;
            hideLoader();
        });
        video.addEventListener('canplay', function () {
            if (!video.paused) {
                isPlaying = true;
                hideLoader();
            }
        });
        video.addEventListener('waiting', function () {
            if (!hasUplineError && !tripped) showLoader();
        });
    }

    function startPlayer() {
        if (started || hasUplineError || tripped) return;
        started = true;
        showLoader();

        playerInstance = new Aliplayer({
            license: {
                domain: "play.xfeed247.live",
                key: "MPtPIFYkvVe0Dcu06632ad3d75adb4ec7937ff7794805135a"
            },
            id: 'J_prismPlayer',
            source: tvData.hwSecret,
            isLive: true,
            rtsFallback: false,
            autoplay: true,
            muted: true
        }, function () {
            bindVideoEvents();
            try {
                if (playerInstance.setMute) playerInstance.setMute(true);
                if (playerInstance.play) playerInstance.play();
            } catch (e) {}
        });

        playerInstance.on('ready', bindVideoEvents);
        playerInstance.on('playing', function () {
            isPlaying = true;
            hideLoader();
        });
        playerInstance.on('error', function (event) {
            if (hasUplineError || tripped) return;
            var err = event && event.paramData;
            if (err && (err.errorCode === 10201 || err.errorCodeName === 'ERROR_AUTOPLAY_ERROR')) {
                try {
                    if (playerInstance.setMute) playerInstance.setMute(true);
                    if (playerInstance.play) playerInstance.play();
                } catch (e) {}
                return;
            }
            if (!isPlaying) showLoader();
        });
    }

    document.addEventListener('click', function () {
        if (!playerInstance || tripped) return;
        try {
            if (playerInstance.setMute) playerInstance.setMute(false);
            else if (playerInstance.unmute) playerInstance.unmute();
        } catch (e) {}
    }, { once: true });

    var poll = setInterval(function () {
        bindVideoEvents();
        if (isPlaying || hasUplineError || tripped) clearInterval(poll);
    }, 300);

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () {
            setTimeout(startPlayer, 100);
        });
    } else {
        setTimeout(startPlayer, 100);
    }
})();