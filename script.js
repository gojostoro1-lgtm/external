/**
 * تطبيق "أثر" - تحويل المشاعر إلى حسنات
 * كود منظم ومحسّن الأداء
 */

// ============================================================================
// قاعدة البيانات والتهيئة
// ============================================================================

/**
 * بيانات المشاعر مع الآيات والتحديات المقابلة
 */
const EMOTIONS_DATA = Object.freeze([
  {
    id: 'sad',
    emotion: "حزين",
    emoji: "😢",
    verse: "وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ وَلَا تَحْزَنْ عَلَيْهِمْ وَلَا تَكُ فِي ضَيْقٍ مِمَّا يَمْكُرُونَ",
    source: "سورة النحل - الآية 127",
    challenge: "تصدق على محتاج، أو ادعو لأخيك المسلم بظهر الغيب، أو قم بزيارة مريض.",
    encouragement: "الصبر على البلاء يرفع الدرجات ويحط السيئات"
  },
  {
    id: 'happy',
    emotion: "سعيد",
    emoji: "😊",
    verse: "قُلْ بِفَضْلِ اللَّهِ وَبِرَحْمَتِهِ فَبِذَلِكَ فَلْيَفْرَحُوا هُوَ خَيْرٌ مِمَّا يَجْمَعُونَ",
    source: "سورة يونس - الآية 58",
    challenge: "اشكر الله على نعمته، وشارك فرحتك مع الآخرين بزيارة قريب أو إطعام محتاج.",
    encouragement: "الشكر يزيد النعم ويثبتها"
  },
  {
    id: 'angry',
    emotion: "غاضب",
    emoji: "😠",
    verse: "وَإِذَا مَا غَضِبُوا هُمْ يَغْفِرُونَ",
    source: "سورة الشورى - الآية 37",
    challenge: "توضأ وصل ركعتين، أو اخرج للمشي حتى يهدأ غضبك، أو تصدق ولو بقليل.",
    encouragement: "كظم الغيظ من أسباب رضا الله ودخول الجنة"
  },
  {
    id: 'stressed',
    emotion: "متوتر",
    emoji: "😰",
    verse: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    source: "سورة الرعد - الآية 28",
    challenge: "أدِ صلاة الضحى أو الاستخارة، أو اقرأ أذكار الصباح والمساء، أو تصدق تبرأ من الهم.",
    encouragement: "التوكل على الله يذهب الهم والغم"
  },
  {
    id: 'grateful',
    emotion: "شاكر",
    emoji: "🙏",
    verse: "لَئِنْ شَكَرْتُمْ لَأَزِيدَنَّكُمْ",
    source: "سورة إبراهيم - الآية 7",
    challenge: "صلّ ركعتي شكر، أو زد في صدقتك اليوم، أو اكتب قائمة بنعم الله عليك.",
    encouragement: "الشاكرون قليل، فكن منهم"
  },
  {
    id: 'lonely',
    emotion: "وحيد",
    emoji: "😔",
    verse: "وَاصْبِرْ نَفْسَكَ مَعَ الَّذِينَ يَدْعُونَ رَبَّهُمْ بِالْغَدَاةِ وَالْعَشِيِّ يُرِيدُونَ وَجْهَهُ",
    source: "سورة الكهف - الآية 28",
    challenge: "اتصل بأقربائك، أو زُر مسجدًا لصلاة الجماعة، أو تطوع في عمل خيري.",
    encouragement: "الله معك أينما كنت، وهو أقرب إليك من حبل الوريد"
  },
  {
    id: 'optimistic',
    emotion: "متفائل",
    emoji: "😄",
    verse: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا * إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    source: "سورة الشرح - الآية 5-6",
    challenge: "ساعد شخصًا يمر بظروف صعبة، أو ادع لأخيك بالفرج، أو تصدق بنية تفريج الكرب.",
    encouragement: "تفاءلوا بالخير تجدوه"
  },
  {
    id: 'depressed',
    emotion: "مكتئب",
    emoji: "😞",
    verse: "وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَى",
    source: "سورة الضحى - الآية 5",
    challenge: "أدِ صلاة الليل، أو اقرأ سورة البقرة على دفعات، أو اعمل خيرًا بسرية تامة.",
    encouragement: "لا تيأس من رحمة الله، فإن الله يغفر الذنوب جميعًا"
  },
  {
    id: 'afraid',
    emotion: "خائف",
    emoji: "😨",
    verse: "أَلَيْسَ اللَّهُ بِكَافٍ عَبْدَهُ وَيُخَوِّفُونَكَ بِالَّذِينَ مِنْ دُونِهِ",
    source: "سورة الزمر - الآية 36",
    challenge: "أكثر من الاستغفار، أو اقرأ آية الكرسي والمعوذات، أو تصدق تبرأ من الخوف.",
    encouragement: "حسبنا الله ونعم الوكيل"
  },
  {
    id: 'upset',
    emotion: "مستاء",
    emoji: "😤",
    verse: "عَسَى أَنْ تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَكُمْ",
    source: "سورة البقرة - الآية 216",
    challenge: "أدِ ركعتي الحاجة، أو تصدق على من لا تحب، أو اصفح عن مسيء.",
    encouragement: "رب ضارة نافعة"
  },
  {
    id: 'thankful',
    emotion: "ممتن",
    emoji: "🤗",
    verse: "وَإِنْ تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا",
    source: "سورة إبراهيم - الآية 34",
    challenge: "ساعد ثلاثة محتاجين اليوم، أو اكتب رسالة شكر لشخص أسدى لك معروفًا.",
    encouragement: "المنعم يحب الشاكرين"
  },
  {
    id: 'exhausted',
    emotion: "مرهق",
    emoji: "😫",
    verse: "وَجَعَلْنَا نَوْمَكُمْ سُبَاتًا * وَجَعَلْنَا اللَّيْلَ لِبَاسًا",
    source: "سورة النبأ - الآية 9-10",
    challenge: "أدِ صلاة الوتر قبل النوم، أو اقرأ أذكار النوم، أو تصدق ولو بتسبيحة.",
    encouragement: "الله لا يكلِّف نفسًا إلا وسعها"
  }
]);

/**
 * رسائل تشجيعية إضافية
 */
const ENCOURAGEMENTS = Object.freeze([
  "إن الله مع الصابرين",
  "من توكل على الله فهو حسبه",
  "ما خاب من استخار ولا ندم من استشار",
  "اللهم لا سهل إلا ما جعلته سهلاً",
  "إن بعد العسر يسرًا",
  "اصبر على ما أصابك إن ذلك من عزم الأمور",
  "ربنا لا تؤاخذنا إن نسينا أو أخطأنا",
  "حسبي الله ونعم الوكيل",
  "لا تحزن إن الله معنا",
  "يا مقلب القلوب ثبت قلبي على دينك"
]);

/**
 * تحديات بديلة
 */
const ALTERNATIVE_CHALLENGES = Object.freeze([
  "صلّ ركعتين بنية تفريج الهم",
  "تصدق ولو بدرهم",
  "ادعو لأخيك المسلم بظهر الغيب",
  "اقرأ سورة الكهف يوم الجمعة",
  "أطعم مسكينًا",
  "صلّ على النبي ﷺ مئة مرة",
  "اقرأ القرآن ولو صفحة واحدة",
  "سامح من أخطأ في حقك",
  "زر قريبًا أو صديقًا",
  "أدِ صلاة الضحى ركعتين"
]);

/**
 * ألوان البادجات لكل شعور
 */
const EMOTION_COLORS = Object.freeze({
  'حزين': '#4a6fa5',
  'سعيد': '#0a5c36',
  'غاضب': '#c53030',
  'متوتر': '#805ad5',
  'شاكر': '#2a9d8f',
  'وحيد': '#6d6875',
  'متفائل': '#e9c46a',
  'مكتئب': '#5d737e',
  'خائف': '#8b5a2b',
  'مستاء': '#bc6c25',
  'ممتن': '#2a9d8f',
  'مرهق': '#6d6875'
});

// ============================================================================
// فئة التطبيق الرئيسية
// ============================================================================

class AtharApp {
  constructor() {
    this.initElements();
    this.initState();
    this.bindEvents();
    this.renderEmotions();
  }
  
  /**
   * تهيئة عناصر DOM
   */
  initElements() {
    this.elements = {
      emotionsGrid: document.getElementById('emotions-grid'),
      resultSection: document.getElementById('result-section'),
      closeResultBtn: document.getElementById('close-result'),
      selectedEmotionBadge: document.getElementById('selected-emotion-badge'),
      selectedEmotion: document.getElementById('selected-emotion'),
      verseText: document.getElementById('verse-text'),
      verseSource: document.getElementById('verse-source'),
      challengeText: document.getElementById('challenge-text'),
      encouragementText: document.getElementById('encouragement-text'),
      completeChallengeBtn: document.getElementById('complete-challenge'),
      newChallengeBtn: document.getElementById('new-challenge'),
      counterElement: document.getElementById('counter'),
      container: document.querySelector('.container')
    };
  }
  
  /**
   * تهيئة حالة التطبيق
   */
  initState() {
    this.currentEmotion = null;
    this.goodDeedsCount = parseInt(localStorage.getItem('atharGoodDeeds') || '0', 10);
    this.updateCounter();
  }
  
  /**
   * ربط الأحداث
   */
  bindEvents() {
    // إغلاق النتيجة
    this.elements.closeResultBtn.addEventListener('click', () => this.hideResult());
    
    // إكمال التحدي
    this.elements.completeChallengeBtn.addEventListener('click', () => this.completeChallenge());
    
    // تحدّي جديد
    this.elements.newChallengeBtn.addEventListener('click', () => this.generateNewChallenge());
    
    // إغلاق النتيجة بالضغط على ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.elements.resultSection.style.display === 'block') {
        this.hideResult();
      }
    });
    
    // إغلاق النتيجة بالضغط خارجها
    document.addEventListener('click', (e) => {
      if (this.elements.resultSection.style.display === 'block' && 
          !this.elements.resultSection.contains(e.target) &&
          !Array.from(document.querySelectorAll('.emotion-btn')).some(btn => btn.contains(e.target))) {
        this.hideResult();
      }
    });
  }
  
  /**
   * عرض أزرار المشاعر
   */
  renderEmotions() {
    this.elements.emotionsGrid.innerHTML = '';
    
    EMOTIONS_DATA.forEach(emotion => {
      const emotionBtn = document.createElement('button');
      emotionBtn.className = 'emotion-btn';
      emotionBtn.setAttribute('aria-label', `اختيار شعور ${emotion.emotion}`);
      emotionBtn.setAttribute('data-emotion-id', emotion.id);
      emotionBtn.innerHTML = `
        <div class="emotion-icon" aria-hidden="true">${emotion.emoji}</div>
        <div class="emotion-name">${emotion.emotion}</div>
      `;
      
      // إضافة تأثيرات تفاعلية
      this.addButtonEffects(emotionBtn);
      
      // حدث النقر
      emotionBtn.addEventListener('click', () => this.showResult(emotion));
      
      // حدث الضغط على Enter أو Space
      emotionBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.showResult(emotion);
        }
      });
      
      this.elements.emotionsGrid.appendChild(emotionBtn);
    });
  }
  
  /**
   * إضافة تأثيرات تفاعلية للأزرار
   */
  addButtonEffects(button) {
    button.addEventListener('mousedown', () => {
      button.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('mouseup', () => {
      button.style.transform = '';
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = '';
    });
    
    button.addEventListener('focus', () => {
      button.style.zIndex = '10';
    });
    
    button.addEventListener('blur', () => {
      button.style.zIndex = '';
    });
  }
  
  /**
   * عرض نتيجة المشاعر المختارة
   */
  showResult(emotionData) {
    this.currentEmotion = emotionData;
    
    // تحديث واجهة النتيجة
    this.elements.selectedEmotion.textContent = emotionData.emotion;
    this.elements.verseText.textContent = `"${emotionData.verse}"`;
    this.elements.verseSource.textContent = emotionData.source;
    this.elements.challengeText.textContent = emotionData.challenge;
    this.elements.encouragementText.textContent = `"${emotionData.encouragement}"`;
    
    // تحديث لون البادجة
    this.updateEmotionBadgeColor(emotionData.emotion);
    
    // عرض قسم النتائج
    this.elements.resultSection.style.display = 'block';
    
    // التركيز على زر الإغلاق للوصولية
    setTimeout(() => {
      this.elements.closeResultBtn.focus();
    }, 100);
    
    // التمرير للنظر
    this.elements.resultSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'nearest'
    });
    
    // تتبع الحدث (يمكن استخدامه مع Google Analytics)
    this.trackEvent('emotion_selected', emotionData.emotion);
  }
  
  /**
   * إخفاء قسم النتائج
   */
  hideResult() {
    this.elements.resultSection.style.display = 'none';
    
    // إعادة التركيز على أول زر مشاعر للوصولية
    const firstEmotionBtn = document.querySelector('.emotion-btn');
    if (firstEmotionBtn) {
      firstEmotionBtn.focus();
    }
  }
  
  /**
   * تحديث لون بادجة المشاعر
   */
  updateEmotionBadgeColor(emotion) {
    const color = EMOTION_COLORS[emotion] || '#0a5c36';
    this.elements.selectedEmotionBadge.style.background = 
      `linear-gradient(135deg, ${color}, ${color}99)`;
  }
  
  /**
   * إكمال التحدي وزيادة العداد
   */
  completeChallenge() {
    // زيادة العداد
    this.goodDeedsCount++;
    this.updateCounter();
    
    // حفظ في LocalStorage
    localStorage.setItem('atharGoodDeeds', this.goodDeedsCount.toString());
    
    // عرض تنبيه
    this.showAlert('مبارك! تم إضافة حسنة جديدة إلى رصيدك 🎉');
    
    // إخفاء النتيجة
    this.hideResult();
    
    // تتبع الحدث
    this.trackEvent('challenge_completed', this.currentEmotion?.emotion);
  }
  
  /**
   * تحديث عداد الحسنات
   */
  updateCounter() {
    this.elements.counterElement.textContent = this.goodDeedsCount;
    
    // تأثير عند التحديث
    this.elements.counterElement.style.transform = 'scale(1.1)';
    setTimeout(() => {
      this.elements.counterElement.style.transform = '';
    }, 300);
  }
  
  /**
   * توليد تحدّي جديد
   */
  generateNewChallenge() {
    if (!this.currentEmotion) return;
    
    // توليد تحدي جديد مختلف قليلاً
    const newChallenge = this.getAlternativeChallenge(this.currentEmotion.challenge);
    this.elements.challengeText.textContent = newChallenge;
    
    // رسالة تشجيعية جديدة
    const newEncouragement = this.getRandomEncouragement();
    this.elements.encouragementText.textContent = `"${newEncouragement}"`;
    
    // تأثير بسيط
    this.elements.challengeText.style.opacity = '0.7';
    setTimeout(() => {
      this.elements.challengeText.style.opacity = '1';
    }, 300);
    
    // تتبع الحدث
    this.trackEvent('new_challenge_requested', this.currentEmotion.emotion);
  }
  
  /**
   * الحصول على تحدي بديل
   */
  getAlternativeChallenge(baseChallenge) {
    const randomIndex = Math.floor(Math.random() * ALTERNATIVE_CHALLENGES.length);
    return Math.random() > 0.5 ? ALTERNATIVE_CHALLENGES[randomIndex] : baseChallenge;
  }
  
  /**
   * الحصول على رسالة تشجيعية عشوائية
   */
  getRandomEncouragement() {
    const randomIndex = Math.floor(Math.random() * ENCOURAGEMENTS.length);
    return ENCOURAGEMENTS[randomIndex];
  }
  
  /**
   * عرض تنبيه مخصص
   */
  showAlert(message) {
    // إزالة التنبيهات القديمة
    const oldAlerts = document.querySelectorAll('.custom-alert');
    oldAlerts.forEach(alert => alert.remove());
    
    // إنشاء التنبيه الجديد
    const alertEl = document.createElement('div');
    alertEl.className = 'custom-alert';
    alertEl.setAttribute('role', 'alert');
    alertEl.innerHTML = `
      <i class="fas fa-check-circle"></i>
      <span>${message}</span>
    `;
    
    // إضافة للصفحة
    document.body.appendChild(alertEl);
    
    // إزالة بعد 3 ثوانٍ
    setTimeout(() => {
      if (alertEl.parentNode) {
        alertEl.remove();
      }
    }, 3000);
  }
  
  /**
   * تتبع الأحداث (لأغراض التحليلات)
   */
  trackEvent(action, label) {
    // يمكن دمج هذا مع Google Analytics أو أي نظام تحليلات
    console.log(`Event: ${action}, Label: ${label}, Count: ${this.goodDeedsCount}`);
    
    // مثال بسيط لحفظ الإحصائيات
    const stats = JSON.parse(localStorage.getItem('atharStats') || '{}');
    stats[action] = (stats[action] || 0) + 1;
    stats[`${action}_${label}`] = (stats[`${action}_${label}`] || 0) + 1;
    localStorage.setItem('atharStats', JSON.stringify(stats));
  }
}

// ============================================================================
// تهيئة التطبيق عند تحميل الصفحة
// ============================================================================

document.addEventListener('DOMContentLoaded', () => {
  try {
    // إنشاء نسخة من التطبيق
    window.atharApp = new AtharApp();
    
    // إضافة فئة التحميل للجسم ثم إزالتها
    document.body.classList.add('loading');
    setTimeout(() => {
      document.body.classList.remove('loading');
    }, 500);
    
    // تسجيل تحميل الصفحة
    console.log('✅ تطبيق "أثر" تم تحميله بنجاح');
  } catch (error) {
    console.error('❌ خطأ في تحميل تطبيق "أثر":', error);
    
    // عرض رسالة خطأ للمستخدم
    const errorMsg = document.createElement('div');
    errorMsg.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #c53030;
      color: white;
      padding: 16px 24px;
      border-radius: 12px;
      z-index: 9999;
      max-width: 90%;
      text-align: center;
      box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    `;
    errorMsg.textContent = 'عذراً، حدث خطأ في تحميل التطبيق. يرجى تحديث الصفحة.';
    document.body.appendChild(errorMsg);
  }
});

// ============================================================================
// دعم Service Worker (لتحسين الأداء وتجربة التثبيت)
// ============================================================================

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/service-worker.js').catch(error => {
      console.log('Service Worker registration failed:', error);
    });
  });
}