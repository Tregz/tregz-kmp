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
    private val onStateChangeCallback: (Int) -> Unit,
    private val onErrorCallback: (Int) -> Unit = {},
    private val onEndingCallback: () -> Unit = {},
    private val onAdDetectedCallback: () -> Unit = {}
) {
    @JavascriptInterface
    fun onPlayerStateChange(state: Int) {
        Log.d("TremenzYT", "YouTubeBridge onPlayerStateChange: state=$state")
        onStateChangeCallback(state)
    }

    @JavascriptInterface
    fun onPlayerError(error: Int) {
        Log.e("TremenzYT", "YouTubeBridge onPlayerError: error=$error")
        onErrorCallback(error)
    }

    @JavascriptInterface
    fun onEnding() {
        Log.d("TremenzYT", "YouTubeBridge onEnding")
        onEndingCallback()
    }

    @JavascriptInterface
    fun onAdDetected() {
        Log.d("TremenzYT", "YouTubeBridge onAdDetected")
        onAdDetectedCallback()
    }

    @JavascriptInterface
    fun log(msg: String) {
        Log.d("TremenzYT", "YouTubeBridge JS log: $msg")
    }
}

@SuppressLint("SetJavaScriptEnabled")
fun WebView.play(url: String?) {
    if (url.isNullOrBlank()) return
    val embedUrl = if (url.contains("soundcloud.com")) {
        val encoded = java.net.URLEncoder.encode(url, "UTF-8")
        "https://w.soundcloud.com/player/?url=$encoded&color=%23ff5500&auto_play=true&hide_related=false&show_comments=true&show_user=true&show_reposts=false&show_teaser=true"
    } else {
        val path = url.removePrefix("https://www.mixcloud.com").removePrefix("http://www.mixcloud.com")
        val feed = path.replace("/", "%2F")
        "https://player-widget.mixcloud.com/widget/iframe/?light=1&autoplay=1&feed=$feed"
    }
    val src = "src=\"$embedUrl\""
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
        "<html><body style=\"background-color: #000000; margin: 0; padding: 0;\">$iframe</body></html>",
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
            .player-deck { position:fixed !important; top:0; left:0; width:100% !important; height:100% !important; border:none; transition: opacity 0.5s ease; }
            #player_1 { z-index: 2; opacity: 1; }
            #player_2 { z-index: 1; opacity: 0; }
        </style>
        <script>
            console.log("HTML shell initializing dual-deck for video: $videoId");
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
        <div id="player_1" class="player-deck"></div>
        <div id="player_2" class="player-deck"></div>
        <script>
            var players = [null, null, null];
            var playing = 1;
            var stopped = 2;
            var currentVideoIds = ['', '$videoId', ''];
            var cntDown = null;
            var time_In = null;
            var timeOut = null;
            var fade_In = 0;
            var fadeOut = 0;
            var fadeVal = 2.5; // 40 steps of 200ms = 8 seconds crossfade
            var isTransitioning = false;
            var hasTriggeredEnding = false;
            var hasSkippedAd = false;
            var isContinuousMixEnabled = true;

            function checkAdvertisement() {
                if (hasSkippedAd) return;
                var p = players[playing];
                if (!p) return;
                try {
                    if (typeof p.getAdState === 'function' && p.getAdState() > 0) {
                        console.log("Ad detected via getAdState");
                        triggerAdSkip();
                        return;
                    }
                    if (typeof p.getVideoData === 'function') {
                        var data = p.getVideoData();
                        var currentId = currentVideoIds[playing];
                        if (data && data.video_id && currentId && data.video_id !== currentId) {
                            console.log("Ad detected via video_id mismatch: " + data.video_id + " != " + currentId);
                            triggerAdSkip();
                            return;
                        }
                    }
                    if (typeof p.getDuration === 'function') {
                        var dur = p.getDuration();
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
                var p = players[playing];
                if (!p || typeof p.getCurrentTime !== 'function' || typeof p.getDuration !== 'function') {
                    return;
                }
                checkAdvertisement();
                if (hasSkippedAd || hasTriggeredEnding || isTransitioning) return;

                var present = p.getCurrentTime();
                var vLength = p.getDuration();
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
                if (isContinuousMixEnabled) {
                    cntDown = setInterval(checkCountdown, 1000);
                }
            }

            function stopCountdown() {
                if (cntDown) {
                    clearInterval(cntDown);
                    cntDown = null;
                }
            }

            function fader_In() {
                fade_In += fadeVal;
                var p = players[playing];
                if (p && typeof p.setVolume === 'function') {
                    p.setVolume(Math.min(fade_In, 100));
                }
                if (fade_In >= 100) {
                    clearInterval(time_In);
                }
            }

            function faderOut() {
                fadeOut += fadeVal;
                var s = players[stopped];
                if (s && typeof s.setVolume === 'function') {
                    s.setVolume(Math.max(100 - fadeOut, 0));
                }
                if (fadeOut >= 100) {
                    clearInterval(timeOut);
                    isTransitioning = false;
                    if (s && typeof s.stopVideo === 'function') {
                        s.stopVideo();
                    }
                    var p = players[playing];
                    if (p && typeof p.unMute === 'function') {
                        p.unMute();
                        p.setVolume(100);
                    }
                    startCountdown();
                }
            }

            function startCrossFade() {
                fade_In = 0;
                fadeOut = 0;
                clearInterval(time_In);
                clearInterval(timeOut);
                
                var frameIn = document.getElementById('player_' + playing);
                var frameOut = document.getElementById('player_' + stopped);
                if (frameIn) {
                    frameIn.style.transition = 'opacity 4s ease';
                    frameIn.style.opacity = '1';
                }
                if (frameOut) {
                    frameOut.style.transition = 'opacity 4s ease';
                    frameOut.style.opacity = '0';
                }

                time_In = setInterval(fader_In, 200);
                timeOut = setInterval(faderOut, 200);
            }

            function onDeckReady(idx) {
                console.log("YT Player " + idx + " onReady");
                if (window.AndroidBridge && window.AndroidBridge.log) {
                    window.AndroidBridge.log("YT Player " + idx + " onReady");
                }
                if (idx === 1) {
                    players[1].setVolume(100);
                    players[1].playVideo();
                } else {
                    players[2].setVolume(0);
                }
            }

            function onDeckStateChange(idx, state) {
                console.log("YT Player " + idx + " onStateChange: " + state);
                if (idx === playing && !isTransitioning) {
                    if (window.AndroidBridge && window.AndroidBridge.onPlayerStateChange) {
                        window.AndroidBridge.onPlayerStateChange(state);
                    }
                }
                if (state === 1) { // PLAYING
                    if (idx === playing) {
                        checkAdvertisement();
                        if (isTransitioning) {
                            if (window.AndroidBridge && window.AndroidBridge.onPlayerStateChange) {
                                window.AndroidBridge.onPlayerStateChange(state);
                            }
                            startCrossFade();
                        } else {
                            startCountdown();
                        }
                    }
                } else if (state === 2 || state === 0) { // PAUSED or ENDED
                    if (idx === playing && !isTransitioning) {
                        stopCountdown();
                    }
                    if (state === 0 && idx === playing && !isTransitioning) {
                        if (window.AndroidBridge && window.AndroidBridge.onEnding) {
                            window.AndroidBridge.onEnding();
                        }
                    }
                } else if (state === 3 && idx === playing) { // BUFFERING
                    checkAdvertisement();
                }
            }

            function onYouTubeIframeAPIReady() {
                console.log("onYouTubeIframeAPIReady fired for dual-deck");
                players[1] = new YT.Player('player_1', {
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
                        'onReady': function() { onDeckReady(1); },
                        'onStateChange': function(e) { onDeckStateChange(1, e.data); },
                        'onError': function(e) {
                            if (window.AndroidBridge && window.AndroidBridge.onPlayerError) {
                                window.AndroidBridge.onPlayerError(e.data);
                            }
                        }
                    }
                });

                players[2] = new YT.Player('player_2', {
                    height: '100%',
                    width: '100%',
                    videoId: '',
                    playerVars: {
                        'autoplay': 0,
                        'playsinline': 1,
                        'controls': 1,
                        'rel': 0,
                        'fs': 0,
                        'enablejsapi': 1,
                        'origin': 'https://miksing.com'
                    },
                    events: {
                        'onReady': function() { onDeckReady(2); },
                        'onStateChange': function(e) { onDeckStateChange(2, e.data); },
                        'onError': function(e) {
                            if (window.AndroidBridge && window.AndroidBridge.onPlayerError) {
                                window.AndroidBridge.onPlayerError(e.data);
                            }
                        }
                    }
                });
            }

            function playVideo() {
                console.log("playVideo() called on deck " + playing);
                startCountdown();
                var p = players[playing];
                if (p && typeof p.playVideo === 'function') {
                    p.playVideo();
                }
            }

            function pauseVideo() {
                console.log("pauseVideo() called on deck " + playing);
                stopCountdown();
                var p = players[playing];
                if (p && typeof p.pauseVideo === 'function') {
                    p.pauseVideo();
                }
            }

            function loadVideo(id) {
                console.log("loadVideo(" + id + ") called; current deck=" + playing + ", continuous=" + isContinuousMixEnabled);
                hasTriggeredEnding = false;
                hasSkippedAd = false;
                stopCountdown();

                var currentP = players[playing];
                var isCurrentPlaying = currentP && typeof currentP.getPlayerState === 'function' && currentP.getPlayerState() === 1;

                if (isContinuousMixEnabled && isCurrentPlaying) {
                    var current = playing;
                    playing = stopped;
                    stopped = current;
                    isTransitioning = true;
                    currentVideoIds[playing] = id;

                    var frameIn = document.getElementById('player_' + playing);
                    var frameOut = document.getElementById('player_' + stopped);
                    if (frameIn) {
                        frameIn.style.zIndex = '2';
                        frameIn.style.opacity = '0';
                    }
                    if (frameOut) {
                        frameOut.style.zIndex = '1';
                    }

                    var newDeck = players[playing];
                    if (newDeck && typeof newDeck.loadVideoById === 'function') {
                        newDeck.mute(); // Mute the video to prevent Chromium from requesting Audio Focus
                        newDeck.setVolume(0);
                        newDeck.loadVideoById(id);
                    }
                } else {
                    currentVideoIds[playing] = id;
                    var p = players[playing];
                    if (p && typeof p.loadVideoById === 'function') {
                        p.setVolume(100);
                        p.loadVideoById(id);
                    }
                }
            }

            function setContinuousMix(enabled) {
                console.log("setContinuousMix(" + enabled + ")");
                isContinuousMixEnabled = enabled;
                if (!enabled) {
                    stopCountdown();
                } else {
                    startCountdown();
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

fun WebView.setContinuousMix(enabled: Boolean) {
    Log.d("TremenzYT", "setContinuousMix evaluateJavascript: enabled=$enabled")
    evaluateJavascript("if (typeof setContinuousMix === 'function') setContinuousMix($enabled);", null)
}