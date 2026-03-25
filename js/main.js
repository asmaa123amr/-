/**
 * منصة الدعم الشامل - جافاسكريبت إمكانية الوصول
 * نسخة متكاملة مع جميع الميزات
 */

'use strict';

// انتظار تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function() {
    
    // ========== تهيئة المتغيرات الأساسية ==========
    const htmlElement = document.documentElement;
    const body = document.body;
    
    // عناصر التحكم بالخط
    const increaseBtn = document.getElementById('increase-font');
    const decreaseBtn = document.getElementById('decrease-font');
    
    // عناصر التحكم بالتباين والقراءة
    const contrastBtn = document.getElementById('high-contrast');
    const readModeBtn = document.getElementById('read-mode');
    const listenBtn = document.getElementById('listen-page');
    
    // عناصر التنقل
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    // أزرار الإشارة
    const signButtons = document.querySelectorAll('.show-sign-btn');
    const signModal = document.getElementById('sign-modal');
    const modalClose = document.querySelector('.modal-close');
    
    // أزرار الاستماع
    const listenSectionBtns = document.querySelectorAll('.listen-section-btn');
    const listenPageBtn = document.getElementById('listen-page');
    
    // عناصر الوضع المبسط
    const footerContrast = document.getElementById('footer-contrast');
    const footerReadmode = document.getElementById('footer-readmode');
    
    // ========== ١. نظام تكبير وتصغير الخط ==========
    let currentFontSize = 16; // قيمة افتراضية
    
    // قراءة حجم الخط المحفوظ
    try {
        const savedFontSize = localStorage.getItem('fontSize');
        if (savedFontSize) {
            currentFontSize = parseInt(savedFontSize);
            htmlElement.style.fontSize = currentFontSize + 'px';
        }
    } catch (e) {
        console.log('localStorage غير متاح');
    }
    
    // تكبير الخط
    if (increaseBtn) {
        increaseBtn.addEventListener('click', function() {
            currentFontSize = parseInt(getComputedStyle(htmlElement).fontSize);
            if (currentFontSize < 32) { // حد أقصى 32px
                currentFontSize += 2;
                htmlElement.style.fontSize = currentFontSize + 'px';
                try {
                    localStorage.setItem('fontSize', currentFontSize);
                } catch (e) {}
            }
        });
    }
    
    // تصغير الخط
    if (decreaseBtn) {
        decreaseBtn.addEventListener('click', function() {
            currentFontSize = parseInt(getComputedStyle(htmlElement).fontSize);
            if (currentFontSize > 12) { // حد أدنى 12px
                currentFontSize -= 2;
                htmlElement.style.fontSize = currentFontSize + 'px';
                try {
                    localStorage.setItem('fontSize', currentFontSize);
                } catch (e) {}
            }
        });
    }
    
    // ========== ٢. نظام التباين العالي ==========
    if (contrastBtn) {
        contrastBtn.addEventListener('click', toggleHighContrast);
    }
    
    if (footerContrast) {
        footerContrast.addEventListener('click', function(e) {
            e.preventDefault();
            toggleHighContrast();
        });
    }
    
    function toggleHighContrast() {
        body.classList.toggle('high-contrast');
        
        // تحديث نص الزر
        if (contrastBtn) {
            if (body.classList.contains('high-contrast')) {
                contrastBtn.innerHTML = '<i class="fas fa-sun" aria-hidden="true"></i> وضع عادي';
            } else {
                contrastBtn.innerHTML = '<i class="fas fa-adjust" aria-hidden="true"></i> تباين عالي';
            }
        }
        
        // حفظ التفضيل
        try {
            if (body.classList.contains('high-contrast')) {
                localStorage.setItem('highContrast', 'enabled');
            } else {
                localStorage.setItem('highContrast', 'disabled');
            }
        } catch (e) {}
    }
    
    // استرجاع تفضيل التباين
    try {
        if (localStorage.getItem('highContrast') === 'enabled') {
            body.classList.add('high-contrast');
            if (contrastBtn) {
                contrastBtn.innerHTML = '<i class="fas fa-sun" aria-hidden="true"></i> وضع عادي';
            }
        }
    } catch (e) {}
    
    // ========== ٣. نظام القراءة المبسطة ==========
    if (readModeBtn) {
        readModeBtn.addEventListener('click', toggleReadMode);
    }
    
    if (footerReadmode) {
        footerReadmode.addEventListener('click', function(e) {
            e.preventDefault();
            toggleReadMode();
        });
    }
    
    function toggleReadMode() {
        body.classList.toggle('simplified-mode');
        
        if (readModeBtn) {
            if (body.classList.contains('simplified-mode')) {
                readModeBtn.innerHTML = '<i class="fas fa-book" aria-hidden="true"></i> وضع عادي';
            } else {
                readModeBtn.innerHTML = '<i class="fas fa-book-reader" aria-hidden="true"></i> قراءة مبسطة';
            }
        }
        
        try {
            if (body.classList.contains('simplified-mode')) {
                localStorage.setItem('readMode', 'enabled');
            } else {
                localStorage.setItem('readMode', 'disabled');
            }
        } catch (e) {}
    }
    
    // استرجاع تفضيل القراءة المبسطة
    try {
        if (localStorage.getItem('readMode') === 'enabled') {
            body.classList.add('simplified-mode');
            if (readModeBtn) {
                readModeBtn.innerHTML = '<i class="fas fa-book" aria-hidden="true"></i> وضع عادي';
            }
        }
    } catch (e) {}
    
    // ========== ٤. نظام تحويل النص إلى كلام (TTS) ==========
    
    // قراءة قسم معين
    if (listenSectionBtns.length > 0) {
        listenSectionBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const targetId = this.dataset.target;
                const targetElement = document.getElementById(targetId);
                
                if (targetElement && window.speechSynthesis) {
                    const text = targetElement.innerText;
                    speakText(text);
                }
            });
        });
    }
    
    // قراءة الصفحة كاملة
    if (listenPageBtn) {
        listenPageBtn.addEventListener('click', function() {
            if (window.speechSynthesis) {
                // إيقاف أي قراءة سابقة
                window.speechSynthesis.cancel();
                
                // جمع كل النصوص المهمة في الصفحة
                const mainContent = document.querySelector('main');
                if (mainContent) {
                    const text = mainContent.innerText;
                    speakText(text);
                }
            }
        });
    }
    
    // وظيفة النطق
    function speakText(text) {
        if (!window.speechSynthesis) {
            alert('متصفحك لا يدعم خاصية تحويل النص إلى كلام');
            return;
        }
        
        // إيقاف أي قراءة حالية
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ar-SA'; // العربية
        utterance.rate = 1; // سرعة القراءة
        utterance.pitch = 1; // نبرة الصوت
        
        // اختيار صوت عربي إذا وجد
        const voices = window.speechSynthesis.getVoices();
        const arabicVoice = voices.find(voice => voice.lang.includes('ar'));
        if (arabicVoice) {
            utterance.voice = arabicVoice;
        }
        
        window.speechSynthesis.speak(utterance);
    }
    
    // ========== ٥. القائمة المتنقلة للجوال ==========
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            const expanded = this.getAttribute('aria-expanded') === 'true' ? false : true;
            this.setAttribute('aria-expanded', expanded);
            navMenu.classList.toggle('active');
        });
        
        // إغلاق القائمة عند النقر على رابط
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // ========== ٦. نافذة شرح الإشارة ==========
    if (signButtons.length > 0 && signModal) {
        signButtons.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const target = this.dataset.target;
                openSignModal(target);
            });
        });
        
        if (modalClose) {
            modalClose.addEventListener('click', closeSignModal);
        }
        
        // إغلاق بالنقر خارج النافذة
        signModal.addEventListener('click', function(e) {
            if (e.target === signModal) {
                closeSignModal();
            }
        });
        
        // إغلاق بضغط ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !signModal.hasAttribute('hidden')) {
                closeSignModal();
            }
        });
    }
    
    function openSignModal(targetId) {
        if (!signModal) return;
        
        signModal.removeAttribute('hidden');
        // منع التمرير خلف النافذة
        body.style.overflow = 'hidden';
        
        // تركيز على النافذة
        const closeBtn = signModal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.focus();
        }
        
        // هنا يمكن إضافة كود لتحميل فيديو الإشارة المناسب حسب targetId
        const modalBody = signModal.querySelector('.modal-body');
        if (modalBody) {
            modalBody.innerHTML = `
                <div class="modal-video-placeholder">
                    <i class="fas fa-video" aria-hidden="true"></i>
                    <p>شرح بلغة الإشارة للقسم: ${targetId}</p>
                    <p>(سيتم تشغيل الفيديو هنا)</p>
                </div>
            `;
        }
    }
    
    function closeSignModal() {
        if (!signModal) return;
        
        signModal.setAttribute('hidden', '');
        body.style.overflow = '';
    }
    
    // ========== ٧. نظام حفظ جميع التفضيلات ==========
    function saveAllPreferences() {
        const preferences = {
            fontSize: parseInt(getComputedStyle(htmlElement).fontSize),
            highContrast: body.classList.contains('high-contrast'),
            readMode: body.classList.contains('simplified-mode'),
            lastVisit: new Date().toISOString()
        };
        
        try {
            localStorage.setItem('userPreferences', JSON.stringify(preferences));
        } catch (e) {}
    }
    
    // حفظ التفضيلات عند مغادرة الصفحة
    window.addEventListener('beforeunload', saveAllPreferences);
    
    // ========== ٨. تحسينات لقارئات الشاشة ==========
    
    // إضافة وصف للروابط الخارجية
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        const existingLabel = link.getAttribute('aria-label') || '';
        link.setAttribute('aria-label', existingLabel + ' (يفتح في نافذة جديدة)');
        link.setAttribute('rel', 'noopener noreferrer');
    });
    
    // إضافة أدوار ARIA للعناصر المهمة
    const mainElement = document.querySelector('main');
    if (mainElement) {
        mainElement.setAttribute('role', 'main');
    }
    
    // تحسين التنقل عبر لوحة المفاتيح
    document.addEventListener('keydown', function(e) {
        // إذا كان المستخدم يضغط على Tab، أضف كلاس خاص
        if (e.key === 'Tab') {
            body.classList.add('user-using-tab');
        }
    });
    
    document.addEventListener('mousedown', function() {
        body.classList.remove('user-using-tab');
    });
    
    // ========== ٩. إحصائيات الوصول ==========
    function updateAccessibilityStats() {
        const ratingFill = document.querySelector('.rating-fill');
        if (ratingFill) {
            // حساب نسبة توافق الموقع (مثال توضيحي)
            const score = 98; // يمكن حسابها ديناميكياً
            ratingFill.style.width = score + '%';
            ratingFill.setAttribute('aria-valuenow', score);
        }
    }
    
    updateAccessibilityStats();
    
    // ========== ١٠. نظام التحميل البطيء للصور ==========
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.dataset.src;
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ========== ١١. نظام الإعلان للمستخدمين الجدد ==========
    function showWelcomeMessage() {
        try {
            const hasVisited = localStorage.getItem('hasVisited');
            if (!hasVisited) {
                // عرض رسالة ترحيب للمستخدمين الجدد
                const welcomeDiv = document.createElement('div');
                welcomeDiv.setAttribute('role', 'alert');
                welcomeDiv.className = 'welcome-message';
                welcomeDiv.innerHTML = `
                    <div class="welcome-content">
                        <h3>مرحباً بك في منصة الدعم الشامل</h3>
                        <p>هذه المنصة مصممة خصيصاً لتكون متاحة للجميع. يمكنك استخدام أدوات الوصول في الأعلى لتخصيص تجربتك.</p>
                        <button class="welcome-close">فهمت</button>
                    </div>
                `;
                
                document.body.prepend(welcomeDiv);
                
                welcomeDiv.querySelector('.welcome-close').addEventListener('click', function() {
                    welcomeDiv.remove();
                });
                
                localStorage.setItem('hasVisited', 'true');
            }
        } catch (e) {}
    }
    
    // تأخير ظهور الرسالة قليلاً
    setTimeout(showWelcomeMessage, 1000);
    
    // ========== ١٢. نظام الأوامر الصوتية المتقدم ==========
    function setupVoiceCommands() {
        // التحقق من وجود مكتبة annyang
        if (typeof annyang === 'undefined') {
            // إذا لم تكن المكتبة موجودة، نضيفها
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/annyang/2.6.1/annyang.min.js';
            script.onload = initAnnyang;
            document.head.appendChild(script);
        } else {
            initAnnyang();
        }
    }
    
    function initAnnyang() {
        if (window.annyang) {
            // تعريف الأوامر الصوتية
            const commands = {
                'الصفحة الرئيسية': function() { window.location.href = 'index.html'; },
                'خدمات': function() { window.location.href = 'services.html'; },
                'اتصل بنا': function() { window.location.href = 'contact.html'; },
                'تكبير': function() { if (increaseBtn) increaseBtn.click(); },
                'تصغير': function() { if (decreaseBtn) decreaseBtn.click(); },
                'تباين': function() { if (contrastBtn) contrastBtn.click(); },
                'قراءة مبسطة': function() { if (readModeBtn) readModeBtn.click(); },
                'استمع': function() { if (listenPageBtn) listenPageBtn.click(); },
                'إيقاف الاستماع': function() { window.speechSynthesis.cancel(); },
                'تصفح لأعلى': function() { window.scrollBy(0, -200); },
                'تصفح لأسفل': function() { window.scrollBy(0, 200); }
            };
            
            annyang.addCommands(commands);
            
            // تفعيل الاستماع
            annyang.start({ autoRestart: true, continuous: false });
            
            // إضافة مؤشر للمستخدم أن الأوامر الصوتية مفعلة
            const voiceIndicator = document.createElement('div');
            voiceIndicator.className = 'voice-indicator';
            voiceIndicator.innerHTML = `
                <i class="fas fa-microphone" aria-hidden="true"></i>
                <span>الأوامر الصوتية مفعلة</span>
            `;
            voiceIndicator.setAttribute('role', 'status');
            voiceIndicator.setAttribute('aria-live', 'polite');
            
            // إضافة بعد شريط الأدوات
            const toolbar = document.querySelector('.accessibility-toolbar');
            if (toolbar) {
                toolbar.appendChild(voiceIndicator);
            }
        }
    }
    
    // تفعيل الأوامر الصوتية (اختياري - يمكن تعطيله إذا أردت)
    // setupVoiceCommands();
    
    // ========== ١٣. معالجة الأخطاء ==========
    window.addEventListener('error', function(e) {
        console.log('حدث خطأ:', e.message);
        // يمكن إرسال تقرير الخطأ إلى خادم التحليلات
    });
    
    // ========== ١٤. تهيئة نهائية ==========
    console.log('✅ منصة الدعم الشامل - تم تفعيل جميع ميزات الوصول');
    
    // إضافة كلاس للـ body أن الجافاسكريبت تم تحميلها
    body.classList.add('js-loaded');
    
}); // نهاية DOMContentLoaded