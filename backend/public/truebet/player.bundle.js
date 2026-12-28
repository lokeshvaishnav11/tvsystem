( () => {
    window.STREAM_PLAYER_SETTINGS = {
        videoPlayerId: "stream-player",
        groupId: "e89f0ed4-b154-457f-9726-9ee50f4487f9",
        ptype: "nano",
        gameType: "lucky7",
        type: "front",
        backgroundUrl: "/stream-assets/player/assets/videobg.jpg?v=1"
    };
    (function(r) {
        "use strict";
        var c = `
        <svg viewBox="0 0 25 25" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.56647 12.296V15.8239C6.56647 16.3269 6.80509 16.8001 7.20955 17.0992L11.9534 20.6073C13.0004 21.3816 14.4828 20.6341 14.4828 19.3319V6.58906C14.4828 5.28689 13.0004 4.53945 11.9534 5.3137L6.98681 8.98648C6.71381 9.18837 6.38323 9.29732 6.04368 9.29732H2.58621C1.71017 9.29732 1 10.0075 1 10.8835V15.0375C1 15.9135 1.71017 16.6237 2.58621 16.6237H3.55094M16.8621 9.75862L20.431 13.3276M20.431 13.3276L24 16.8966M20.431 13.3276L24 9.75862M20.431 13.3276L16.8621 16.8966" stroke="white" stroke-linecap="round"/>
        </svg>
    `
          , e = `
        <svg viewBox="0 0 25 25" fill="white" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.56647 12.296V15.8239C6.56647 16.3269 6.80509 16.8001 7.20955 17.0992L11.9534 20.6073C13.0004 21.3816 14.4828 20.6341 14.4828 19.3319V6.58906C14.4828 5.28689 13.0004 4.53945 11.9534 5.3137L6.98681 8.98648C6.71381 9.18837 6.38323 9.29732 6.04368 9.29732H2.58621C1.71017 9.29732 1 10.0075 1 10.8835V15.0375C1 15.9135 1.71017 16.6237 2.58621 16.6237H3.55094M21.0848 5.82257C24.9717 9.54574 24.9717 15.5822 21.0848 19.3053M18.9734 7.84499C21.6943 10.4512 21.6943 14.6767 18.9734 17.2829M16.8621 9.8674C18.4168 11.3567 18.4168 13.7712 16.8621 15.2605" stroke="white" stroke-linecap="round"/>
        </svg>
    `;
        r.StreamPlayerIcons = {
            mute: c.trim(),
            unmute: e.trim()
        }
    }
    )(window);
    (function(r) {
        "use strict";
        function c(e) {
            this.divider = e || 10,
            this.canvas = document.createElement("canvas"),
            this.canvas.className = "stream-player-spinner",
            this.context = this.canvas.getContext("2d"),
            this.startedAt = Date.now(),
            this.frame = 0,
            this.resize = this.resize.bind(this),
            this.draw = this.draw.bind(this),
            this.resize(),
            window.addEventListener("resize", this.resize, {
                passive: !0
            })
        }
        c.prototype.resize = function() {
            var e = Math.ceil(Math.max(window.innerWidth, window.innerHeight) / this.divider)
              , d = window.devicePixelRatio || 1;
            this.canvas.width = e * d,
            this.canvas.height = e * d,
            this.canvas.style.width = e + "px",
            this.canvas.style.height = e + "px"
        }
        ,
        c.prototype.show = function() {
            this.canvas.isConnected || document.body.appendChild(this.canvas),
            this.frame || (this.startedAt = Date.now(),
            this.frame = requestAnimationFrame(this.draw))
        }
        ,
        c.prototype.draw = function() {
            var e = this.context
              , d = this.canvas.width
              , o = this.canvas.height
              , n = 16
              , i = (Date.now() - this.startedAt) / 1e3
              , t = Math.floor(i * n) / n
              , a = Math.min(d, o);
            e.clearRect(0, 0, d, o),
            e.save(),
            e.translate(d / 2, o / 2),
            e.rotate(Math.PI * 2 * t),
            e.lineCap = "round",
            e.lineWidth = a / 30;
            for (var s = 0; s < n; s += 1)
                e.beginPath(),
                e.moveTo(a / 10, 0),
                e.lineTo(a / 4, 0),
                e.strokeStyle = "rgba(200, 200, 200," + s / n + ")",
                e.stroke(),
                e.rotate(Math.PI * 2 / n);
            e.restore(),
            this.frame = requestAnimationFrame(this.draw)
        }
        ,
        c.prototype.dispose = function() {
            this.frame && cancelAnimationFrame(this.frame),
            this.frame = 0,
            window.removeEventListener("resize", this.resize),
            this.canvas.remove()
        }
        ,
        r.StreamPlayerSpinner = c
    }
    )(window);
    (function(r) {
        "use strict";
        var c = new Set(["goal", "goal2", "teen20v1", "teen20b", "aaa", "btable", "teen32", "card32", "teen6", "teen33", "teenmuf", "dtl20", "dt202", "joker20", "dolidana", "worli3"]);
        function e() {
            return /Mobi|Android|iPhone|iPad|iPod|Tablet|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || "")
        }
        function d() {
            var n = navigator.userAgent || ""
              , i = navigator.platform || ""
              , t = i === "MacIntel" && navigator.maxTouchPoints > 1
              , a = /Safari/i.test(n) && !/Chrome|Chromium|CriOS|FxiOS|Edg|OPR|Opera/i.test(n);
            return e() || a || t
        }
        function o(n, i) {
            this.player = n,
            this.settings = i,
            this.muted = d() || i.gameType !== "teen20v1",
            this.buttons = null,
            this.onVisibilityChange = this.onVisibilityChange.bind(this),
            i.gameType === "worli3" && this.saveMutePreference(!0),
            document.addEventListener("visibilitychange", this.onVisibilityChange)
        }
        o.prototype.onStreamInfo = function(n) {
            var i = n && n.data && n.data.streamInfo
              , t = c.has(this.settings.gameType) || this.settings.ptype === "virtualcricket1" || this.settings.ptype === "dimcl";
            i && i.haveAudio && this.settings.type === "front" && t && this.createButtons()
        }
        ,
        o.prototype.createButtons = function() {
            if (!this.buttons) {
                var n = document.getElementById(this.settings.videoPlayerId);
                if (n) {
                    var i = this.createButton("Mute audio", r.StreamPlayerIcons.mute)
                      , t = this.createButton("Unmute audio", r.StreamPlayerIcons.unmute);
                    i.addEventListener("click", this.mute.bind(this)),
                    t.addEventListener("click", this.unmute.bind(this)),
                    n.append(i, t),
                    this.buttons = {
                        mute: i,
                        unmute: t
                    },
                    this.updateButtons()
                }
            }
        }
        ,
        o.prototype.createButton = function(n, i) {
            var t = document.createElement("button");
            return t.type = "button",
            t.className = "stream-player-audio-control",
            t.setAttribute("aria-label", n),
            t.innerHTML = i,
            t
        }
        ,
        o.prototype.mute = function() {
            this.muted = !0,
            this.saveMutePreference(!0),
            this.player && this.player.mute(),
            this.updateButtons()
        }
        ,
        o.prototype.unmute = function() {
            this.muted = !1,
            this.saveMutePreference(!1),
            this.applyVisibilityAudio(),
            this.updateButtons()
        }
        ,
        o.prototype.saveMutePreference = function(n) {
            if (this.settings.gameType === "worli3")
                try {
                    localStorage.setItem("isMuted", String(n))
                } catch {}
        }
        ,
        o.prototype.applyVisibilityAudio = function() {
            this.player && (e() && document.visibilityState !== "visible" ? this.player.mute() : this.muted || this.player.unmute())
        }
        ,
        o.prototype.onVisibilityChange = function() {
            e() && this.applyVisibilityAudio()
        }
        ,
        o.prototype.updateButtons = function() {
            this.buttons && (this.buttons.mute.style.display = this.muted ? "flex" : "none",
            this.buttons.unmute.style.display = this.muted ? "none" : "flex")
        }
        ,
        o.prototype.destroy = function() {
            document.removeEventListener("visibilitychange", this.onVisibilityChange)
        }
        ,
        o.shouldStartMuted = d,
        r.StreamPlayerAudioControls = o
    }
    )(window);
    (function(r) {
        "use strict";
        function c() {
            var t = new URL(r.location.href)
              , a = t.protocol === "file:"
              , s = a ? "localhost:6969" : t.host
              , l = s.indexOf("localhost") === 0 || s.indexOf("127.0.0.1") === 0
              , h = a ? "ws" : t.protocol === "https:" ? "wss" : "ws";
            return {
                url: t,
                host: s,
                localHost: l,
                scheme: h,
                apiBase: a ? "http://" + s : t.origin
            }
        }
        function e(t) {
            var a = new URL(r.location.href)
              , s = a.searchParams.get("id")
              , l = a.pathname.split("/").filter(Boolean)
              , h = l.findIndex(function(p) {
                return p === "newmediaplayer"
            })
              , m = h >= 0 ? l[h + 1] : "";
            return s || a.searchParams.get("gameType") || m || t.gameType || ""
        }
        function d(t, a) {
            var s = String(t || "");
            return !a.localHost && a.url.protocol === "https:" && s.indexOf("ws://") === 0 ? "wss://" + s.slice(5) : s
        }
        function o(t, a) {
            return a.scheme + "://" + a.host + "/stream/" + encodeURIComponent(t)
        }
        function n(t, a, s) {
            r.__STREAM_RELAY_ROUTE__ = s || null,
            r.__STREAM_RELAY_WSID__ = a || null,
            r.webSocketURL = t;
            try {
                console.log("[StreamViewer] websocket=" + t, s || {})
            } catch {}
            return t
        }
        async function i(t) {
            var a = c()
              , s = o(t, a);
            if (!t)
                return n(s, t, null);
            var l = r.__STREAM_RELAY_ROUTE__;
if (l && l.url)
    return n(d(l.url, a), l.wsid || t, l);
            var h = new AbortController
              , m = r.setTimeout(function() {
                h.abort()
            }, 5e3);
            try {
                var p = await fetch(a.apiBase + "/api/relay/route/" + encodeURIComponent(t), {
                    method: "GET",
                    cache: "no-store",
                    headers: {
                        Accept: "application/json"
                    },
                    signal: h.signal
                });
                if (!p.ok)
                    return n(s, t, null);
                var f = await p.json();
                if (f && f.url)
                    return n(d(f.url, a), t, f);
                if (f && f.host) {
                    var S = f.scheme || a.scheme;
                    !a.localHost && a.url.protocol === "https:" && (S = "wss");
                    var P = f.path || "/stream/" + encodeURIComponent(t);
                    return n(d(S + "://" + f.host + P, a), t, f)
                }
            } catch (_) {
                console.warn("[StreamPlayer] route lookup failed; using same-origin relay", _)
            } finally {
                r.clearTimeout(m)
            }
            return n(s, t, null)
        }
        r.StreamPlayerRoute = {
            resolve: i,
            resolveWsid: e
        }
    }
    )(window);
    (function(r) {
        "use strict";
        var c = "https://bintu.nanocosmos.de/stream/"
          , e = {
            url: "rtmp://localhost:1935/splay",
            streamname: "relay"
        };
        function d(t) {
            return new Promise(function(a) {
                if (!t || typeof r.fetch != "function") {
                    a([]);
                    return
                }
                var s = c + encodeURIComponent(t) + "/group?profile=player"
                  , l = new AbortController
                  , h = r.setTimeout(function() {
                    l.abort()
                }, 3e3);
                r.fetch(s, {
                    method: "GET",
                    cache: "no-store",
                    headers: {
                        Accept: "application/json"
                    },
                    signal: l.signal
                }).then(function(m) {
                    return m.ok ? m.json() : null
                }).then(function(m) {
                    var p = m && m.playout && m.playout.h5live || [];
                    a(p)
                }).catch(function() {
                    a([])
                }).then(function() {
                    r.clearTimeout(h)
                })
            }
            )
        }
        function o(t) {
            return t && typeof t.url == "string" && t.url ? {
                url: t.url,
                streamname: typeof t.streamname == "string" ? t.streamname : ""
            } : {
                url: e.url,
                streamname: e.streamname
            }
        }
        function n(t, a, s) {
            return {
                index: t,
                h5live: {
                    server: {
                        websocket: a
                    },
                    rtmp: o(s)
                }
            }
        }
        async function i(t, a) {
            if (!a)
                throw new Error("Stream relay URL is missing");
            for (var s = t.groupId || t.streamName, l = await d(s), h = l.length > 0 ? l.length : 1, m = [], p = 0; p < h; p += 1) {
                var f = l[p];
                m.push(n(p, a, f && f.rtmp))
            }
            return {
                entries: m,
                startIndex: 0
            }
        }
        r.StreamPlayerGroupSource = {
            load: i
        }
    }
    )(window);
    (function(r) {
        "use strict";
        function c(e, d, o) {
            var n = r.StreamPlayerAudioControls.shouldStartMuted() || e.gameType !== "teen20v1"
              , i = "fastadaptive";
            return {
                source: {
                    defaults: {
                        service: "bintu"
                    },
                    entries: d.entries,
                    startIndex: d.startIndex
                },
                playback: {
                    autoplay: !0,
                    automute: n,
                    muted: n,
                    latencyControlMode: i,
                    faststart: !0,
                    allowSafariHlsPlayback: !1,
                    allowSafariHlsFallback: !1
                },
                style: {
                    width: "auto",
                    height: "auto",
                    controls: !1,
                    scaling: "letterbox",
                    displayMutedAutoplay: !1
                },
                events: o
            }
        }
        r.StreamPlayerConfig = {
            create: c
        }
    }
    )(window);
    (function(r) {
        "use strict";
        var c = r.__STREAM_PLAYER_DIAGNOSTICS__ || {
            events: []
        };
        r.__STREAM_PLAYER_DIAGNOSTICS__ = c;
        function e(o) {
            var n = {
                name: o,
                elapsedMs: Math.round(performance.now())
            };
            c.events.push(n),
            c.events.length > 64 && c.events.shift(),
            new URL(r.location.href).searchParams.get("debug") === "1" && console.info("[StreamPlayerTiming]", o, n.elapsedMs + "ms")
        }
        function d(o) {
            function n(i) {
                var t;
                try {
                    t = JSON.stringify(i)
                } catch {
                    t = "Player error"
                }
                t === "{}" && (t = i && i.message || "Player error"),
                e("nano_error"),
                console.log("Player error = " + t),
                o.onRetry()
            }
            return {
                onReady: function() {
                    e("nano_ready")
                },
                onPlay: function(i) {
                    e("nano_play"),
                    o.onPlay(i)
                },
                onPause: function() {},
                onLoading: function() {
                    e("nano_loading")
                },
                onStartBuffering: function() {
                    e("nano_buffering_start")
                },
                onStopBuffering: function() {
                    e("nano_buffering_stop")
                },
                onWarning: function() {
                    e("nano_warning")
                },
                onStreamInfo: function(i) {
                    e("nano_stream_info"),
                    o.onStreamInfo(i)
                },
                onMute: function() {},
                onError: n,
                onDestroy: function() {}
            }
        }
        r.StreamPlayerEvents = {
            create: d,
            mark: e
        }
    }
    )(window);
    (function(r) {
        "use strict";
        var c = r.STREAM_PLAYER_SETTINGS;
        if (!c)
            throw new Error("Stream player settings are missing");
        var e = p(c)
          , d = r.NanoPlayer;
        delete r.NanoPlayer;
        var o = null
          , n = null
          , i = null
          , t = null
          , a = null
          , s = 0
          , l = !1
          , h = 2e3;
        function m(u) {
            r.StreamPlayerEvents && r.StreamPlayerEvents.mark(u)
        }
        function p(u) {
            var y = new URL(r.location.href)
              , v = new URLSearchParams(y.hash.replace(/^#/, ""))
              , w = y.pathname.split("/").filter(Boolean)
              , M = w.findIndex(function(T) {
                return T === "newmediaplayer"
            })
              , E = M >= 0 ? w[M + 1] : ""
              , g = Object.assign({}, u);
            return g.groupId = y.searchParams.get("groupId") || v.get("groupId") || u.groupId || u.streamName,
            g.gameType = y.searchParams.get("gameType") || E || u.gameType,
            g.videoPlayerId = u.videoPlayerId || "stream-player",
            g.wsid = r.StreamPlayerRoute.resolveWsid(g),
            g
        }
        function f() {
            l || s || (s = r.setTimeout(function() {
                if (s = 0,
                o && a) {
                    S();
                    return
                }
                i && i.destroy(),
                o && o.destroy(),
                i = null,
                o = null,
                I()
            }, h))
        }
        function S() {
            l || !o || !a || o.setup(a).then(function() {
                _(),
                P()
            }, f)
        }
        function P() {
            if (l)
                return;
            var u = Date.now();
            function y() {
                if (!l) {
                    var v = t && t.querySelector("video")
                      , w = v && v.readyState >= 2 && (v.currentTime > 0 || v.videoWidth > 0);
                    if (w) {
                        A();
                        return
                    }
                    Date.now() - u > 15e3 || r.setTimeout(y, 500)
                }
            }
            r.setTimeout(y, 500)
        }
        function _() {
            var u = t && t.querySelector("video");
            u && (u.requestVideoFrameCallback && !u.__streamFirstFrameObserved && (u.__streamFirstFrameObserved = !0,
            u.requestVideoFrameCallback(function() {
                m("video_first_frame"),
                A()
            })),
            u.autoplay = !0,
            u.playsInline = !0,
            u.defaultMuted = i.muted,
            u.muted = i.muted,
            u.setAttribute("autoplay", ""),
            u.setAttribute("playsinline", ""),
            u.setAttribute("webkit-playsinline", ""),
            u.setAttribute("poster", e.backgroundUrl),
            i.muted ? u.setAttribute("muted", "") : u.removeAttribute("muted"))
        }
        function A() {
            i && i.applyVisibilityAudio(),
            n && (n.dispose(),
            n = null),
            t && (t.style.visibility = "visible")
        }
        function C() {
            l || (l = !0,
            r.clearTimeout(s),
            s = 0,
            n && n.dispose(),
            i && i.destroy(),
            o && o.destroy(),
            t && (t.style.visibility = "hidden"))
        }
        async function I() {
            if (!l)
                try {
                    m("setup_route_start");
                    var u = await r.StreamPlayerRoute.resolve(e.wsid);
                    m("setup_route_ready");
                    var y = await r.StreamPlayerGroupSource.load(e, u);
                    if (m("setup_group_ready"),
                    l)
                        return;
                    if (!d)
                        throw new Error("NanoPlayer library did not load");
                    if (t = document.getElementById(e.videoPlayerId),
                    !t)
                        throw new Error("Stream player container is missing");
                    i = new r.StreamPlayerAudioControls(null,e),
                    o = new d(e.videoPlayerId),
                    i.player = o;
                    var v = r.StreamPlayerEvents.create({
                        onStreamInfo: function(w) {
                            i && i.onStreamInfo(w)
                        },
                        onPlay: A,
                        onRetry: f
                    });
                    a = r.StreamPlayerConfig.create(e, y, v),
                    m("setup_call"),
                    S()
                } catch (w) {
                    console.error("[StreamPlayer] player initialization failed", w),
                    f()
                }
        }
        document.addEventListener("gesturestart", function(u) {
            u.preventDefault()
        }, {
            passive: !1
        }),
        document.addEventListener("DOMContentLoaded", function() {
            n = new r.StreamPlayerSpinner(10),
            n.show(),
            r.addEventListener("pagehide", C, {
                once: !0
            }),
            I()
        }, {
            once: !0
        })
    }
    )(window);
}
)();
