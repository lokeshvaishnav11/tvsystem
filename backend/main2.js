const express = require("express");
const path = require("path");
const http = require("node:http");
const { Readable } = require("node:stream");
const { pipeline } = require("node:stream/promises");
const WebSocket = require("ws");
const axios = require("axios");
const { SocksProxyAgent } = require("socks-proxy-agent");

const app = express();
const PORT = 5000;

const PUBLIC_DOMAIN = "shayam-hd-movies.akamster.com";

const UPSTREAM = "https://stream-s-43.uhdmovies.online";
const CASINO_UPSTREAM = UPSTREAM;
const HLS_UPSTREAM = "https://cdn-2-m3u8.uhdmovies.online";
const ARTC_HTTP_UPSTREAM = "https://stream-cdnx.uhdmovies.online";

const WS_UPSTREAM = "wss://ws-casino-stream.uhdmovies.online";
const CASINO_WS_UPSTREAM = WS_UPSTREAM;

// =============================================
// SPORTS DOMAIN WHITELIST
// =============================================

const SPORTS_WHITELIST = [
    "admin.betx99.co",
    "admin.star-99.com",
    "nataraj9.com",
    "allpanel6.app",
    "dhamaka365.com",
    "betx99.co",
    "star-99.com",
    "titans.guru",
    "tigerexc99.com",
    "stake369.com"
];

// =============================================
// CASINO DOMAIN WHITELIST
// =============================================

const CASINO_WHITELIST = [
    "admin.betx99.co",
    "admin.star-99.com",
    "nataraj9.com",
    "allpanel6.app",
    "dhamaka365.com",
    "betx99.co",
    "star-99.com",
    "titans.guru",
    "tigerexc99.com",
    "stake369.com"
];

// =============================================
// DIRECT CONFIGURATION - NO ENV
// =============================================

const PROXY_URL = "socks5h://127.0.0.1:9050";

const proxyAgent = PROXY_URL
    ? new SocksProxyAgent(PROXY_URL)
    : undefined;
const HEADERS = {
    Origin: "https://35peti.com",
    Referer: "https://35peti.com/"
};

// =============================================
// DOMAIN RESTRICTION + NESTED IFRAME
// =============================================

function checkDomain(whitelist) {
    return (req, res, next) => {

        res.setHeader("Cache-Control", "private, no-store");

        res.setHeader(
            "Content-Security-Policy",
            "frame-ancestors " +
            (whitelist.length
                ? whitelist.map(domain => `https://${domain}`).join(" ")
                : "'none'")
        );

        try {
            const source =
                req.headers.referer ||
                req.headers.origin;

            if (!source) {
                return res.status(403).send(
                    "Domain not whitelisted"
                );
            }

            const hostname = new URL(source)
                .hostname.toLowerCase();

            const allowed = whitelist.some(
                domain => domain.toLowerCase() === hostname
            );

            if (!allowed) {
                console.log("Blocked domain:", hostname);

                return res.status(403).send(
                    "Domain not whitelisted"
                );
            }

            console.log("Allowed domain:", hostname);

            return next();

        } catch (error) {
            return res.status(403).send(
                "Domain not whitelisted"
            );
        }
    };
}

// =============================================
// HTTP FETCH HELPER
// =============================================

async function fetchHTML(url) {
    return axios.get(url, {
        httpAgent: proxyAgent,
        httpsAgent: proxyAgent,
        proxy: false,

        headers: {
            Accept: "text/html",
            ...HEADERS
        },

        timeout: 20000,
        maxRedirects: 0,
        responseType: "text",
        validateStatus: () => true
    });
}

// =============================================
// STATIC FILES
// =============================================

app.use(
    "/m3u8player",
    express.static(
        path.join(__dirname, "public", "m3u8player")
    )
);

app.use(
    "/player",
    express.static(
        path.join(__dirname, "public", "player")
    )
);

app.use(
    "/proxy",
    express.static(
        path.join(__dirname, "public", "proxy")
    )
);

// =============================================
// SPORTS HTML
// =============================================

app.get(
    "/sport/:id",
    checkDomain(SPORTS_WHITELIST),
    async (req, res) => {
        try {
            const id = encodeURIComponent(req.params.id);

            const url = `${UPSTREAM}/sports-stream?id=${id}`;

            console.log("Sports fetching:", url);

            const response = await fetchHTML(url);

            if (response.status >= 300) {
                return res.status(502).send(
                    "Sports upstream unavailable"
                );
            }

            let html = response.data;

            html = html.replace(
                /httpBaseURL\s*:\s*["'][^"']+["']/,
                `httpBaseURL: "https://${PUBLIC_DOMAIN}/cdn-live/cdn-2-m3u8.uhdmovies.online/live"`
            );

            html = html.replace(
                /artc:\/\/stream-cdnx\.uhdmovies\.online(?=\/)/g,
                `artc://${PUBLIC_DOMAIN}/artc-stream`
            );

            return res
                .status(response.status)
                .type("html")
                .send(html);

        } catch (error) {
            console.error(
                "Sports fetch error:",
                error.message
            );

            return res.status(502).send(
                "Unable to fetch stream HTML"
            );
        }
    }
);

// =============================================
// ARTC STREAM
// =============================================

app.post("/artc-stream/*streamPath", async (req, res) => {
    try {
        const parts = req.params.streamPath;

        const streamPath = Array.isArray(parts)
            ? parts.join("/")
            : String(parts || "");

        if (
            !streamPath ||
            streamPath.startsWith("/") ||
            streamPath.includes("\\") ||
            streamPath.split("/").some(
                part => part === "." || part === ".."
            )
        ) {
            return res.status(400).send(
                "Invalid stream path"
            );
        }

        const upstreamUrl = new URL(
            `/${streamPath}`,
            ARTC_HTTP_UPSTREAM
        );

        if (
            upstreamUrl.origin !==
            new URL(ARTC_HTTP_UPSTREAM).origin
        ) {
            return res.status(400).send(
                "Invalid upstream"
            );
        }

        const response = await fetch(upstreamUrl, {
            method: "POST",

            headers: {
                "Content-Type":
                    req.headers["content-type"] ||
                    "application/octet-stream",

                Accept: "application/octet-stream",

                ...HEADERS
            },

            body: req,
            duplex: "half",
            redirect: "error"
        });

        res.status(response.status);

        res.setHeader(
            "Content-Type",
            response.headers.get("content-type") ||
            "application/octet-stream"
        );

        if (!response.body) {
            return res.end();
        }

        await pipeline(
            Readable.fromWeb(response.body),
            res
        );

    } catch (error) {
        console.error("ARTC error:", error.message);

        if (!res.headersSent) {
            return res.status(502).send("Upstream error");
        }

        res.destroy(error);
    }
});

// =============================================
// HLS PLAYLIST
// =============================================

app.get(
    "/cdn-live/cdn-2-m3u8.uhdmovies.online/live/streams/:filename",
    async (req, res) => {
        try {
            const { filename } = req.params;

            if (!/^[\w-]+\.m3u8$/.test(filename)) {
                return res.status(400).send(
                    "Invalid filename"
                );
            }

            const url =
                `${HLS_UPSTREAM}/live/streams/${filename}`;

            const response = await fetch(url, {
                headers: {
                    Accept: "application/vnd.apple.mpegurl",
                    ...HEADERS
                },
                redirect: "error"
            });

            if (!response.ok) {
                return res.status(response.status).send(
                    "Unable to fetch playlist"
                );
            }

            let body = await response.text();

            body = body
                .split("\n")
                .map(line => {
                    const segmentPath = line.trim();

                    if (
                        segmentPath.startsWith("/") &&
                        !segmentPath.startsWith("//")
                    ) {
                        return `/lok-stream-1234${segmentPath}`;
                    }

                    return line;
                })
                .join("\n");

            return res
                .status(response.status)
                .set(
                    "Content-Type",
                    "application/vnd.apple.mpegurl"
                )
                .send(body);

        } catch (error) {
            console.error(
                "Playlist error:",
                error.message
            );

            return res.status(502).send(
                "Upstream error"
            );
        }
    }
);

// =============================================
// HLS BINARY SEGMENTS
// =============================================

app.get("/lok-stream-1234/*path", async (req, res) => {
    try {
        const segments = req.params.path;

        const segmentPath = Array.isArray(segments)
            ? segments.join("/")
            : String(segments || "");

        if (
            !segmentPath ||
            segmentPath.startsWith("/") ||
            segmentPath.includes("\\") ||
            segmentPath.split("/").some(
                part => part === "." || part === ".."
            )
        ) {
            return res.status(400).send(
                "Invalid segment path"
            );
        }

        const url = `${HLS_UPSTREAM}/${segmentPath}`;

        const response = await fetch(url, {
            headers: {
                Accept: "application/octet-stream",
                ...HEADERS
            },
            redirect: "error"
        });

        res.status(response.status);

        res.setHeader(
            "Content-Type",
            response.headers.get("content-type") ||
            "video/mp2t"
        );

        if (!response.body) {
            return res.end();
        }

        await pipeline(
            Readable.fromWeb(response.body),
            res
        );

    } catch (error) {
        console.error("Segment error:", error.message);

        if (!res.headersSent) {
            return res.status(502).send(
                "Upstream error"
            );
        }

        res.destroy(error);
    }
});

// =============================================
// CASINO HTML
// =============================================

app.get(
    "/casino/:id",
    checkDomain(CASINO_WHITELIST),
    async (req, res) => {
        try {
            const id = encodeURIComponent(req.params.id);

            const url =
                `${CASINO_UPSTREAM}/casino-stream?id=${id}`;

            console.log("Casino fetching:", url);

            const response = await fetchHTML(url);

            if (response.status >= 300) {
                return res.status(502).send(
                    "Casino upstream unavailable"
                );
            }

            let html = response.data;

            html = html.replaceAll(
                "wss://ws-casino-stream.uhdmovies.online",
                `wss://${PUBLIC_DOMAIN}`
            );

            html = html.replaceAll(
                "https://ws-casino-stream.uhdmovies.online",
                `https://${PUBLIC_DOMAIN}`
            );

            html = html.replaceAll(
                "/newplayer.min.js",
                "/proxy/newplayer.js"
            );

            return res
                .status(response.status)
                .type("html")
                .send(html);

        } catch (error) {
            console.error(
                "Casino fetch error:",
                error.message
            );

            return res.status(502).send(
                "Unable to fetch stream HTML"
            );
        }
    }
);

// =============================================
// P2 API
// =============================================

app.get("/p2.php", async (req, res) => {
    try {
        const { url: streamUrl, id } = req.query;

        if (
            typeof streamUrl !== "string" ||
            !streamUrl ||
            typeof id !== "string" ||
            !id
        ) {
            return res.status(400).json({
                error: "Missing url or id query parameter"
            });
        }

        const url =
            `https://testing-stream.uhdmovies.online/p2.php?url=${encodeURIComponent(streamUrl)}&id=${encodeURIComponent(id)}`;

        const response = await fetch(url, {
            headers: {
                Accept: "application/json",
                ...HEADERS
            },
            redirect: "error"
        });

        const body = await response.text();

        const updatedBody = body.replaceAll(
            "wss://ws-casino-stream.uhdmovies.online",
            `wss://${PUBLIC_DOMAIN}/casino-ws`
        );

        return res
            .status(response.status)
            .type("application/json")
            .send(updatedBody);

    } catch (error) {
        console.error(
            "P2 API error:",
            error.message
        );

        return res.status(502).json({
            error: "Unable to fetch stream data"
        });
    }
});

// =============================================
// HTTP + WEBSOCKET SERVER
// =============================================

const server = http.createServer(app);

const wss = new WebSocket.Server({
    noServer: true,
    perMessageDeflate: false
});

// =============================================
// DYNAMIC WEBSOCKET UPGRADE
// =============================================

server.on("upgrade", (request, socket, head) => {
    try {
        const incoming = new URL(
            request.url,
            `https://${PUBLIC_DOMAIN}`
        );

        const isCasino =
            incoming.pathname.startsWith("/casino-ws/");

        const upstreamPath = isCasino
            ? incoming.pathname.slice("/casino-ws".length)
            : incoming.pathname;

        const upstreamBase = isCasino
            ? CASINO_WS_UPSTREAM
            : WS_UPSTREAM;

        const upstreamUrl = new URL(upstreamBase);

        upstreamUrl.pathname =
            "/" + upstreamPath.replace(/^\/+/, "");

        upstreamUrl.search = incoming.search;

        wss.handleUpgrade(
            request,
            socket,
            head,
            client => {

                console.log(
                    "Client connected:",
                    incoming.pathname
                );

                const upstream = new WebSocket(
                    upstreamUrl.href,
                    {
                        agent: proxyAgent,
                        perMessageDeflate: false,
                        headers: HEADERS,
                        handshakeTimeout: 15000
                    }
                );

                const pendingMessages = [];

                let pendingBytes = 0;

                // =====================================
                // UPSTREAM CONNECTED
                // =====================================

                upstream.on("open", () => {
                    console.log(
                        "Upstream connected:",
                        upstreamUrl.pathname
                    );

                    for (const message of pendingMessages) {

                        if (
                            upstream.readyState !==
                            WebSocket.OPEN
                        ) {
                            break;
                        }

                        upstream.send(message.data, {
                            binary: message.isBinary
                        });
                    }

                    pendingMessages.length = 0;
                    pendingBytes = 0;
                });

                // =====================================
                // UPSTREAM TO CLIENT
                // =====================================

                upstream.on("message", (data, isBinary) => {
                    if (
                        client.readyState === WebSocket.OPEN
                    ) {
                        client.send(data, {
                            binary: isBinary
                        });
                    }
                });

                // =====================================
                // CLIENT TO UPSTREAM
                // =====================================

                client.on("message", (data, isBinary) => {

                    if (
                        upstream.readyState === WebSocket.OPEN
                    ) {
                        upstream.send(data, {
                            binary: isBinary
                        });

                    } else if (
                        upstream.readyState ===
                        WebSocket.CONNECTING
                    ) {

                        pendingBytes += data.length;

                        if (pendingBytes > 1024 * 1024) {
                            client.close(1009, "Queue limit");
                            upstream.terminate();
                            return;
                        }

                        pendingMessages.push({
                            data,
                            isBinary
                        });
                    }
                });

                // =====================================
                // UPSTREAM UPGRADE
                // =====================================

                upstream.on("upgrade", response => {
                    console.log(
                        "Upstream upgraded:",
                        response.statusCode
                    );
                });

                // =====================================
                // UPSTREAM HTTP ERROR
                // =====================================

                upstream.on(
                    "unexpected-response",
                    (req, response) => {

                        console.error(
                            "WS upstream rejected:",
                            response.statusCode,
                            response.statusMessage
                        );

                        response.resume();

                        if (
                            client.readyState ===
                            WebSocket.OPEN
                        ) {
                            client.close(
                                1011,
                                "Upstream HTTP error"
                            );
                        }

                        upstream.terminate();
                    }
                );

                // =====================================
                // UPSTREAM ERROR
                // =====================================

                upstream.on("error", error => {

                    console.error(
                        "Upstream WS error:",
                        error.message
                    );

                    if (
                        client.readyState === WebSocket.OPEN
                    ) {
                        client.close(
                            1011,
                            "Upstream connection failed"
                        );
                    }
                });

                // =====================================
                // CLIENT ERROR
                // =====================================

                client.on("error", error => {

                    console.error(
                        "Client WS error:",
                        error.message
                    );

                    upstream.terminate();
                });

                // =====================================
                // UPSTREAM CLOSE
                // =====================================

                upstream.on("close", (code, reason) => {

                    console.log(
                        "Upstream closed:",
                        code,
                        reason.toString()
                    );

                    pendingMessages.length = 0;
                    pendingBytes = 0;

                    if (
                        client.readyState === WebSocket.OPEN
                    ) {
                        client.close();
                    }
                });

                // =====================================
                // CLIENT CLOSE
                // =====================================

                client.on("close", () => {

                    pendingMessages.length = 0;
                    pendingBytes = 0;

                    if (
                        upstream.readyState ===
                        WebSocket.CONNECTING
                    ) {
                        upstream.terminate();

                    } else if (
                        upstream.readyState ===
                        WebSocket.OPEN
                    ) {
                        upstream.close();
                    }
                });
            }
        );

    } catch (error) {
        console.error(
            "WebSocket upgrade error:",
            error.message
        );

        socket.destroy();
    }
});

// =============================================
// START SERVER
// =============================================

server.listen(PORT, () => {

    console.log(
        `HTTP + WebSocket server running on port ${PORT}`
    );

    console.log(
        "Sports whitelist:",
        SPORTS_WHITELIST
    );

    console.log(
        "Casino whitelist:",
        CASINO_WHITELIST
    );

    console.log(
        "Approved SOCKS proxy:",
        proxyAgent ? "Enabled" : "Disabled"
    );
});