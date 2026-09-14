package com.tregz.tremenz.ui.web

import android.annotation.SuppressLint
import android.graphics.Bitmap
import android.util.Log
import android.webkit.ConsoleMessage
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient

class YouTubeBridge(
    private val onStateChange: (Int) -> Unit,
    private val onError: (Int) -> Unit = {},
    private val onEnding: () -> Unit = {},
    private val onAdDetected: () -> Unit = {}
) {
    @JavascriptInterface
    fun onPlayerStateChange(state: Int) {
        Log.d("TremenzYT", "YouTubeBridge onPlayerStateChange: state=$state")
        onStateChange(state)
    }

    @JavascriptInterface
    fun onPlayerError(error: Int) {
        Log.e("TremenzYT", "YouTubeBridge onPlayerError: error=$error")
        onError(error)
    }

    @JavascriptInterface
    fun onEnding() {
        Log.d("TremenzYT", "YouTubeBridge onEnding")
        onEnding()
    }

    @JavascriptInterface
    fun onAdDetected() {
        Log.d("TremenzYT", "YouTubeBridge onAdDetected")
        onAdDetected()
    }

    @JavascriptInterface
    fun log(msg: String) {
        Log.d("TremenzYT", "YouTubeBridge JS log: $msg")
    }
}

@SuppressLint("SetJavaScriptEnabled")
fun WebView.play(url: String?) {
    val path = url?.removePrefix("https://www.mixcloud.com")
    val feed = path?.replace("/", "%2F")
    val widget = "https://player-widget.mixcloud.com/widget/iframe/"
    val src = "src=\"$widget?light=1&autoplay=1&feed=$feed\""
    val allow1 = "encrypted-media; fullscreen; autoplay;"
    val allow2 = "idle-detection; speaker-selection; web-share;"
    val options = "frameborder=\"0\" allow=\"$allow1$allow2\""
    val iframe = "<iframe id=\"player\" width=\"100%\" height=\"400\" $src $options></iframe>"
    settings.javaScriptEnabled = true
    settings.mediaPlaybackRequiresUserGesture = false
    settings.setUserAgentString("1")
    webViewClient = WebViewClient()
    loadDataWithBaseURL(
        null,
        "<html><body style=\"background-color: #990000;\">$iframe</html></body>",
        "text/html",
        "UTF-8",
        null
    )
}

@SuppressLint("SetJavaScriptEnabled")
fun WebView.initYouTube(
    videoId: String,
    onStateChange: (Int) -> Unit,
    onError: (Int) -> Unit = {},
    onEnding: () -> Unit = {},
    onAdDetected: () -> Unit = {}
) {
    Log.d("TremenzYT", "initYouTube starting for videoId=$videoId")
    setBackgroundColor(android.graphics.Color.BLACK)
    settings.apply {
        javaScriptEnabled = true
        domStorageEnabled = true
        mediaPlaybackRequiresUserGesture = false
        allowContentAccess = true
        allowFileAccess = true
    }
    webChromeClient = object : WebChromeClient() {
        override fun onConsoleMessage(consoleMessage: ConsoleMessage?): Boolean {
            Log.d(
                "TremenzYT",
                "JS Console [${consoleMessage?.messageLevel()}]: ${consoleMessage?.message()} (${consoleMessage?.sourceId()}:${consoleMessage?.lineNumber()})"
            )
            return true
        }
    }
    webViewClient = object : WebViewClient() {
        override fun onPageStarted(view: WebView?, url: String?, favicon: Bitmap?) {
            Log.d("TremenzYT", "Page started: $url")
            super.onPageStarted(view, url, favicon)
        }

        override fun onPageFinished(view: WebView?, url: String?) {
            Log.d("TremenzYT", "Page finished: $url")
            super.onPageFinished(view, url)
        }

        override fun onReceivedError(
            view: WebView?,
            request: WebResourceRequest?,
            error: WebResourceError?
        ) {
            Log.e(
                "TremenzYT",
                "Resource error for ${request?.url}: code=${error?.errorCode} desc=${error?.description}"
            )
            super.onReceivedError(view, request, error)
        }

        override fun onReceivedHttpError(
            view: WebView?,
            request: WebResourceRequest?,
            errorResponse: WebResourceResponse?
        ) {
            Log.e(
                "TremenzYT",
                "HTTP error for ${request?.url}: status=${errorResponse?.statusCode} reason=${errorResponse?.reasonPhrase}"
            )
            super.onReceivedHttpError(view, request, errorResponse)
        }
    }
    addJavascriptInterface(YouTubeBridge(onStateChange, onError, onEnding, onAdDetected), "AndroidBridge")

    val html = buildYouTubeHtml(videoId)

    loadDataWithBaseURL(
        "https://miksing.com",
        html,
        "text/html",
        "UTF-8",
        null
    )
}

fun buildYouTubeHtml(videoId: String): String = """
    <!DOCTYPE html>
    <html>
    <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
        <meta name="referrer" content="strict-origin-when-cross-origin">
        <style>
            * { margin:0; padding:0; box-sizing:border-box; }
            html, body { width:100%; height:100%; margin:0; padding:0; background:#000000; overflow:hidden; }
            #player, iframe { position:fixed !important; top:0; left:0; width:100% !important; height:100% !important; border:none; }
        </style>
        <script>
            console.log("HTML shell initializing for video: $videoId");
            window.onerror = function(msg, url, line) {
                console.error("Window Error: " + msg + " at " + url + ":" + line);
                if (window.AndroidBridge && window.AndroidBridge.log) {
                    window.AndroidBridge.log("Window Error: " + msg);
                }
            };
        </script>
        <script src="https://www.youtube.com/iframe_api"></script>
    </head>
    <body>
        <div id="player"></div>
        <script>
            var player;
            var currentVideoId = '$videoId';
            var pendingVideoId = null;
            var cntDown = null;
            var hasTriggeredEnding = false;
            var hasSkippedAd = false;

            function checkAdvertisement() {
                if (hasSkippedAd || !player) return;
                try {
                    if (typeof player.getAdState === 'function' && player.getAdState() > 0) {
                        console.log("Ad detected via getAdState");
                        triggerAdSkip();
                        return;
                    }
                    if (typeof player.getVideoData === 'function') {
                        var data = player.getVideoData();
                        if (data && data.video_id && currentVideoId && data.video_id !== currentVideoId) {
                            console.log("Ad detected via video_id mismatch: " + data.video_id + " != " + currentVideoId);
                            triggerAdSkip();
                            return;
                        }
                    }
                    if (typeof player.getDuration === 'function') {
                        var dur = player.getDuration();
                        if (dur > 0 && dur <= 35) {
                            console.log("Ad detected via duration heuristic: " + dur + "s");
                            triggerAdSkip();
                            return;
                        }
                    }
                } catch (e) {
                    console.error("Error in checkAdvertisement: " + e);
                }
            }

            function triggerAdSkip() {
                if (hasSkippedAd) return;
                hasSkippedAd = true;
                stopCountdown();
                if (window.AndroidBridge && window.AndroidBridge.onAdDetected) {
                    window.AndroidBridge.onAdDetected();
                }
            }

            function checkCountdown() {
                if (!player || typeof player.getCurrentTime !== 'function' || typeof player.getDuration !== 'function') {
                    return;
                }
                checkAdvertisement();
                if (hasSkippedAd || hasTriggeredEnding) return;

                var present = player.getCurrentTime();
                var vLength = player.getDuration();
                if (present > 0 && vLength > 10 && (vLength - present < 10)) {
                    hasTriggeredEnding = true;
                    stopCountdown();
                    console.log("Continuous mix transition triggered: " + present + "/" + vLength);
                    if (window.AndroidBridge && window.AndroidBridge.onEnding) {
                        window.AndroidBridge.onEnding();
                    }
                }
            }

            function startCountdown() {
                stopCountdown();
                cntDown = setInterval(checkCountdown, 1000);
            }

            function stopCountdown() {
                if (cntDown) {
                    clearInterval(cntDown);
                    cntDown = null;
                }
            }

            function onYouTubeIframeAPIReady() {
                console.log("onYouTubeIframeAPIReady fired");
                if (window.AndroidBridge && window.AndroidBridge.log) {
                    window.AndroidBridge.log("onYouTubeIframeAPIReady fired");
                }
                player = new YT.Player('player', {
                    height: '100%',
                    width: '100%',
                    videoId: '$videoId',
                    playerVars: {
                        'autoplay': 1,
                        'playsinline': 1,
                        'controls': 1,
                        'rel': 0,
                        'fs': 0,
                        'enablejsapi': 1,
                        'origin': 'https://miksing.com'
                    },
                    events: {
                        'onReady': function(event) {
                            console.log("YT Player onReady fired");
                            var iframe = document.getElementById('player');
                            if (iframe) {
                                iframe.style.position = 'fixed';
                                iframe.style.top = '0';
                                iframe.style.left = '0';
                                iframe.style.width = '100%';
                                iframe.style.height = '100%';
                            }
                            if (window.AndroidBridge && window.AndroidBridge.log) {
                                window.AndroidBridge.log("YT Player onReady fired");
                            }
                            if (pendingVideoId) {
                                currentVideoId = pendingVideoId;
                                player.loadVideoById(pendingVideoId);
                                pendingVideoId = null;
                            } else {
                                event.target.playVideo();
                            }
                        },
                        'onStateChange': function(event) {
                            console.log("YT Player onStateChange: " + event.data);
                            if (window.AndroidBridge && window.AndroidBridge.onPlayerStateChange) {
                                window.AndroidBridge.onPlayerStateChange(event.data);
                            }
                            if (event.data === 1) {
                                checkAdvertisement();
                                startCountdown();
                            } else if (event.data === 2 || event.data === 0) {
                                stopCountdown();
                            } else if (event.data === 3) {
                                checkAdvertisement();
                            }
                        },
                        'onError': function(event) {
                            console.error("YT Player onError: " + event.data);
                            if (window.AndroidBridge && window.AndroidBridge.onPlayerError) {
                                window.AndroidBridge.onPlayerError(event.data);
                            }
                        }
                    }
                });
            }
            function playVideo() {
                console.log("playVideo() called");
                startCountdown();
                if (player && typeof player.playVideo === 'function') {
                    player.playVideo();
                }
            }
            function pauseVideo() {
                console.log("pauseVideo() called");
                stopCountdown();
                if (player && typeof player.pauseVideo === 'function') {
                    player.pauseVideo();
                }
            }
            function loadVideo(id) {
                console.log("loadVideo(" + id + ") called");
                currentVideoId = id;
                hasTriggeredEnding = false;
                hasSkippedAd = false;
                stopCountdown();
                if (player && typeof player.loadVideoById === 'function') {
                    player.loadVideoById(id);
                } else {
                    pendingVideoId = id;
                }
            }
        </script>
    </body>
    </html>
""".trimIndent()

fun WebView.playYouTubeVideo() {
    Log.d("TremenzYT", "playYouTubeVideo evaluateJavascript")
    evaluateJavascript("if (typeof playVideo === 'function') playVideo();", null)
}

fun WebView.pauseYouTubeVideo() {
    Log.d("TremenzYT", "pauseYouTubeVideo evaluateJavascript")
    evaluateJavascript("if (typeof pauseVideo === 'function') pauseVideo();", null)
}

fun WebView.loadYouTubeVideo(id: String) {
    Log.d("TremenzYT", "loadYouTubeVideo evaluateJavascript: id=$id")
    evaluateJavascript("if (typeof loadVideo === 'function') loadVideo('$id');", null)
}