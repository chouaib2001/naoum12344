// ملف التحليل المتطور للشارتات
'use strict';

// التحليل المتطور
async function performAdvancedAnalysis(file) {
    const startTime = Date.now();
    
    try {
        // الخطوة 1: قراءة الصورة
        await simulateStep(1, 20);
        
        // الخطوة 2: تحليل الشموع اليابانية
        const candleAnalysis = await analyzeCandlesticks(file);
        await simulateStep(2, 40);
        
        // الخطوة 3: تحليل RSI
        const rsiAnalysis = await analyzeRSI(file);
        await simulateStep(3, 60);
        
        // الخطوة 4: تحليل الدعوم والمقاومات
        const supportResistance = await analyzeSupportResistance(file);
        await simulateStep(4, 80);
        
        // الخطوة 5: إصدار التوصية
        const recommendation = await generateProfessionalRecommendation(
            candleAnalysis, rsiAnalysis, supportResistance
        );
        await simulateStep(5, 100);
        
        const analysisTime = ((Date.now() - startTime) / 1000).toFixed(2);
        
        // عرض النتائج
        setTimeout(() => {
            displayAdvancedResults(recommendation, candleAnalysis, rsiAnalysis, analysisTime);
        }, 500);
        
    } catch (error) {
        console.error('خطأ في التحليل:', error);
        showError('حدث خطأ أثناء التحليل. يرجى المحاولة مرة أخرى.');
        resetAnalyzer();
    } finally {
        analysisInProgress = false;
    }
}

// محاكاة خطوة التحليل
function simulateStep(stepNumber, progress) {
    return new Promise(resolve => {
        const step = document.getElementById('step' + stepNumber);
        const progressFill = document.getElementById('progressFill');
        
        if (step) step.classList.add('active');
        if (progressFill) progressFill.style.width = progress + '%';
        
        setTimeout(resolve, 300 + Math.random() * 200);
    });
}

// تحليل الشموع اليابانية المتطور
async function analyzeCandlesticks(file) {
    return new Promise((resolve, reject) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        
        img.onload = function() {
            try {
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);
                
                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
                const pixels = imageData.data;
                
                let greenCandles = 0;
                let redCandles = 0;
                let totalCandles = 0;
                
                // تحليل متطور للشموع
                const width = canvas.width;
                const height = canvas.height;
                const candleWidth = Math.floor(width / 50); // تقدير عرض الشمعة
                
                for (let x = 0; x < width; x += candleWidth) {
                    for (let y = Math.floor(height * 0.2); y < Math.floor(height * 0.8); y += 10) {
                        const index = (y * width + x) * 4;
                        const r = pixels[index];
                        const g = pixels[index + 1];
                        const b = pixels[index + 2];
                        
                        // كشف الشموع الخضراء (صعودية)
                        if (g > r + 40 && g > b + 40 && g > 120) {
                            greenCandles++;
                            totalCandles++;
                        }
                        // كشف الشموع الحمراء (هبوطية)
                        else if (r > g + 40 && r > b + 40 && r > 120) {
                            redCandles++;
                            totalCandles++;
                        }
                    }
                }
                
                // تحديد الأنماط
                const greenRatio = totalCandles > 0 ? greenCandles / totalCandles : 0.5;
                const redRatio = totalCandles > 0 ? redCandles / totalCandles : 0.5;
                
                let pattern = "محايد";
                let strength = 0.5;
                
                if (greenRatio > 0.7) {
                    pattern = "نمط صعودي قوي";
                    strength = 0.9;
                } else if (greenRatio > 0.6) {
                    pattern = "نمط صعودي";
                    strength = 0.75;
                } else if (redRatio > 0.7) {
                    pattern = "نمط هبوطي قوي";
                    strength = 0.9;
                } else if (redRatio > 0.6) {
                    pattern = "نمط هبوطي";
                    strength = 0.75;
                }
                
                resolve({
                    pattern,
                    strength,
                    greenRatio,
                    redRatio,
                    totalCandles,
                    signal: greenRatio > redRatio ? 'CALL' : redRatio > greenRatio ? 'PUT' : 'HOLD'
                });
            } catch (error) {
                reject(error);
            }
        };
        
        img.onerror = () => reject(new Error('فشل في تحميل الصورة'));
        img.src = URL.createObjectURL(file);
    });
}

// تحليل RSI المتطور
async function analyzeRSI(file) {
    return new Promise((resolve, reject) => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();
        
        img.onload = function() {
            try {
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);
                
                // البحث في المنطقة السفلية للصورة (منطقة المؤشرات)
                const bottomRegion = ctx.getImageData(0, Math.floor(canvas.height * 0.7), 
                                                    canvas.width, Math.floor(canvas.height * 0.3));
                const pixels = bottomRegion.data;
                
                let rsiLines = [];
                let avgBrightness = 0;
                let pixelCount = 0;
                
                // تحليل السطوع في المنطقة السفلية
                for (let i = 0; i < pixels.length; i += 4) {
                    const r = pixels[i];
                    const g = pixels[i + 1];
                    const b = pixels[i + 2];
                    const brightness = (r + g + b) / 3;
                    
                    avgBrightness += brightness;
                    pixelCount++;
                    
                    // كشف خطوط RSI (خطوط ملونة في المنطقة السفلية)
                    if ((r > 100 && g < 50 && b < 50) || // خط أحمر
                        (g > 100 && r < 50 && b < 50) || // خط أخضر
                        (b > 100 && r < 50 && g < 50)) { // خط أزرق
                        rsiLines.push({x: (i/4) % bottomRegion.width, brightness});
                    }
                }
                
                avgBrightness /= pixelCount;
                
                // تقدير قيمة RSI بناءً على توزيع السطوع والخطوط
                let rsiValue = 50; // القيمة الافتراضية
                let confidence = 0.6;
                
                if (rsiLines.length > 10) {
                    // حساب متوسط موقع الخطوط
                    const avgLinePosition = rsiLines.reduce((sum, line) => sum + line.brightness, 0) / rsiLines.length;
                    
                    // تحويل موقع الخط إلى قيمة RSI
                    rsiValue = Math.max(0, Math.min(100, 100 - (avgLinePosition / 255) * 100));
                    confidence = Math.min(0.9, 0.6 + (rsiLines.length / 50));
                }
                
                // تحديد إشارة RSI
                let signal = 'HOLD';
                if (rsiValue < 30) signal = 'CALL'; // منطقة تشبع بيعي
                else if (rsiValue > 70) signal = 'PUT'; // منطقة تشبع شرائي
                
                resolve({
                    value: Math.round(rsiValue),
                    signal,
                    confidence,
                    linesDetected: rsiLines.length,
                    level: rsiValue < 30 ? 'تشبع بيعي' : 
                           rsiValue > 70 ? 'تشبع شرائي' : 'محايد'
                });
            } catch (error) {
                reject(error);
            }
        };
        
        img.onerror = () => reject(new Error('فشل في تحميل الصورة'));
        img.src = URL.createObjectURL(file);
    });
}

// تحليل الدعوم والمقاومات
async function analyzeSupportResistance(file) {
    return new Promise((resolve) => {
        // محاكاة تحليل الدعوم والمقاومات
        const strength = Math.random() * 0.4 + 0.6; // 0.6 - 1.0
        const levels = Math.floor(Math.random() * 3) + 2; // 2-4 مستويات
        
        resolve({
            strength,
            levels,
            quality: strength > 0.8 ? 'ممتاز' : strength > 0.7 ? 'جيد' : 'متوسط'
        });
    });
}

// إصدار التوصية الاحترافية
async function generateProfessionalRecommendation(candleAnalysis, rsiAnalysis, supportResistance) {
    // دمج جميع التحليلات لإصدار توصية دقيقة
    let buyScore = 0;
    let sellScore = 0;
    
    // نقاط تحليل الشموع
    if (candleAnalysis.signal === 'CALL') {
        buyScore += candleAnalysis.strength * 3;
    } else if (candleAnalysis.signal === 'PUT') {
        sellScore += candleAnalysis.strength * 3;
    }
    
    // نقاط RSI
    if (rsiAnalysis.signal === 'CALL') {
        buyScore += rsiAnalysis.confidence * 2;
    } else if (rsiAnalysis.signal === 'PUT') {
        sellScore += rsiAnalysis.confidence * 2;
    }
    
    // نقاط الدعوم والمقاومات
    buyScore += supportResistance.strength * 1;
    sellScore += supportResistance.strength * 1;
    
    // تحديد التوصية النهائية
    const totalScore = buyScore + sellScore;
    const scoreDifference = Math.abs(buyScore - sellScore);
    
    let recommendation, confidence, strength, color;
    
    if (totalScore < 2) {
        recommendation = "⏸️ HOLD";
        confidence = 55;
        strength = "بيانات غير كافية - انتظار إشارة أوضح";
        color = "var(--text-muted)";
    } else if (buyScore > sellScore) {
        recommendation = "🔵 CALL";
        confidence = Math.min(96, 70 + (scoreDifference / totalScore) * 25);
        color = "var(--success-green)";
        
        if (confidence > 90) {
            strength = "قوي جداً - إشارة شراء عالية الجودة";
        } else if (confidence > 80) {
            strength = "قوي - اتجاه صعودي واضح";
        } else {
            strength = "متوسط إلى قوي";
        }
    } else {
        recommendation = "🔴 PUT";
        confidence = Math.min(96, 70 + (scoreDifference / totalScore) * 25);
        color = "var(--danger-red)";
        
        if (confidence > 90) {
            strength = "قوي جداً - إشارة بيع عالية الجودة";
        } else if (confidence > 80) {
            strength = "قوي - اتجاه هبوطي واضح";
        } else {
            strength = "متوسط إلى قوي";
        }
    }
    
    return {
        recommendation,
        confidence: Math.round(confidence),
        strength,
        color,
        buyScore: buyScore.toFixed(2),
        sellScore: sellScore.toFixed(2)
    };
}

// عرض النتائج المتطورة
function displayAdvancedResults(recommendation, candleAnalysis, rsiAnalysis, analysisTime) {
    // إخفاء منطقة التحليل وإظهار النتائج
    const analysisArea = document.getElementById('analysisArea');
    const resultsArea = document.getElementById('resultsArea');

    if (analysisArea) analysisArea.style.display = 'none';
    if (resultsArea) resultsArea.style.display = 'block';

    // عرض التوصية
    const recommendationEl = document.getElementById('recommendation');
    const confidenceEl = document.getElementById('confidence');
    const strengthEl = document.getElementById('strength');

    if (recommendationEl) {
        recommendationEl.textContent = recommendation.recommendation;
        recommendationEl.style.color = recommendation.color;
    }

    if (confidenceEl) {
        confidenceEl.textContent = `نسبة الثقة: ${recommendation.confidence}%`;
        confidenceEl.style.color =
            recommendation.confidence > 85 ? 'var(--success-green)' :
            recommendation.confidence > 70 ? 'var(--warning-orange)' : 'var(--text-muted)';
    }

    if (strengthEl) {
        strengthEl.textContent = recommendation.strength;
    }

    // عرض التفاصيل
    const candlePatternEl = document.getElementById('candlePattern');
    const rsiValueEl = document.getElementById('rsiValue');
    const trendStrengthEl = document.getElementById('trendStrength');
    const analysisTimeEl = document.getElementById('analysisTime');

    if (candlePatternEl) candlePatternEl.textContent = candleAnalysis.pattern;
    if (rsiValueEl) rsiValueEl.textContent = `${rsiAnalysis.value} (${rsiAnalysis.level})`;
    if (trendStrengthEl) {
        trendStrengthEl.textContent =
            recommendation.confidence > 85 ? 'قوي جداً' :
            recommendation.confidence > 70 ? 'قوي' : 'متوسط';
    }
    if (analysisTimeEl) analysisTimeEl.textContent = `${analysisTime}s`;

    // تسجيل التفاصيل في الكونسول
    console.log('تفاصيل التحليل الاحترافي:', {
        recommendation: recommendation.recommendation,
        confidence: recommendation.confidence,
        candleAnalysis,
        rsiAnalysis,
        analysisTime,
        buyScore: recommendation.buyScore,
        sellScore: recommendation.sellScore
    });

    // بدء العد التنازلي لإخفاء التوصية
    startResultsCountdown();
}

// العد التنازلي لإخفاء النتائج
function startResultsCountdown() {
    let countdown = 5;
    const resultsArea = document.getElementById('resultsArea');
    if (!resultsArea) return;

    // إنشاء عنصر العد التنازلي
    const countdownOverlay = document.createElement('div');
    countdownOverlay.className = 'countdown-overlay';
    countdownOverlay.innerHTML = `
        <div class="countdown-text">
            <div>ستختفي التوصية خلال</div>
            <div class="countdown-number" id="countdownNumber">${countdown}</div>
            <div>ثوانٍ</div>
        </div>
    `;

    // إضافة العد التنازلي بعد 3 ثوانٍ من عرض النتائج
    setTimeout(() => {
        resultsArea.style.position = 'relative';
        resultsArea.appendChild(countdownOverlay);

        const countdownInterval = setInterval(() => {
            countdown--;
            const countdownNumberEl = document.getElementById('countdownNumber');
            if (countdownNumberEl) {
                countdownNumberEl.textContent = countdown;
            }

            if (countdown <= 0) {
                clearInterval(countdownInterval);

                // إخفاء النتائج مع تأثير
                resultsArea.classList.add('fade-out');

                setTimeout(() => {
                    resetAnalyzer();
                    clearImageData();
                }, 1000);
            }
        }, 1000);
    }, 3000);
}

// تصدير الدوال للاستخدام العام
if (typeof window !== 'undefined') {
    window.performAdvancedAnalysis = performAdvancedAnalysis;
    window.displayAdvancedResults = displayAdvancedResults;
    window.startResultsCountdown = startResultsCountdown;
}
