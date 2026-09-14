package com.tregz.tremenz.ui.component

import android.animation.ValueAnimator
import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.Rect
import android.graphics.Typeface
import android.os.Build
import android.text.Layout
import android.text.StaticLayout
import android.text.TextPaint
import android.util.AttributeSet
import android.util.TypedValue
import android.view.View
import android.view.animation.Interpolator
import androidx.core.content.withStyledAttributes
import androidx.core.graphics.createBitmap
import androidx.core.graphics.withRotation
import com.tregz.tremenz.R
import com.tregz.tremenz.io.build.BuildUtil
import kotlin.math.ceil
import kotlin.math.pow
import kotlin.math.sin

/**
 * Progress text animation with spotlight effect.
 * Adapted from Alexander Kolpakov's spotlight loading animation.
 */
class LoadingView @JvmOverloads constructor(
    context: Context,
    attrs: AttributeSet? = null,
    defStyleAttr: Int = 0
) : View(context, attrs, defStyleAttr) {

    private lateinit var text: String
    private var textBitmap: Bitmap? = null
    private lateinit var textLayout: StaticLayout
    private val textPaint = TextPaint(Paint.ANTI_ALIAS_FLAG)
    private var letterWidth = 0
    private val lightPaint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val lightPath = Path()
    private var lightPivotX = 0f
    private var lightPivotY = 0f

    private var angle = 0f
        set(value) {
            field = value
            postInvalidateOnAnimation()
            invalidate()
        }

    private val animator: ValueAnimator = ValueAnimator.ofFloat(0f, 1f).apply {
        addUpdateListener { angle = FULL_CIRCLE * (it.animatedValue as Float) }
        interpolator = AnimatorInterpolator(INTERPOLATOR_FACTOR)
        repeatMode = ValueAnimator.RESTART
        repeatCount = ValueAnimator.INFINITE
        duration = ANIMATION_DURATION
    }

    init {
        retrieveAttributes(attrs, defStyleAttr)
        setLayerType(LAYER_TYPE_SOFTWARE, null)
    }

    private fun retrieveAttributes(attrs: AttributeSet?, defStyleAttr: Int) {
        val styleable = R.styleable.AnimLoading
        val style = R.style.LightProgress
        context.withStyledAttributes(attrs, styleable, defStyleAttr, style) {
            text = getString(R.styleable.AnimLoading_android_text) ?: context.getString(R.string.loading)

            textPaint.apply {
                color = getColor(R.styleable.AnimLoading_android_textColor, 0xFF484848.toInt())
                textSize = getDimension(
                    R.styleable.AnimLoading_android_textSize,
                    TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_SP, 56f, resources.displayMetrics)
                )
                typeface = Typeface.create(Typeface.DEFAULT, Typeface.BOLD)
                xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_ATOP)
            }

            textLayout = createLayout(text)
            lightPaint.color = getColor(R.styleable.AnimLoading_light_color, Color.WHITE)
        }
    }

    private fun textToBitmap(text: String): Bitmap {
        val baseline = -textPaint.ascent()
        val bmpWidth = if (width > 0) width else textLayout.width.coerceAtLeast(1)
        val bmpHeight = if (height > 0) height else textLayout.height.coerceAtLeast(1)
        val bitmap = createBitmap(bmpWidth, bmpHeight)
        val canvas = Canvas(bitmap)
        canvas.drawText(text, 0f, baseline, textPaint)
        return bitmap
    }

    override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
        val w = textLayout.width
        val h = textLayout.height
        setMeasuredDimension(w, h)
    }

    override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
        super.onSizeChanged(w, h, oldw, oldh)
        if (w > 0 && h > 0) {
            initLight()
            textBitmap = textToBitmap(text)
        }
    }

    private fun initLight() {
        val textBounds = Rect()
        val iPos = text.indexOf(LIGHT_LETTER)
        if (iPos == -1) {
            lightPivotX = width / 2f
            lightPivotY = 0f
            textPaint.getTextBounds(text, 0, text.length, textBounds)
        } else {
            val textWithLetter = text.substring(0, iPos + 1)
            val textBeforeLetter = text.substring(0, iPos)

            val layoutWithLetter = createLayout(textWithLetter)
            val widthWithLetter = layoutWithLetter.width

            val layoutWithoutLetter = createLayout(textBeforeLetter)
            val widthWithoutLetter = layoutWithoutLetter.width

            textPaint.getTextBounds(LIGHT_LETTER, 0, 1, textBounds)
            letterWidth = textBounds.width()

            textPaint.getTextBounds(text, 0, text.length, textBounds)
            val letterWidthWithIndent = widthWithLetter - widthWithoutLetter
            lightPivotX = widthWithLetter - letterWidthWithIndent / 2f
            lightPivotY = ((textPaint.ascent() * -1) - textBounds.height()) + letterWidth / 2f
        }

        val topY = textPaint.ascent() * -1 - textBounds.height()
        lightPath.reset()
        lightPath.moveTo(lightPivotX - letterWidth / 2f, topY)
        lightPath.moveTo(lightPivotX + letterWidth / 2f, topY)
        lightPath.lineTo(lightPivotX + width / 2f, width.toFloat())
        lightPath.lineTo(lightPivotX - width / 2f, width.toFloat())
        lightPath.lineTo(lightPivotX - letterWidth / 2f, topY)
        lightPath.close()
    }

    override fun onDraw(canvas: Canvas) {
        if (!animator.isRunning) {
            on()
        }
        if (textBitmap == null && width > 0 && height > 0) {
            initLight()
            textBitmap = textToBitmap(text)
        }
        textBitmap?.let { bitmap ->
            canvas.withRotation(angle, lightPivotX, lightPivotY) { drawPath(lightPath, lightPaint) }
            canvas.drawBitmap(bitmap, 0f, 0f, textPaint)
        }
    }

    private fun createLayout(text: String): StaticLayout {
        val w = ceil(textPaint.measureText(text)).toInt().coerceAtLeast(1)
        return if (BuildUtil.getSdkVersion() >= Build.VERSION_CODES.M) {
            StaticLayout.Builder.obtain(
                text,
                0,
                text.length,
                textPaint,
                w
            ).build()
        } else @Suppress("deprecation") {
            StaticLayout(
                text,
                textPaint,
                w,
                Layout.Alignment.ALIGN_CENTER,
                1f,
                0f,
                true
            )
        }
    }

    override fun onAttachedToWindow() {
        super.onAttachedToWindow()
        on()
    }

    override fun onDetachedFromWindow() {
        off()
        super.onDetachedFromWindow()
    }

    /** Start the light animation. */
    fun on() {
        if (!animator.isStarted) {
            animator.start()
        }
    }

    /** Stop the light animation. */
    fun off() {
        if (animator.isStarted) {
            animator.cancel()
        }
        angle = 0f
    }

    class AnimatorInterpolator(private var f: Float) : Interpolator {
        override fun getInterpolation(input: Float): Float =
            (2.0.pow(-6.5 * input) * sin(2 * Math.PI * (input - f / 4) / f) + 1).toFloat()
    }

    companion object {
        private const val ANIMATION_DURATION = 1800L
        private const val INTERPOLATOR_FACTOR = 0.6f
        private const val FULL_CIRCLE = 360f
        private const val LIGHT_LETTER = "i"
    }
}
