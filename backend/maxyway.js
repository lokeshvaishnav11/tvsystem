
// const express = require("express");

// const path = require("path");
// const { Readable } = require("node:stream");
// const { pipeline } = require("node:stream/promises");


// const app = express();

// const PORT = 5000;

// app.use(
//     "/m3u8player",
//     express.static(
//         path.join(__dirname, "public", "m3u8player")
//     )
// );

// app.use(
//     "/player",
//     express.static(
//         path.join(__dirname, "public", "player")
//     )
// );

// const UPSTREAM =
//     "https://stream-s-43.uhdmovies.online";

// app.get("/sport/:id", async (req, res) => {
//     try {
//         const id = encodeURIComponent(req.params.id);

//         const url =
//             `${UPSTREAM}/sports-stream?id=${id}`;

//         console.log("Fetching:", url);

//         const response = await fetch(url, {
//             method: "GET",
//            headers: {
//     Accept: "text/html",
//     Origin: "https://allpanelex.site",
//     Referer: "https://allpanelex.site/"
// },
            
//         });

//         // console.log(response)
//         var html = await response.text();


// html = html.replace(
//     /httpBaseURL\s*:\s*["'][^"']+["']/,
//     'httpBaseURL: "https://jokerzet.com/cdn-live/cdn-2-m3u8.uhdmovies.online/live"'
// );

// // console.log("Updated HTML:", html);

// return res
//     .status(response.status)
//     .type("html")
//     .send(html);

//         res.status(response.status);
//         res.setHeader(
//             "Content-Type",
//             "text/html; charset=utf-8"
//         );

//         return res.send(html);

//     } catch (error) {
//         console.error("Fetch error:", error.message);

//         return res.status(502).send(
//             "Unable to fetch stream HTML"
//         );
//     }
// });


// app.get("/cdn-live/cdn-2-m3u8.uhdmovies.online/live/streams/:filename", async (req, res) => {
//     try {
//         const { filename } = req.params;

//         if (!/^[\w-]+\.m3u8$/.test(filename)) {
//             return res.status(400).send("Invalid filename");
//         }

//         const url = `https://cdn-2-m3u8.uhdmovies.online/live/streams/${filename}`;
        

//         const response = await fetch(url,{
//             headers: {
//                 Accept: "application/vnd.apple.mpegurl",
//                 Origin: "https://allpanelex.site",
//                 Referer: "https://allpanelex.site/"
//             }
//         });
//        res.status(response.status);

// // res.setHeader(
// //     "Content-Type",
// //     response.headers.get("content-type") ||
// //         "application/octet-stream"
// // );

// // const cacheControl = response.headers.get("cache-control");

// // if (cacheControl) {
// //     res.setHeader("Cache-Control", cacheControl);
// // }

// // if (!response.body) {
// //     return res.end();
// // }

// // await pipeline(
// //     Readable.fromWeb(response.body),
// //     res
// // );

// let body = await response.text();

// body = body
//   .split("\n")
//   .map((line) => {
//     const path = line.trim();

//     if (path.startsWith("/") && !path.startsWith("//")) {
//       return `/lok-stream-1234${path}`;
//     }

//     return line;
//   })
//   .join("\n");

// res.status(response.status);
// res.setHeader(
//   "Content-Type",
//   response.headers.get("content-type") || "application/vnd.apple.mpegurl"
// );

// return res.send(body);
//     } catch (error) {
//         console.error(error.message);
//         return res.status(502).send("Upstream error");
//     }
// });


// // app.get("/cdn-live/cdn-2-m3u8.uhdmovies.online/live/:p/:q/:r/:s", async (req, res) => {
// //     try {
// //         const { filename } = req.params;

// //         if (!/^[\w-]+\.m3u8$/.test(filename)) {
// //             return res.status(400).send("Invalid filename");
// //         }

// //         const url = `https://cdn-2-m3u8.uhdmovies.online/live/streams/${filename}`;

// //         const response = await fetch(url,{
// //             headers: {
// //                 Accept: "application/vnd.apple.mpegurl",
// //                 Origin: "https://allpanelex.site",
// //                 Referer: "https://allpanelex.site/"
// //             }
// //         });
// //         const body = await response.text();

// //         res.status(response.status);
// //         res.setHeader(
// //             "Content-Type",
// //             response.headers.get("content-type") ||
// //                 "application/vnd.apple.mpegurl"
// //         );

// //         return res.send(body);
// //     } catch (error) {
// //         console.error(error.message);
// //         return res.status(502).send("Upstream error");
// //     }
// // });

// app.get(
//   "/lok-stream-1234/*path",
//   async (req, res) => {
//     const path = req.params.path.join("/");
//     console.log("Requested path:", path);
//  const url = `https://cdn-2-m3u8.uhdmovies.online/${path}`;
//     const response = await fetch(url,{
//             headers: {
//                 Accept: "application/vnd.apple.mpegurl",
//                 Origin: "https://allpanelex.site",
//                 Referer: "https://allpanelex.site/"
//             }
//         });
//        const buffer = Buffer.from(await response.arrayBuffer());

// res.status(response.status);

// res.setHeader(
//     "Content-Type",
//     response.headers.get("content-type") || "video/mp2t"
// );

// return res.end(buffer);
//     // Yahan apne authorized stream origin ki request handle karo.
//     return res.status(501).send("Stream handler not configured");
//   }
// );

// // casino tv logic is here hahahahahaha jai shree shayam 


// const CASINO_UPSTREAM =
//     "https://stream-s-43.uhdmovies.online";
// app.get("/casino/:id", async (req, res) => {
//     try {
//         const id = encodeURIComponent(req.params.id);

//         const url = `${CASINO_UPSTREAM}/casino-stream?id=${id}`;

//         console.log("Fetching:", url);

//         const response = await fetch(url, {
//             method: "GET",
//             headers: {
//                 Accept: "text/html",
//                 Origin: "https://allpanelex.site",
//                 Referer: "https://allpanelex.site/"
//             }
//         });

//         let html = await response.text();

//         // 1. WebSocket URL replace
//         html = html.replaceAll(
//             "wss://ws-casino-stream.uhdmovies.online",
//             "ws://jokerzet.com"
//         );

//         // 2. HTTPS URL replace
//         html = html.replaceAll(
//             "https://ws-casino-stream.uhdmovies.online",
//             "https://jokerzet.com"
//         );

//         return res
//             .status(response.status)
//             .type("html")
//             .send(html);

//     } catch (error) {
//         console.error("Fetch error:", error.message);

//         return res.status(502).send(
//             "Unable to fetch stream HTML"
//         );
//     }
// });







// app.listen(PORT, () => {
//     console.log(
//         `Server running: http://localhost:${PORT}`
//     );
// });







const express = require("express");
const path = require("path");
const http = require("node:http");
const { Readable } = require("node:stream");
const { pipeline } = require("node:stream/promises");
const WebSocket = require("ws");
const axios = require("axios");
const { SocksProxyAgent } = require("socks-proxy-agent");
const net = require("net");

const app = express();

const PORT = 5000;

const UPSTREAM = "https://stream-s-43.uhdmovies.online";

const CASINO_UPSTREAM = "https://stream-s-43.uhdmovies.online";

const HLS_UPSTREAM = "https://cdn-2-m3u8.uhdmovies.online";

// Configure an upstream you are authorized to relay.
const WS_UPSTREAM = "wss://ws-casino-stream.uhdmovies.online";

// const HEADERS = {
//     Origin: "https://allpanelex.site",
//     Referer: "https://allpanelex.site/"
// };


const SPORTS_WHITELIST = [
    "admin.betx99.co",
    "admin.star-99.com",
    "nataraj9.com",
    "allpanel6.app",
    // "dhamaka365.com",
    "tula777.com",
    "betx99.co",
    "star-99.com",
    // "titans.guru",
    // "tigerexc99.com",
    "stake369.com",
    //  "bsix11.com",
    "lime999.xyz",
    // "xingbobet.online",
    "khelmantra007.com",
    "vegasbook.ca", // 23 dec 2026 done
    "allpanelexch1.xyz",
    "s3ven777.live",
    "queenexch9.com",
    "allbook9.site",
   "moruxbet.com",
   // "Apigame.online",
    "exchall99.com",
    // "baalpha.xyz",
    // "diamondexch9.org",
    "sportcorebet.com",
    // "dev.codequore.in",
    "gateway.skyamiri.com",
    "sikka777.live",
    "tarzanplay.space",
    "jackpotwinzo.com",
    "worldplay777.com",
    "BigPlay.win", // start 15 days date 23 dec 2026 pending 
];

// =============================================
// CASINO DOMAIN WHITELIST
// =============================================

const CASINO_WHITELIST = [
     "admin.betx99.co",
    "admin.star-99.com",
    // "nataraj9.com",
    "allpanel6.app",
    "tula777.com",
    "betx99.co",
    "star-99.com",
    // "titans.guru",
    // "tigerexc99.com",
    "stake369.com",
    // "bsix11.com",
    "lime999.xyz",
    // "xingbobet.online",
    "khelmantra007.com",
    "vegasbook.ca",
    "allpanelexch1.xyz",
    "s3ven777.live",
    "queenexch9.com",
    "allbook9.site", // natraj exchange 
   "moruxbet.com",
   // "Apigame.online",
    "exchall99.com" ,// lime 
    // "baalpha.xyz",
    // "diamondexch9.org",
    "sportcorebet.com",
    // "dev.codequore.in",
    "gateway.skyamiri.com",
    // "sikka777.live",
    // "tarzanplay.space",
    // "jackpotwinzo.com",
];



const PROXY_URL = "socks5h://tUzdMI6Ma7GOksG0:S8rvJ4L9Jv581j4I@geo.iproyal.com:12321";

const proxyAgent = PROXY_URL
    ? new SocksProxyAgent(PROXY_URL, {
        // keepAlive: true,
        // maxSockets: 50
    })
    : undefined;
const HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    Origin: "https://allpanelex.site",
    Referer: "https://allpanelex.site/"
};

// =============================================
// DOMAIN RESTRICTION + NESTED IFRAME
// =============================================

// function checkDomain(whitelist) {
//     return (req, res, next) => {

//         res.setHeader("Cache-Control", "private, no-store");

//       res.setHeader(
//     "Content-Security-Policy",
//     `frame-ancestors https://${hostname}`
//      );

//         try {
//             const source =
//                 req.headers.referer ||
//                 req.headers.origin;

//             if (!source) {
//                 return res.status(403).send(
//                     "Domain not whitelisted"
//                 );
//             }

//             const hostname = new URL(source)
//                 .hostname.toLowerCase();

//             const allowed = whitelist.some(
//                 domain => domain.toLowerCase() === hostname
//             );

//             if (!allowed) {
//                 console.log("Blocked domain:", hostname);

//                 return res.status(403).send(
//                     "Domain not whitelisted"
//                 );
//             }

//             console.log("Allowed domain:", hostname);

//             return next();

//         } catch (error) {
//             return res.status(403).send(
//                 "Domain not whitelisted"
//             );
//         }
//     };
// }


function checkDomain(whitelist) {
    return (req, res, next) => {

        res.setHeader("Cache-Control", "private, no-store");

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

            // Nested iframe protection
            // Only current whitelisted domain

            res.setHeader(
                "Content-Security-Policy",
                `frame-ancestors https://${hostname}`
            );

            console.log("Allowed domain:", hostname);

            return next();

        } catch (error) {

            console.error("Domain check error:", error.message);

            return res.status(403).send(
                "Domain not whitelisted"
            );
        }
    };
}

// async function fetchHTML(url) {
//     return axios.get(url, {
//         httpAgent: proxyAgent,
//         httpsAgent: proxyAgent,
//         proxy: false,

//         headers: {
//             Accept: "text/html",
//             ...HEADERS
//         },

//         timeout: 20000,
//         maxRedirects: 0,
//         responseType: "text",
//         validateStatus: () => true
//     });
// }
// ---------------------------------------------
// STATIC FILES
// ---------------------------------------------

// new configuration for static files

const TOR_SOCKS_URL = process.env.TOR_PROXY || "socks5h://127.0.0.1:9050";
const TOR_CTRL_HOST = process.env.TOR_CTRL_HOST || "127.0.0.1";
const TOR_CTRL_PORT = Number(process.env.TOR_CTRL_PORT || 9051);
const TOR_CTRL_PASS = process.env.TOR_CTRL_PASS || ""; // agar hashed password set hai to yahan do

const MAX_403_ATTEMPTS = 12;

function rotateTorIp() {
    return new Promise((resolve) => {
        const socket = net.createConnection(TOR_CTRL_PORT, TOR_CTRL_HOST);
        socket.setTimeout(3000);

        let done = false;
        const finish = (ok) => {
            if (!done) {
                done = true;
                socket.destroy();
                resolve(ok);
            }
        };

        socket.on("connect", () => {
            const auth = TOR_CTRL_PASS ? `"${TOR_CTRL_PASS}"` : "";
            socket.write(`AUTHENTICATE ${auth}\r\nSIGNAL NEWNYM\r\nQUIT\r\n`);
        });

        socket.on("data", (buf) => {
            const msg = buf.toString();
            if (msg.includes("250 OK") && msg.includes("NEWNYM")) {
                finish(true);
            }
        });

        socket.on("close", () => finish(true));
        socket.on("error", (err) => {
            console.warn("Tor NEWNYM error:", err.message);
            finish(false);
        });
        socket.on("timeout", () => finish(false));
    });
}

function isBlockedResponse(status, html = "") {
    return (
        status === 403 ||
        html.includes("403 - ACCESS DENIED") ||
        html.includes("Domain Not Whitelisted")
    );
}

async function fetchHTML(url, freshAgent = null) {
    const agent = proxyAgent;

    return axios.get(url, {
        httpAgent: agent,
        httpsAgent: agent,
        proxy: false,
        headers: {
            Accept: "text/html",
            Referer: "https://cricx999.com/",
            Origin: "https://cricx999.com/",
            ...HEADERS
        },
        timeout: 20000,
        maxRedirects: 0,
        responseType: "text",
        validateStatus: () => true
    });
}

async function fetchHTMLWithAutoRotate(url, maxAttempts = MAX_403_ATTEMPTS) {
    let lastResponse = null;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        // Har retry pe naya agent taaki purana keep-alive socket reuse na ho
        const agent =
            typeof SocksProxyAgent === "function"
                ? new SocksProxyAgent(TOR_SOCKS_URL, { keepAlive: false })
                : proxyAgent;

        const response = await fetchHTML(url, agent);
        lastResponse = response;

        const html = typeof response.data === "string" ? response.data : "";

        if (response.status === 200 && !isBlockedResponse(response.status, html)) {
            return response;
        }

        console.warn(
            `[casino] attempt ${attempt}/${maxAttempts} got ${response.status} -> rotating IP...`
        );

        if (attempt < maxAttempts) {
            await rotateTorIp();
            await new Promise((r) => setTimeout(r, 1500));
        }
    }

    return lastResponse;
}



app.use(express.static(path.join(__dirname, "public")));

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
    "/play",
    express.static(
        path.join(__dirname, "public", "play")
    )
);

app.use(
    "/truebet",
    express.static(
        path.join(__dirname, "public", "truebet")
    )
);
app.use(

    "/minlodar",

    express.static(

        path.join(__dirname, "public", "minlodar")

    )

);
// ---------------------------------------------
// SPORTS HTML
// ---------------------------------------------

// app.get("/sport/:id", async (req, res) => {
//     try {
//         const id = encodeURIComponent(req.params.id);

//         const url = `${UPSTREAM}/sports-stream?id=${id}`;

//         console.log("Fetching:", url);

//         const response = await fetch(url, {
//             method: "GET",
//             headers: {
//                 Accept: "text/html",
//                 ...HEADERS
//             }
//         });

//         let html = await response.text();

//         html = html.replace(
//             /httpBaseURL\s*:\s*["'][^"']+["']/,
//             'httpBaseURL: "https://jokerzet.com/cdn-live/cdn-2-m3u8.uhdmovies.online/live"'
//         );

//         return res
//             .status(response.status)
//             .type("html")
//             .send(html);

//     } catch (error) {
//         console.error("Sports fetch error:", error.message);

//         return res.status(502).send(
//             "Unable to fetch stream HTML"
//         );
//     }
// });

// working 
// app.get("/sport/:id", checkDomain(SPORTS_WHITELIST), async (req, res) => {
//     try {
//         const id = encodeURIComponent(req.params.id);

//         const url = `${UPSTREAM}/sports-stream?id=${id}`;

//         console.log("Fetching:", url);

//         // const response = await fetch(url, {
//         //     method: "GET",
//         //     headers: {
//         //         Accept: "text/html",
//         //         ...HEADERS
//         //     }
//         // });

//         const response = await fetchHTML(url);
//         console.log(response,"response")


//        let html = response.data;

//         // CONDITION 1: Existing HLS player
//         html = html.replace(
//             /httpBaseURL\s*:\s*["'][^"']+["']/,
//             'httpBaseURL: "https://jokerzet.com/cdn-live/cdn-2-m3u8.uhdmovies.online/live"'
//         );

//         // CONDITION 2: ARTC / AliPlayer HTML
//         // Only replace the hostname in artc:// URLs.
//         html = html.replace(
//             /artc:\/\/stream-cdnx\.uhdmovies\.online(?=\/)/g,
//             "artc://jokerzet.com/artc-stream"
//         );

//         return res
//             .status(response.status)
//             .type("html")
//             .send(html);

//     } catch (error) {
//         console.error("Sports fetch error:", error.message);

//         return res.status(502).send(
//             "Unable to fetch stream HTML"
//         );
//     }
// });


const CACHE_TTL_MS = 600;
const htmlCache = new Map(); // id -> { expiresAt, status, html }
const inflightRequests = new Map(); // id -> Promise<{ status, html }>

function getCachedEntry(id) {
    const entry = htmlCache.get(id);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
        htmlCache.delete(id);
        return null;
    }
    return entry;
}

// function transformStreamHtml(rawHtml) {
//     let html = typeof rawHtml === "string" ? rawHtml : String(rawHtml || "");

//     // CONDITION 1: Existing HLS player
//     html = html.replace(
//         /httpBaseURL\s*:\s*["'][^"']+["']/,
//         'httpBaseURL: "https://jokerzet.com/cdn-live/cdn-2-m3u8.uhdmovies.online/live"'
//     );

//     // CONDITION 2: ARTC / AliPlayer HTML
//     html = html.replace(
//           /artc:\/\/ws-stream\.uhdmovies\.online\/artc/g,
//         "artc://jokerzet.com/artc-stream"
//     );

//     return html;
// }

// async function fetchAndTransform(id) {
//     const url = `${UPSTREAM}/sports-stream?id=${encodeURIComponent(id)}`;
//     console.log("Fetching upstream:", url);

//     const response = await fetchHTML(url);
//     const html = transformStreamHtml(response.data);

//     // Sirf 200 status ko cache karo; 429/403/5xx ko cache mat karo
//     if (response.status === 200) {
//         htmlCache.set(id, {
//             expiresAt: Date.now() + CACHE_TTL_MS,
//             status: response.status,
//             html
//         });
//     }

//     return {
//         status: response.status,
//         html
//     };
// }

// // checkDomain(SPORTS_WHITELIST)
// app.get("/sport/:id", async (req, res) => {
//     try {
//         const id = String(req.params.id);

//         // 1. Cache hit check
//         const cached = getCachedEntry(id);
//         if (cached) {
//             return res.status(cached.status).type("html").send(cached.html);
//         }

//         // 2. Agar same id ke liye request abhi in-flight hai toh usi ka wait karo
//         let promise = inflightRequests.get(id);
//         if (!promise) {
//             promise = fetchAndTransform(id).finally(() => {
//                 inflightRequests.delete(id);
//             });
//             inflightRequests.set(id, promise);
//         }

//         const result = await promise;
//         return res.status(result.status).type("html").send(result.html);
//     } catch (error) {
//         console.error("Sports fetch error:", error.message);
//         return res.status(502).send("Unable to fetch stream HTML");
//     }
// });



// const CACHE_TTL_MS = 600;
// const MAX_SPORTS_403_ATTEMPTS = 12;
// const SPORTS_SOCKS_URL = process.env.TOR_PROXY || "socks5h://127.0.0.1:9050";

// const htmlCache = new Map(); // id -> { expiresAt, status, html }
// const inflightRequests = new Map(); // id -> Promise<{ status, html }>

// function getCachedEntry(id) {
//     const entry = htmlCache.get(id);
//     if (!entry) return null;
//     if (Date.now() > entry.expiresAt) {
//         htmlCache.delete(id);
//         return null;
//     }
//     return entry;
// }

// function isBlockedSportsResponse(status, html = "") {
//     return (
//         status === 403 ||
//         html.includes("403 - ACCESS DENIED") ||
//         html.includes("Domain Not Whitelisted")
//     );
// }

// function transformStreamHtml(rawHtml) {
//     let html = typeof rawHtml === "string" ? rawHtml : String(rawHtml || "");

//     // CONDITION 1: Existing HLS player
//     html = html.replace(
//         /httpBaseURL\s*:\s*["'][^"']+["']/,
//         'httpBaseURL: "https://jokerzet.com/cdn-live/cdn-2-m3u8.uhdmovies.online/live"'
//     );

//     // CONDITION 2: ARTC / AliPlayer HTML
//     html = html.replace(
//         /artc:\/\/stream-cdnx\.uhdmovies\.online(?=\/)/g,
//         "artc://jokerzet.com/artc-stream"
//     );

//     return html;
// }

// async function fetchSportsWithAutoRotate(url, maxAttempts = MAX_SPORTS_403_ATTEMPTS) {
//     let lastResponse = null;

//     for (let attempt = 1; attempt <= maxAttempts; attempt++) {
//         // Har retry pe fresh agent taaki stale keep-alive socket reuse na ho
//         const agent =
//             typeof SocksProxyAgent === "function"
//                 ? new SocksProxyAgent(SPORTS_SOCKS_URL, { keepAlive: false })
//                 : proxyAgent;

//         const response = await fetchHTML(url, agent);
//         lastResponse = response;

//         const rawHtml = typeof response.data === "string" ? response.data : String(response.data || "");

//         if (response.status === 200 && !isBlockedSportsResponse(response.status, rawHtml)) {
//             return response;
//         }

//         console.warn(
//             `[sport] attempt ${attempt}/${maxAttempts} got ${response.status} -> rotating IP...`
//         );

//         if (attempt < maxAttempts) {
//             if (typeof rotateTorIp === "function") {
//                 await rotateTorIp();
//             }
//             await new Promise((r) => setTimeout(r, 1500));
//         }
//     }

//     return lastResponse;
// }

// async function fetchAndTransform(id) {
//     const url = `${UPSTREAM}/sports-stream?id=${encodeURIComponent(id)}`;
//     console.log("Fetching upstream:", url);

//     const response = await fetchSportsWithAutoRotate(url, MAX_SPORTS_403_ATTEMPTS);
//     const rawHtml = typeof response.data === "string" ? response.data : String(response.data || "");
//     const html = transformStreamHtml(rawHtml);

//     // Sirf clean 200 status ko cache karo; 429/403/blocked/5xx ko cache mat karo
//     if (response.status === 200 && !isBlockedSportsResponse(response.status, rawHtml)) {
//         htmlCache.set(id, {
//             expiresAt: Date.now() + CACHE_TTL_MS,
//             status: response.status,
//             html
//         });
//     }

//     return {
//         status: response.status,
//         html
//     };
// }

// app.get("/sport/:id", checkDomain(SPORTS_WHITELIST), async (req, res) => {
//     try {
//         const id = String(req.params.id);

//         // 1. Cache hit check
//         const cached = getCachedEntry(id);
//         if (cached) {
//             res.set("Cache-Control", "no-store");
//             return res.status(cached.status).type("html").send(cached.html);
//         }

//         // 2. Same id ki in-flight request share karo (duplicate NEWNYM storm se bachne ke liye)
//         let promise = inflightRequests.get(id);
//         if (!promise) {
//             promise = fetchAndTransform(id).finally(() => {
//                 inflightRequests.delete(id);
//             });
//             inflightRequests.set(id, promise);
//         }

//         const result = await promise;
//         res.set("Cache-Control", "no-store");
//         return res.status(result.status).type("html").send(result.html);
//     } catch (error) {
//         console.error("Sports fetch error:", error.message);
//         return res.status(502).send("Unable to fetch stream HTML");
//     }
// });



const AUTO_PLAY_SCRIPT = `
<script>
(function autoStartPlayer() {
    var attempts = 0;
    var timer = setInterval(function () {
        attempts++;

        var video = document.querySelector('#J_prismPlayer video');
        if (video) {
            video.muted = true;
        }

        var playBtn = document.querySelector('.prism-big-play-btn');
        if (playBtn) {
            playBtn.click();
            if (video && !video.paused) {
                clearInterval(timer);
            }
        }

        if (attempts > 30) {
            clearInterval(timer);
        }
    }, 500);
})();
</script>
`;

const NOT_IN_PLAY_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Match Status</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body {
      width: 100%; height: 100%;
      background: #000; color: #fff;
      display: flex; align-items: center; justify-content: center;
      font-family: Arial, sans-serif; text-align: center; padding: 20px;
    }
    .msg { font-size: 18px; letter-spacing: 0.3px; }
  </style>
</head>
<body>
  <div class="msg">match is not in inplay wait for some time</div>
</body>
</html>`;

function isCountdownEventHtml(html) {
    return (
        /Event STARTING Soon/i.test(html) ||
        (/remainingSeconds/i.test(html) && /timer-box/i.test(html))
    );
}

function transformStreamHtml(rawHtml) {
    let html = typeof rawHtml === "string" ? rawHtml : String(rawHtml || "");

    // CONDITION 0: Countdown / pre-match page -> NOT_IN_PLAY_HTML
    if (isCountdownEventHtml(html)) {
        return NOT_IN_PLAY_HTML;
    }

    // CONDITION 1: Existing HLS player
    html = html.replace(
        /httpBaseURL\s*:\s*["'][^"']+["']/,
        'httpBaseURL: "https://jokerzet.com/cdn-live/cdn-2-m3u8.uhdmovies.online/live"'
    );

    // CONDITION 2: ARTC / AliPlayer HTML
  html = html
    .replace(
        /artc:\/\/ws-stream\.uhdmovies\.online\/artc(?=\/|$|["'\s<>?])/g,
        "artc://jokerzet.com/artc-stream/old"
    )
    .replace(
        /artc:\/\/stream-cdnx\.uhdmovies\.online(?=\/|$|["'\s<>?])/g,
        "artc://jokerzet.com/artc-stream"
    );

    // CONDITION 3: Auto-play / auto-click Aliplayer button
    // if (!html.includes("autoStartPlayer()")) {
    //     if (/<\/body>/i.test(html)) {
    //         html = html.replace(/<\/body>/i, `${AUTO_PLAY_SCRIPT}\n</body>`);
    //     } else {
    //         html += `\n${AUTO_PLAY_SCRIPT}`;
    //     }
    // }

    return html;
}

async function fetchAndTransform(id) {
    const url = `${UPSTREAM}/sports-stream?id=${encodeURIComponent(id)}`;
    console.log("Fetching upstream:", url);

    const response = await fetchHTML(url);
    const raw = typeof response.data === "string" ? response.data : String(response.data || "");
    const notInPlay = isCountdownEventHtml(raw);
    const html = transformStreamHtml(raw);

    // Sirf 200 status ko cache karo; 429/403/5xx aur pre-match countdown ko cache mat karo
    if (response.status === 200 && !notInPlay) {
        htmlCache.set(id, {
            expiresAt: Date.now() + CACHE_TTL_MS,
            status: response.status,
            html
        });
    }

    return {
        status: response.status,
        html,
        noStore: notInPlay
    };
}

// checkDomain(SPORTS_WHITELIST)
app.get("/sport/:id", async (req, res) => {
    try {
        const id = String(req.params.id);

        // 1. Cache hit check
        const cached = getCachedEntry(id);
        if (cached) {
            return res.status(cached.status).type("html").send(cached.html);
        }

        // 2. Agar same id ke liye request abhi in-flight hai toh usi ka wait karo
        let promise = inflightRequests.get(id);
        if (!promise) {
            promise = fetchAndTransform(id).finally(() => {
                inflightRequests.delete(id);
            });
            inflightRequests.set(id, promise);
        }

        const result = await promise;
        if (result.noStore) {
            res.set("Cache-Control", "no-store");
        }
        return res.status(result.status).type("html").send(result.html);
    } catch (error) {
        console.error("Sports fetch error:", error.message);
        return res.status(502).send("Unable to fetch stream HTML");
    }
});




app.get("/e-sports/:id", async (req, res) => {
    try {
        const id = encodeURIComponent(req.params.id);

        const url = `https://stream-s-43.uhdmovies.online/e-event-tv?id=${id}`;

        console.log("Fetching:", url);

        const response = await fetch(url, {
            method: "GET",
            headers: {
                Accept: "text/html",
                ...HEADERS
            }
        });

        let html = await response.text();

        // Replace Rocket Loader URL
        html = html.replace(
            /\/cdn-cgi\/scripts\/[^/]+\/cloudflare-static\/rocket-loader\.min\.js/g,
            "/minlodar/rocket-loader.min.js"
        );

        return res
            .status(response.status)
            .type("html")
            .send(html);

    } catch (error) {
        console.error("Sports fetch error:", error.message);

        return res.status(502).send(
            "Unable to fetch stream HTML"
        );
    }
});


const ARTC_HTTP_UPSTREAM_2 = "https://ws-stream.uhdmovies.online/artc";

app.post("/artc-stream/old/*streamPath", async (req, res) => {
    try {
        const parts = req.params.streamPath;

        const streamPath = Array.isArray(parts)
            ? parts.join("/")
            : String(parts || "");

        const cleanPath = streamPath.replace(/^\/+/, "");
        if (
            !cleanPath ||
            cleanPath.split("/").some((part) => part === "." || part === "..")
        ) {
            return res.status(400).send("Invalid stream path");
        }

        // Agar upstream actually ws-stream.uhdmovies.online/artc hai:
        const base = ARTC_HTTP_UPSTREAM_2.replace(/\/+$/, "");
        const upstreamUrl = new URL(`${base}/${cleanPath}`);

        const incomingQuery = new URL(req.originalUrl, "http://localhost").searchParams;
        for (const [key, value] of incomingQuery.entries()) {
            upstreamUrl.searchParams.append(key, value);
        }

        console.log("ARTC_HTTP_UPSTREAM_2 =", ARTC_HTTP_UPSTREAM_2);
        console.log("upstreamUrl =", upstreamUrl.href);

        const headers = {
            "Content-Type": req.headers["content-type"] || "application/octet-stream",
            Accept: "application/octet-stream",
            Origin: "https://stream-s-43.uhdmovies.online",
            Referer: "https://stream-s-43.uhdmovies.online/"
        };

        const upstreamResponse = await fetch(upstreamUrl, {
            method: "POST",
            headers,
            body: req,
            duplex: "half"
        });

        res.status(upstreamResponse.status);
        res.setHeader(
            "Content-Type",
            upstreamResponse.headers.get("content-type") || "application/octet-stream"
        );

        if (!upstreamResponse.body) {
            return res.end();
        }

        await pipeline(Readable.fromWeb(upstreamResponse.body), res);
    } catch (error) {
        console.error("ARTC POST error:", error.message);

        if (!res.headersSent) {
            return res.status(502).send("Upstream error");
        }

        res.destroy(error);
    }
});

const ARTC_HTTP_UPSTREAM = "https://stream-cdnx.uhdmovies.online";

app.post("/artc-stream/*streamPath", async (req, res) => {
    try {
        const parts = req.params.streamPath;

        const streamPath = Array.isArray(parts)
            ? parts.join("/")
            : String(parts || "");

        if (
            !streamPath ||
            streamPath.split("/").some(
                (part) => part === "." || part === ".."
            )
        ) {
            return res.status(400).send("Invalid stream path");
        }

        // const upstreamUrl = new URL(
        //     `/${streamPath}`,
        //     ARTC_HTTP_UPSTREAM
        // );


       const upstreamUrl = new URL(
    `${streamPath}`,
    ARTC_HTTP_UPSTREAM + "/"
);

        const headers = {
            "Content-Type":
                req.headers["content-type"] ||
                "application/octet-stream",
               Accept: "application/octet-stream",
              Origin: "https://stream-s-43.uhdmovies.online",
             Referer: "https://stream-s-43.uhdmovies.online/"
        };

        console.log(upstreamUrl)

        const upstreamResponse = await fetch(upstreamUrl, {
            method: "POST",
            headers,
            body: req,
            duplex: "half"
        });

        res.status(upstreamResponse.status);

        res.setHeader(
            "Content-Type",
            upstreamResponse.headers.get("content-type") ||
                "application/octet-stream"
        );

        if (!upstreamResponse.body) {
            return res.end();
        }

        await pipeline(
            Readable.fromWeb(upstreamResponse.body),
            res
        );

    } catch (error) {
        console.error("ARTC POST error:", error.message);

        if (!res.headersSent) {
            return res.status(502).send("Upstream error");
        }

        res.destroy(error);
    }
});



// ---------------------------------------------
// HLS PLAYLIST
// ---------------------------------------------

app.get(
    "/cdn-live/cdn-2-m3u8.uhdmovies.online/live/streams/:filename",
    async (req, res) => {
        try {
            const { filename } = req.params;

            if (!/^[\w-]+\.m3u8$/.test(filename)) {
                return res.status(400).send("Invalid filename");
            }

            const url = `${HLS_UPSTREAM}/live/streams/${filename}`;

            const response = await fetch(url, {
                headers: {
                    Accept: "application/vnd.apple.mpegurl",
                    ...HEADERS
                }
            });

            if (!response.ok) {
                return res.status(response.status).send(
                    "Unable to fetch playlist"
                );
            }

            let body = await response.text();

            body = body
                .split("\n")
                .map((line) => {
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
            console.error("Playlist error:", error.message);

            return res.status(502).send("Upstream error");
        }
    }
);

// ---------------------------------------------
// HLS BINARY SEGMENTS
// ---------------------------------------------

app.get("/lok-stream-1234/*path", async (req, res) => {
    try {
        const segments = req.params.path;

        const segmentPath = Array.isArray(segments)
            ? segments.join("/")
            : String(segments || "");

        console.log("Requested path:", segmentPath);

        if (
            !segmentPath ||
            segmentPath.split("/").some(
                (part) => part === "." || part === ".."
            )
        ) {
            return res.status(400).send("Invalid segment path");
        }

        const url = `${HLS_UPSTREAM}/${segmentPath}`;

        const response = await fetch(url, {
            headers: {
                Accept: "application/octet-stream",
                ...HEADERS
            }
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
            return res.status(502).send("Upstream error");
        }

        res.destroy(error);
    }
});

// ---------------------------------------------
// CASINO HTML
// ---------------------------------------------

// app.get("/casino/:id",  async (req, res) => {
//     try {
//         const id = encodeURIComponent(req.params.id);

//         const url = `${CASINO_UPSTREAM}/casino-stream?id=${id}`;

//         console.log("Fetching:", url);

//         // const response = await fetch(url, {
//         //     method: "GET",
//         //     headers: {
//         //         Accept: "text/html",
//         //         ...HEADERS
//         //     }
//         // });

//         const response = await fetchHTML(url);

//         let html = response.data;

//         console.log("Original HTML:", html);

//         // Only these two casino URL replacements

//         html = html.replaceAll(
//             "wss://ws-casino-stream.uhdmovies.online",
//             "wss://jokerzet.com"
//         );

//         html = html.replaceAll(
//             "https://ws-casino-stream.uhdmovies.online",
//             "https://jokerzet.com"
//         );

//          html = html.replaceAll(
//             "/newplayer.min.js",
//             "/proxy/newplayer.js"
//         );

//         return res
//             .status(response.status)
//             .type("html")
//             .send(html);

//     } catch (error) {
//         console.error("Casino fetch error:", error.message);

//         return res.status(502).send(
//             "Unable to fetch stream HTML"
//         );
//     }
// });



// app.get("/casino/:id", async (req, res) => {
//     try {
//         const id = encodeURIComponent(req.params.id);
//         const url = `${CASINO_UPSTREAM}/casino-stream?id=${id}`;

//         console.log("Fetching:", url);

//         const response = await fetchHTMLWithAutoRotate(url, MAX_403_ATTEMPTS);
//         let html = typeof response.data === "string" ? response.data : "";

//         if (response.status !== 200 || isBlockedResponse(response.status, html)) {
//             res.set("Cache-Control", "no-store");
//             return res
//                 .status(response.status === 200 ? 403 : response.status)
//                 .type("html")
//                 .send(html);
//         }

//         html = html
//             .replaceAll(
//                 "wss://ws-casino-stream.uhdmovies.online",
//                 "wss://jokerzet.com"
//             )
//             .replaceAll(
//                 "https://ws-casino-stream.uhdmovies.online",
//                 "https://jokerzet.com"
//             )
//             .replaceAll(
//                 "/newplayer.min.js",
//                 "/proxy/newplayer.js"
//             );

//         res.set("Cache-Control", "no-store");
//         return res.status(response.status).type("html").send(html);
//     } catch (error) {
//         console.error("Casino fetch error:", error.message);
//         return res.status(502).send("Unable to fetch stream HTML");
//     }
// });


const CUSTOM_SPINNER_PATCH_SCRIPT = `
<script>
(function () {
  var overlayEl = null;

  function ensureOverlay() {
    if (overlayEl && document.body.contains(overlayEl)) return overlayEl;

    if (!document.getElementById("custom-nano-spinner-style")) {
      var style = document.createElement("style");
      style.id = "custom-nano-spinner-style";
      style.textContent =
        "#customNanoSpinnerOverlay{" +
        "position:fixed;inset:0;display:flex;align-items:center;justify-content:center;" +
        "background:rgba(8,12,20,0.72);backdrop-filter:blur(4px);z-index:9999;pointer-events:none;}" +
        "#customNanoSpinnerRing{" +
        "width:56px;height:56px;border-radius:50%;" +
        "border:3px solid rgba(255,255,255,0.14);border-top-color:#38bdf8;border-right-color:#a855f7;" +
        "box-shadow:0 0 24px rgba(56,189,248,0.35);animation:nanoSpin 0.8s linear infinite;}" +
        "#customNanoSpinnerLabel{" +
        "position:absolute;margin-top:96px;color:#e2e8f0;font:600 12px/1.2 system-ui,-apple-system,sans-serif;" +
        "letter-spacing:0.14em;text-transform:uppercase;}" +
        "@keyframes nanoSpin{to{transform:rotate(360deg);}}";
      (document.head || document.documentElement).appendChild(style);
    }

    overlayEl = document.createElement("div");
    overlayEl.id = "customNanoSpinnerOverlay";
    overlayEl.innerHTML =
      '<div id="customNanoSpinnerRing"></div>' +
      '<div id="customNanoSpinnerLabel">Loading</div>';

    if (document.body) {
      document.body.appendChild(overlayEl);
    }
    return overlayEl;
  }

  function hideOverlay() {
    if (overlayEl && overlayEl.parentNode) {
      overlayEl.parentNode.removeChild(overlayEl);
    }
    overlayEl = null;
  }

  function isLegacySpinnerCanvas(node) {
    if (!node || node.tagName !== "CANVAS") return false;
    if (node.id === "customNanoSpinnerOverlay") return false;
    var pos = node.style && node.style.position;
    return pos === "absolute" && node.width >= 60 && node.height >= 60;
  }

  function watchBody() {
    if (!document.body || !window.MutationObserver) return;

    var obs = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        for (var j = 0; j < m.addedNodes.length; j++) {
          var added = m.addedNodes[j];
          if (isLegacySpinnerCanvas(added)) {
            added.style.setProperty("display", "none", "important");
            added.style.setProperty("opacity", "0", "important");
            ensureOverlay();
          }
        }
        for (var k = 0; k < m.removedNodes.length; k++) {
          var removed = m.removedNodes[k];
          if (isLegacySpinnerCanvas(removed)) {
            hideOverlay();
          }
        }
      }
    });

    obs.observe(document.body, { childList: true, subtree: false });
  }

  if (document.body) {
    watchBody();
  } else {
    document.addEventListener("DOMContentLoaded", watchBody, { once: true });
  }

  window.__customSpinnerApi = {
    create: function () {
      var self = {};
      var count = 0;
      self.canvas = ensureOverlay();
      self.init = function () {
        self.canvas = ensureOverlay();
        self.canvas.style.display = "none";
        return self;
      };
      self.showInc = function () {
        count++;
        ensureOverlay().style.display = "flex";
        return self;
      };
      self.hideInc = function () {
        count = Math.max(0, count - 1);
        if (count === 0 && overlayEl) overlayEl.style.display = "none";
        return self;
      };
      self.dispose = function () {
        count = 0;
        hideOverlay();
        return self;
      };
      self.updateText = function (t) {
        var el = ensureOverlay().querySelector("#customNanoSpinnerLabel");
        if (el) el.textContent = t || "";
        return self;
      };
      return self;
    }
  };
})();
</script>
`;

function replaceCanvasSpinnerBlock(html) {
    const marker = "function CanvasSpinner(";
    const startIdx = html.indexOf(marker);
    if (startIdx === -1) return html;

    const braceStart = html.indexOf("{", startIdx);
    if (braceStart === -1) return html;

    let depth = 0;
    let inString = null;
    let escaped = false;
    let endIdx = -1;

    for (let i = braceStart; i < html.length; i++) {
        const ch = html[i];
        if (escaped) {
            escaped = false;
            continue;
        }
        if (ch === "\\") {
            escaped = true;
            continue;
        }
        if (inString) {
            if (ch === inString) inString = null;
            continue;
        }
        if (ch === "'" || ch === '"' || ch === "`") {
            inString = ch;
            continue;
        }
        if (ch === "{") depth++;
        else if (ch === "}") {
            depth--;
            if (depth === 0) {
                endIdx = i;
                break;
            }
        }
    }

    if (endIdx === -1) return html;

    const replacement =
        "function CanvasSpinner(canvas, divider) { " +
        "return window.__customSpinnerApi ? window.__customSpinnerApi.create() : { init:function(){return this;}, showInc:function(){return this;}, hideInc:function(){return this;}, dispose:function(){return this;}, canvas:document.createElement('div') }; " +
        "}";

    return html.slice(0, startIdx) + replacement + html.slice(endIdx + 1);
}

function injectCasinoSpinnerUi(rawHtml) {
    let html = typeof rawHtml === "string" ? rawHtml : "";
    if (!html || html.includes("custom-nano-spinner-style")) return html;

    html = replaceCanvasSpinnerBlock(html);

    if (/<\/body>/i.test(html)) {
        return html.replace(/<\/body>/i, `${CUSTOM_SPINNER_PATCH_SCRIPT}\n</body>`);
    }
    if (/<\/html>/i.test(html)) {
        return html.replace(/<\/html>/i, `${CUSTOM_SPINNER_PATCH_SCRIPT}\n</html>`);
    }
    return `${html}\n${CUSTOM_SPINNER_PATCH_SCRIPT}`;
}

const PLAYER2_SCRIPT_TAG = `<script src="/play/player2.js" defer></script>`;

function injectCasinoGuard(html) {
    if (!html || html.includes("/play/player2.js")) return html;
    if (/<\/body>/i.test(html)) {
        return html.replace(/<\/body>/i, `${PLAYER2_SCRIPT_TAG}\n</body>`);
    }
    return `${html}\n${PLAYER2_SCRIPT_TAG}`;
}
app.get("/casino/:id", async (req, res) => {
    try {
        const id = encodeURIComponent(req.params.id);
        const url = `${CASINO_UPSTREAM}/casino-stream?id=${id}`;

        console.log("Fetching:", url);

        const response = await fetchHTML(url, MAX_403_ATTEMPTS);
        let html = typeof response.data === "string" ? response.data : "";

        if (response.status !== 200 || isBlockedResponse(response.status, html)) {
            res.set("Cache-Control", "no-store");
            return res
                .status(response.status === 200 ? 403 : response.status)
                .type("html")
                .send(html);
        }

        html = html
            .replaceAll(
                "wss://ws-casino-stream.uhdmovies.online",
                "wss://jokerzet.com"
            )
            .replaceAll(
                "https://ws-casino-stream.uhdmovies.online",
                "https://jokerzet.com"
            )
            .replaceAll(
                "/newplayer.min.js",
                "/play/newplayer.js"
            );
//             html = html.replace(
//   /visibilityInterval\s*=\s*setInterval\([^;]*\);?/g,
//   ""
// );

        // html = injectCasinoSpinnerUi(html);
        // html = injectCasinoGuard(html);

        res.set("Cache-Control", "no-store");
        return res.status(response.status).type("html").send(html);
    } catch (error) {
        console.error("Casino fetch error:", error.message);
        return res.status(502).send("Unable to fetch stream HTML");
    }
});



// ---------------------------------------------
// HTTP SERVER
// -----

// app.get("/p2.php", async (req, res) => {
//     try {
//         // const {url} = req.query;

//         // if (!url) {
//         //     return res.status(400).send("Missing 'url' query parameter");
//         // }
//         console.log(req.query.url)
//         const url = `https://testing-stream.uhdmovies.online/p2.php?url=${req.query.url}+&id=lucky7`;

//         console.log("Fetching:", url);

//         const response = await fetch(url, {
//             method: "GET",
//             headers: {
//                 Accept: "text/html",
//                 // ...HEADERS
//                 origin:"https://stream-s-43.uhdmovies.online",
//                 referer:"https://stream-s-43.uhdmovies.online/"
//             }
//         });

//         let html = await response.text();

//         return res
//             .status(response.status)
//             .type("html")
//             .send(html);

//     } catch (error) {
//         console.error("Casino fetch error:", error.message);

//         return res.status(502).send(
//             "Unable to fetch stream HTML"
//         );
//     }
// });

app.get("/p2.php", async (req, res) => {
    try {
        const { url: streamUrl ,id} = req.query;

        if (typeof streamUrl !== "string" || !streamUrl) {
            return res.status(400).json({
                error: "Missing url query parameter"
            });
        }

        const url =
            `https://testing-stream.uhdmovies.online/p2.php?url=${encodeURIComponent(streamUrl)}&id=${encodeURIComponent(id)}`;

        console.log("Fetching:", url);

        const response = await fetch(url, {
            method: "GET",
            headers: {
                Accept: "application/json",
                ...HEADERS
            }
        });

        const body = await response.text();

        // Sirf WebSocket aur WebTransport domain replace
        const updatedBody = body.replaceAll(
            // "wss://ws-casino-stream.uhdmovies.online",
            "wss://ws-stream-cd1.uhdmovies.online",
            "wss://jokerzet.com/casino-ws"
        );

        return res
            .status(response.status)
            .type("application/json")
            .send(updatedBody);

    } catch (error) {
        console.error("P2 API error:", error.message);

        return res.status(502).json({
            error: "Unable to fetch stream data"
        });
    }
});

// const server = http.createServer(app);

// // ---------------------------------------------
// // DYNAMIC WEBSOCKET RELAY
// // ---------------------------------------------

// const wss = new WebSocket.Server({
//     noServer: true,
//     perMessageDeflate: false
// });

// server.on("upgrade", (request, socket, head) => {
//     try {
//         const incoming = new URL(
//             request.url,
//             `https://jokerzet.com`
//         );

//         // Dynamic path and query parameters
//         const upstreamUrl = new URL(
//             incoming.pathname + incoming.search,
//             WS_UPSTREAM
//         );
 
//         console.log(upstreamUrl);

//         wss.handleUpgrade(request, socket, head, (client) => {
//             console.log(
//                 "WebSocket client connected:",
//                 incoming.pathname
//             );

//             const upstream = new WebSocket(upstreamUrl.href, {
//                 perMessageDeflate: false,
//                 origin: "https://stream-s-43.uhdmovies.online",
//             });
//             upstream.on("upgrade", (response) => {
//     console.log("WebSocket connected:", response.statusCode);
// });

// upstream.on("unexpected-response", (request, response) => {
//     console.log("Status:", response.statusCode);
//     console.log("Origin:", request.getHeader("origin"));

//     let body = "";

//     response.on("data", (chunk) => {
//         body += chunk.toString("utf8");
//     });

//     response.on("end", () => {
//         console.log("403 Response Body:", body);
//     });
// });
//             const pendingMessages = [];

//             upstream.on("open", () => {
//                 console.log("Upstream WebSocket connected");

//                 for (const message of pendingMessages) {
//                     if (upstream.readyState === WebSocket.OPEN) {
//                         upstream.send(message.data, {
//                             binary: message.isBinary
//                         });
//                     }
//                 }

//                 pendingMessages.length = 0;
//             });

//             // Upstream -> Browser
//             upstream.on("message", (data, isBinary) => {
//                 if (client.readyState === WebSocket.OPEN) {
//                     client.send(data, {
//                         binary: isBinary
//                     });
//                 }
//             });

//             // Browser -> Upstream
//             client.on("message", (data, isBinary) => {
//                 if (upstream.readyState === WebSocket.OPEN) {
//                     upstream.send(data, {
//                         binary: isBinary
//                     });
//                 } else if (
//                     upstream.readyState === WebSocket.CONNECTING
//                 ) {
//                     pendingMessages.push({
//                         data,
//                         isBinary
//                     });
//                 }
//             });

//             upstream.on("error", (error) => {
//                 console.error(
//                     "Upstream WebSocket error:",
//                     error.message
//                 );

//                 if (client.readyState === WebSocket.OPEN) {
//                     client.close(1011, "Upstream connection failed");
//                 }
//             });

//             client.on("error", (error) => {
//                 console.error(
//                     "Client WebSocket error:",
//                     error.message
//                 );
//             });

//             upstream.on("close", () => {
//                 if (client.readyState === WebSocket.OPEN) {
//                     client.close();
//                 }
//             });

//             client.on("close", () => {
//                 pendingMessages.length = 0;

//                 if (upstream.readyState !== WebSocket.CLOSED) {
//                     upstream.terminate();
//                 }
//             });
//         });

//     } catch (error) {
//         console.error(
//             "WebSocket upgrade error:",
//             error
//         );

//         socket.destroy();
//     }
// });


app.get("/casino-temp/:id", async (req, res) => {
    try {
        const id = encodeURIComponent(req.params.id);
        const url = `https://stream.trubets365.com?id=${id}`;

        console.log("Fetching:", url);

        const response = await fetchHTML(url, MAX_403_ATTEMPTS);
        let html = typeof response.data === "string" ? response.data : "";

        if (response.status !== 200 || isBlockedResponse(response.status, html)) {
            res.set("Cache-Control", "no-store");
            return res
                .status(response.status === 200 ? 403 : response.status)
                .type("html")
                .send(html);
        }

        html = html
            // WebSocket / stream URLs (both old & new)
            .replaceAll(
                "wss://ws-casino-stream.uhdmovies.online",
                "wss://jokerzet.com"
            )
            .replaceAll(
                "https://ws-casino-stream.uhdmovies.online",
                "https://jokerzet.com"
            )
            .replaceAll(
                "wss://stream2.trubets365.com",
                "wss://jokerzet.com/2"
            )
            .replaceAll(
                "https://stream2.trubets365.com",
                "https://jokerzet.com/2"
            )
            .replaceAll(
                "stream2.trubets365.com",
                "jokerzet.com/2"
            )
              .replaceAll(
                "wss://stream1.trubets365.com",
                "wss://jokerzet.com/1"
            )
            .replaceAll(
                "https://stream1.trubets365.com",
                "https://jokerzet.com/1"
            )
            .replaceAll(
                "stream1.trubets365.com",
                "jokerzet.com/1"
            )
            // Player assets (handles query strings like ?v=11 too)
            .replace(
                /<link\b[^>]*href=["']?player\/player\.bundle\.css(?:\?[^"']*)?["']?[^>]*>/gi,
                '<link rel="stylesheet" href="/truebet/player.bundle.css">'
            )
            .replace(
                /<script\b[^>]*src=["']?newplayer\.min\.js(?:\?[^"']*)?["']?[^>]*><\/script>/gi,
                '<script defer src="/truebet/newplayer.min.js"></script>'
            )
            .replace(
                /<script\b[^>]*src=["']?player\/player\.bundle\.js(?:\?[^"']*)?["']?[^>]*><\/script>/gi,
                '<script defer src="/truebet/player.bundle.js"></script>'
            )
            // .replaceAll(
            //     "/newplayer.min.js",
            //     "/play/newplayer.js"
            // );

        res.set("Cache-Control", "no-store");
        return res.status(response.status).type("html").send(html);
    } catch (error) {
        console.error("Casino fetch error:", error.message);
        return res.status(502).send("Unable to fetch stream HTML");
    }
});


// const CASINO_WS_UPSTREAM = "wss://ws-stream-cd1.uhdmovies.online";
// const CASINO_WS_2 = "wss://stream2.trubets365.com/stream";

// const server = http.createServer(app);

// const wss = new WebSocket.Server({
//     noServer: true,
//     perMessageDeflate: false
// });

// // =============================================
// // DYNAMIC WEBSOCKET UPGRADE
// // =============================================

// server.on("upgrade", (request, socket, head) => {
//     try {
//         const incoming = new URL(
//             request.url,
//             "https://jokerzet.com"
//         );

//         console.log(incoming,"incoming")

//         // Casino ka route prefix.
//         // Game name koi bhi ho sakta hai.
//         // const isCasino = incoming.pathname.startsWith("/casino-ws/");

//         // Casino prefix remove karke actual path nikaalo.
//         // const upstreamPath = isCasino
//         //     ? incoming.pathname.slice("/casino-ws".length)
//         //     : incoming.pathname;

//         // Select upstream dynamically.
//         // const upstreamBase = isCasino
//         //     ? CASINO_WS_UPSTREAM
//         //     : WS_UPSTREAM;

//         const upstreamBase = CASINO_WS_2;

//         // Original path aur query parameters preserve.
//         // const upstreamUrl = new URL(
//         //     upstreamPath + incoming.search,
//         //     upstreamBase
//         // );

//     //     const upstreamUrl = new URL(
//     // upstreamBase.replace(/\/$/, "") +
//     // upstreamPath
//     // //  +
//     // // incoming.search
// // );

//         // console.log("==================================");
//         // console.log("WS Type:", isCasino ? "CASINO" : "NORMAL");
//         // console.log("Client Path:", incoming.pathname);
//         // console.log("Upstream:", upstreamUrl.origin);
//         // console.log("Game Path:", upstreamUrl.pathname);
//         // console.log("==================================");

//         wss.handleUpgrade(request, socket, head, (client) => {
//             console.log(
//                 "Client WebSocket connected:",
//                 incoming.pathname
//             );

//             // =====================================
//             // CONNECT UPSTREAM
//             // =====================================

//             // console.log("Connecting to upstream:", upstreamUrl.href);
//             // const torAgent = new SocksProxyAgent("socks5h://127.0.0.1:9050");

//             const upstream = new WebSocket(incoming.href, {
//                 //  agent: proxyAgent,
//                 // perMessageDeflate: false,
//                 // origin: "https://stream.trubets365.com",
//                 // referrer: "https://stream.trubets365.com/",
//                 // handshakeTimeout: 15000
//                 perMessageDeflate: false,
//     origin: "https://stream.trubets365.com",
//     headers: {
//         Origin: "https://stream.trubets365.com",
//         Referer: "https://stream.trubets365.com/",
//         "User-Agent": request.headers["user-agent"] || "Mozilla/5.0"
//     }
//             });

//             const pendingMessages = [];

//             // =====================================
//             // UPSTREAM OPEN
//             // =====================================

//             upstream.on("open", () => {
//                 // console.log(
//                 //     "Upstream connected:",
//                 //     upstreamUrl.pathname
//                 // );

//                 for (const message of pendingMessages) {
//                     if (upstream.readyState !== WebSocket.OPEN) {
//                         break;
//                     }

//                     upstream.send(message.data, {
//                         binary: message.isBinary
//                     });
//                 }

//                 pendingMessages.length = 0;
//             });

//             // =====================================
//             // UPSTREAM -> CLIENT
//             // =====================================

//             upstream.on("message", (data, isBinary) => {
//                 console.log("BIN:", isBinary, "LEN:", data.length, "BUF:", client.bufferedAmount);
//                 if (client.readyState === WebSocket.OPEN) {
//                     client.send(data, {
//                         binary: isBinary
//                     });
//                 }
//             });

//             // =====================================
//             // CLIENT -> UPSTREAM
//             // =====================================

//             client.on("message", (data, isBinary) => {
//                 if (upstream.readyState === WebSocket.OPEN) {
//                     upstream.send(data, {
//                         binary: isBinary
//                     });
//                 } else if (
//                     upstream.readyState === WebSocket.CONNECTING
//                 ) {
//                     pendingMessages.push({
//                         data,
//                         isBinary
//                     });
//                 }
//             });

//             // =====================================
//             // UPSTREAM UPGRADE SUCCESS
//             // =====================================

//             upstream.on("upgrade", (response) => {
//                 console.log(
//                     "Upstream upgraded:",
//                     response.statusCode
//                 );
//             });

//             // =====================================
//             // UPSTREAM HTTP REJECTION
//             // =====================================

//          upstream.on("unexpected-response", (req, response) => {
//     console.error("\n========== WS UPSTREAM FAILURE ==========");

//     console.error("HTTP Status:", response.statusCode);
//     console.error("Status Message:", response.statusMessage);
//     // console.error("Duration:", Date.now() - startedAt, "ms");
//     // console.error("Host:", upstreamUrl.host);
//     // console.error("Path:", upstreamUrl.pathname);

//     console.error("Response Headers:", {
//         server: response.headers.server,
//         via: response.headers.via,
//         "cf-ray": response.headers["cf-ray"],
//         "cf-cache-status": response.headers["cf-cache-status"],
//         "content-type": response.headers["content-type"],
//         "retry-after": response.headers["retry-after"]
//     });

//     console.error("Request Headers:", {
//         origin: req.getHeader("origin"),
//         host: req.getHeader("host"),
//         upgrade: req.getHeader("upgrade")
//     });

//     let body = "";

//     response.on("data", (chunk) => {
//         if (body.length < 4096) {
//             body += chunk.toString("utf8");
//         }
//     });

//     response.on("end", () => {
//         console.error("Response Body:", body);
//         console.error("========================================\n");

//         if (client.readyState === WebSocket.OPEN) {
//             client.close(1011, "Upstream HTTP error");
//         }
//     });
// });
//             // =====================================
//             // UPSTREAM ERROR
//             // =====================================

//             upstream.on("error", (error) => {
//                 console.error(
//                     "Upstream WebSocket error:",
//                     error.message
//                 );

//                 if (client.readyState === WebSocket.OPEN) {
//                     client.close(
//                         1011,
//                         "Upstream connection failed"
//                     );
//                 }
//             });

//             // =====================================
//             // CLIENT ERROR
//             // =====================================

//             client.on("error", (error) => {
//                 console.error(
//                     "Client WebSocket error:",
//                     error.message
//                 );
//             });

//             // =====================================
//             // UPSTREAM CLOSE
//             // =====================================

//             upstream.on("close", (code, reason) => {
//                 console.log(
//                     "Upstream closed:",
//                     code,
//                     reason.toString()
//                 );

//                 pendingMessages.length = 0;

//                 if (client.readyState === WebSocket.OPEN) {
//                     client.close();
//                 }
//             });

//             // =====================================
//             // CLIENT CLOSE
//             // =====================================

//             client.on("close", () => {
//                 console.log(
//                     "Client disconnected:",
//                     incoming.pathname
//                 );

//                 pendingMessages.length = 0;

//                 if (upstream.readyState === WebSocket.CONNECTING) {
//                     upstream.terminate();
//                 } else if (upstream.readyState === WebSocket.OPEN) {
//                     upstream.close();
//                 }
//             });
//         });

//     } catch (error) {
//         console.error(
//             "WebSocket upgrade error:",
//             error.message
//         );

//         socket.destroy();
//     }
// });


const CASINO_WS_UPSTREAM = "wss://ws-stream-cd1.uhdmovies.online";
const CASINO_WS_2 = "wss://stream2.trubets365.com/stream";
const CASINO_WS_1 = "wss://stream1.trubets365.com/stream";

const server = http.createServer(app);

const wss = new WebSocket.Server({
    noServer: true,
    perMessageDeflate: false
});

function resolveUpstreamRoute(pathname) {
    let upstreamBase = CASINO_WS_2;
    let routePath = pathname;

    if (routePath === "/1" || routePath.startsWith("/1/")) {
        upstreamBase = CASINO_WS_1;
        routePath = routePath.slice(2) || "/";
    } else if (routePath === "/2" || routePath.startsWith("/2/")) {
        upstreamBase = CASINO_WS_2;
        routePath = routePath.slice(2) || "/";
    }

    const subPath = routePath.startsWith("/stream/")
        ? routePath.slice("/stream".length)
        : routePath === "/stream"
          ? ""
          : routePath;

    return {
        upstreamBase: upstreamBase.replace(/\/+$/, ""),
        subPath
    };
}

// =============================================
// DYNAMIC WEBSOCKET UPGRADE
// =============================================

server.on("upgrade", (request, socket, head) => {
    try {
        const incoming = new URL(
            request.url,
            "https://jokerzet.com"
        );

        console.log(incoming, "incoming");

        const { upstreamBase, subPath } = resolveUpstreamRoute(incoming.pathname);
        const upstreamUrl = `${upstreamBase}${subPath}${incoming.search}`;

        console.log("Connecting to upstream:", upstreamUrl);

        wss.handleUpgrade(request, socket, head, (client) => {
            console.log(
                "Client WebSocket connected:",
                incoming.pathname
            );

            // =====================================
            // CONNECT UPSTREAM
            // =====================================

            const upstream = new WebSocket(upstreamUrl, {
                perMessageDeflate: false,
                origin: "https://stream.trubets365.com",
                headers: {
                    Origin: "https://stream.trubets365.com",
                    Referer: "https://stream.trubets365.com/",
                    "User-Agent": request.headers["user-agent"] || "Mozilla/5.0"
                }
            });

            const pendingMessages = [];

            // =====================================
            // UPSTREAM OPEN
            // =====================================

            upstream.on("open", () => {
                console.log("Upstream connected:", upstreamUrl);

                for (const message of pendingMessages) {
                    if (upstream.readyState !== WebSocket.OPEN) {
                        break;
                    }

                    upstream.send(message.data, {
                        binary: message.isBinary
                    });
                }

                pendingMessages.length = 0;
            });

            // =====================================
            // UPSTREAM -> CLIENT
            // =====================================

            upstream.on("message", (data, isBinary) => {
                console.log("BIN:", isBinary, "LEN:", data.length, "BUF:", client.bufferedAmount);
                if (client.readyState === WebSocket.OPEN) {
                    client.send(data, {
                        binary: isBinary
                    });
                }
            });

            // =====================================
            // CLIENT -> UPSTREAM
            // =====================================

            client.on("message", (data, isBinary) => {
                if (upstream.readyState === WebSocket.OPEN) {
                    upstream.send(data, {
                        binary: isBinary
                    });
                } else if (
                    upstream.readyState === WebSocket.CONNECTING
                ) {
                    pendingMessages.push({
                        data,
                        isBinary
                    });
                }
            });

            // =====================================
            // UPSTREAM UPGRADE SUCCESS
            // =====================================

            upstream.on("upgrade", (response) => {
                console.log(
                    "Upstream upgraded:",
                    response.statusCode
                );
            });

            // =====================================
            // UPSTREAM HTTP REJECTION
            // =====================================

            upstream.on("unexpected-response", (req, response) => {
                console.error("\n========== WS UPSTREAM FAILURE ==========");
                console.error("HTTP Status:", response.statusCode);
                console.error("Status Message:", response.statusMessage);
                console.error("Upstream URL:", upstreamUrl);

                console.error("Response Headers:", {
                    server: response.headers.server,
                    via: response.headers.via,
                    "cf-ray": response.headers["cf-ray"],
                    "cf-cache-status": response.headers["cf-cache-status"],
                    "content-type": response.headers["content-type"],
                    "retry-after": response.headers["retry-after"]
                });

                console.error("Request Headers:", {
                    origin: req.getHeader("origin"),
                    host: req.getHeader("host"),
                    upgrade: req.getHeader("upgrade")
                });

                let body = "";

                response.on("data", (chunk) => {
                    if (body.length < 4096) {
                        body += chunk.toString("utf8");
                    }
                });

                response.on("end", () => {
                    console.error("Response Body:", body);
                    console.error("========================================\n");

                    if (client.readyState === WebSocket.OPEN) {
                        client.close(1011, "Upstream HTTP error");
                    }
                });
            });

            // =====================================
            // UPSTREAM ERROR
            // =====================================

            upstream.on("error", (error) => {
                console.error(
                    "Upstream WebSocket error:",
                    error.message
                );

                if (client.readyState === WebSocket.OPEN) {
                    client.close(
                        1011,
                        "Upstream connection failed"
                    );
                }
            });

            // =====================================
            // CLIENT ERROR
            // =====================================

            client.on("error", (error) => {
                console.error(
                    "Client WebSocket error:",
                    error.message
                );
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

                if (client.readyState === WebSocket.OPEN) {
                    client.close();
                }
            });

            // =====================================
            // CLIENT CLOSE
            // =====================================

            client.on("close", () => {
                console.log(
                    "Client disconnected:",
                    incoming.pathname
                );

                pendingMessages.length = 0;

                if (upstream.readyState === WebSocket.CONNECTING) {
                    upstream.terminate();
                } else if (upstream.readyState === WebSocket.OPEN) {
                    upstream.close();
                }
            });
        });
    } catch (error) {
        console.error(
            "WebSocket upgrade error:",
            error.message
        );

        socket.destroy();
    }
});



// const CASINO_WS_UPSTREAM = "wss://tv.777exch.live/proxy/ws-casino";



// const server = http.createServer(app);



// const wss = new WebSocket.Server({

//     noServer: true,

//     perMessageDeflate: false

// });



// // =============================================

// // DYNAMIC WEBSOCKET UPGRADE

// // =============================================



// server.on("upgrade", (request, socket, head) => {

//     try {

//         const incoming = new URL(

//             request.url,

//             "https://jokerzet.com"

//         );



//         console.log(incoming,"incoming")



//         // Casino ka route prefix.

//         // Game name koi bhi ho sakta hai.

//         const isCasino = incoming.pathname.startsWith("/casino-ws/");



//         // Casino prefix remove karke actual path nikaalo.

//         const upstreamPath = isCasino

//             ? incoming.pathname.slice("/casino-ws".length)

//             : incoming.pathname;

//         console.log("Upstream Path:", upstreamPath);

//         // Select upstream dynamically.

//         const upstreamBase = isCasino

//             ? CASINO_WS_UPSTREAM

//             : WS_UPSTREAM;


//         console.log("Upstream Base:", upstreamBase);
//         // Original path aur query parameters preserve.

//         const upstreamUrl = new URL(upstreamBase);

// upstreamUrl.pathname =
//     upstreamUrl.pathname.replace(/\/$/, "") +
//     "/" +
//     upstreamPath.replace(/^\/+/, "");

// upstreamUrl.search = incoming.search;



//         // console.log("==================================");

//         // console.log("WS Type:", isCasino ? "CASINO" : "NORMAL");

//         // console.log("Client Path:", incoming.pathname);

//         // console.log("Upstream:", upstreamUrl.origin);

//         // console.log("Game Path:", upstreamUrl.pathname);

//         // console.log("==================================");



//         wss.handleUpgrade(request, socket, head, (client) => {

//             console.log(

//                 "Client WebSocket connected:",

//                 incoming.pathname

//             );



//             // =====================================

//             // CONNECT UPSTREAM

//             // =====================================



//             console.log("Connecting to upstream:", upstreamUrl);



//             const upstream = new WebSocket(upstreamUrl.href, {

//                 perMessageDeflate: false,

//                 origin: "https://tv.777exch.live",

//                 referrer: "https://tv.777exch.live/",

//                 handshakeTimeout: 15000

//             });



//             const pendingMessages = [];



//             // =====================================

//             // UPSTREAM OPEN

//             // =====================================



//             upstream.on("open", () => {

//                 console.log(

//                     "Upstream connected:",

//                     upstreamUrl.pathname

//                 );



//                 for (const message of pendingMessages) {

//                     if (upstream.readyState !== WebSocket.OPEN) {

//                         break;

//                     }



//                     upstream.send(message.data, {

//                         binary: message.isBinary

//                     });

//                 }



//                 pendingMessages.length = 0;

//             });



//             // =====================================

//             // UPSTREAM -> CLIENT

//             // =====================================



//             upstream.on("message", (data, isBinary) => {

//                 if (client.readyState === WebSocket.OPEN) {

//                     client.send(data, {

//                         binary: isBinary

//                     });

//                 }

//             });



//             // =====================================

//             // CLIENT -> UPSTREAM

//             // =====================================



//             client.on("message", (data, isBinary) => {

//                 if (upstream.readyState === WebSocket.OPEN) {

//                     upstream.send(data, {

//                         binary: isBinary

//                     });

//                 } else if (

//                     upstream.readyState === WebSocket.CONNECTING

//                 ) {

//                     pendingMessages.push({

//                         data,

//                         isBinary

//                     });

//                 }

//             });



//             // =====================================

//             // UPSTREAM UPGRADE SUCCESS

//             // =====================================



//             upstream.on("upgrade", (response) => {

//                 console.log(

//                     "Upstream upgraded:",

//                     response.statusCode

//                 );

//             });



//             // =====================================

//             // UPSTREAM HTTP REJECTION

//             // =====================================



//          upstream.on("unexpected-response", (req, response) => {

//     console.error("\n========== WS UPSTREAM FAILURE ==========");



//     console.error("HTTP Status:", response.statusCode);

//     console.error("Status Message:", response.statusMessage);

//     // console.error("Duration:", Date.now() - startedAt, "ms");

//     console.error("Host:", upstreamUrl.host);

//     console.error("Path:", upstreamUrl.pathname);



//     console.error("Response Headers:", {

//         server: response.headers.server,

//         via: response.headers.via,

//         "cf-ray": response.headers["cf-ray"],

//         "cf-cache-status": response.headers["cf-cache-status"],

//         "content-type": response.headers["content-type"],

//         "retry-after": response.headers["retry-after"]

//     });



//     console.error("Request Headers:", {

//         origin: req.getHeader("origin"),

//         host: req.getHeader("host"),

//         upgrade: req.getHeader("upgrade")

//     });



//     let body = "";



//     response.on("data", (chunk) => {

//         if (body.length < 4096) {

//             body += chunk.toString("utf8");

//         }

//     });



//     response.on("end", () => {

//         console.error("Response Body:", body);

//         console.error("========================================\n");



//         if (client.readyState === WebSocket.OPEN) {

//             client.close(1011, "Upstream HTTP error");

//         }

//     });

// });

//             // =====================================

//             // UPSTREAM ERROR

//             // =====================================



//             upstream.on("error", (error) => {

//                 console.error(

//                     "Upstream WebSocket error:",

//                     error.message

//                 );



//                 if (client.readyState === WebSocket.OPEN) {

//                     client.close(

//                         1011,

//                         "Upstream connection failed"

//                     );

//                 }

//             });



//             // =====================================

//             // CLIENT ERROR

//             // =====================================



//             client.on("error", (error) => {

//                 console.error(

//                     "Client WebSocket error:",

//                     error.message

//                 );

//             });



//             // =====================================

//             // UPSTREAM CLOSE

//             // =====================================



//             upstream.on("close", (code, reason) => {

//                 console.log(

//                     "Upstream closed:",

//                     code,

//                     reason.toString()

//                 );



//                 pendingMessages.length = 0;



//                 if (client.readyState === WebSocket.OPEN) {

//                     client.close();

//                 }

//             });



//             // =====================================

//             // CLIENT CLOSE

//             // =====================================



//             client.on("close", () => {

//                 console.log(

//                     "Client disconnected:",

//                     incoming.pathname

//                 );



//                 pendingMessages.length = 0;



//                 if (upstream.readyState === WebSocket.CONNECTING) {

//                     upstream.terminate();

//                 } else if (upstream.readyState === WebSocket.OPEN) {

//                     upstream.close();

//                 }

//             });

//         });



//     } catch (error) {

//         console.error(

//             "WebSocket upgrade error:",

//             error.message

//         );



//         socket.destroy();

//     }

// });








// ---------------------------------------------
// START SERVER
// ---------------------------------------------

server.listen(PORT, () => {
    console.log(
        `HTTP + WebSocket server running: http://localhost:${PORT}`
    );
});
