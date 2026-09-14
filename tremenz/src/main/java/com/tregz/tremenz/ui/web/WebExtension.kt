package com.tregz.tremenz.ui.web

import android.annotation.SuppressLint
import android.webkit.WebView
import android.webkit.WebViewClient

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
        null)
}

@SuppressLint("SetJavaScriptEnabled")
fun WebView.playYouTube(id: String) {
    val embedUrl = "https://www.youtube.com/embed/$id?autoplay=1&playsinline=1"
    val allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    val iframe = "<iframe id=\"player\" width=\"100%\" height=\"100%\" src=\"$embedUrl\" frameborder=\"0\" allow=\"$allow\" allowfullscreen style=\"position:absolute;top:0;left:0;width:100%;height:100%;\"></iframe>"
    settings.javaScriptEnabled = true
    settings.mediaPlaybackRequiresUserGesture = false
    webViewClient = WebViewClient()
    loadDataWithBaseURL(
        "https://www.youtube.com",
        "<html><head><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"><style>body{margin:0;padding:0;background-color:#000000;overflow:hidden;}</style></head><body>$iframe</body></html>",
        "text/html",
        "UTF-8",
        null
    )
}