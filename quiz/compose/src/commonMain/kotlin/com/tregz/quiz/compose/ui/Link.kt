package com.tregz.quiz.compose.ui

private const val UNRESERVED = "-_.~"
private const val HEX = "0123456789ABCDEF"

/** Percent-encodes this text (UTF-8) so it is safe as a single URL query value. */
internal fun String.encodeUrlComponent(): String = buildString {
    for (byte in this@encodeUrlComponent.encodeToByteArray()) {
        val code = byte.toInt() and 0xFF
        val char = code.toChar()
        if (code < 0x80 && (char in 'a'..'z' || char in 'A'..'Z' || char in '0'..'9' || char in UNRESERVED)) {
            append(char)
        } else {
            append('%')
            append(HEX[code shr 4])
            append(HEX[code and 0x0F])
        }
    }
}
