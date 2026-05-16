// انتظار تحميل الصفحة بالكامل
document.addEventListener('DOMContentLoaded', function() {
    
    // رقم الواتساب (تأكد من صحة الرقم مع مفتاح الدولة)
    const whatsappNumber = '201029687964'; // 20 هو مفتاح مصر
    
    // إعداد رسالة الترحيب
    const welcomeMessage = 'مرحباً بك في مطعم ابن الشام 🍔🥙\n\nالرجاء كتابة طلبك وسنقوم بتجهيزه لك:\n';
    
    // تفعيل أزرار الواتساب لجميع الأصناف
    const whatsappButtons = document.querySelectorAll('.whatsapp-btn');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // الحصول على بيانات المنتج من العنصر الأب
            const menuItem = this.closest('.menu-item');
            const itemName = menuItem.querySelector('h3').innerText;
            const itemPrice = menuItem.querySelector('.price').innerText;
            
            // إنشاء رسالة مخصصة للطلب
            const orderMessage = `${welcomeMessage}🍽️ الصنف: ${itemName}\n💰 ${itemPrice}\n\n📍 العنوان: سنرور القبليه | المزلقان\n📞 للتواصل: 01029687964`;
            
            // ترميز الرسالة لرابط الواتساب
            const encodedMessage = encodeURIComponent(orderMessage);
            
            // إنشاء رابط الواتساب
            const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
            
            // فتح الواتساب في نافذة جديدة
            window.open(whatsappLink, '_blank');
        });
    });
    
    // القائمة المتنقلة (للشاشات الصغيرة)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navUl = document.querySelector('nav ul');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navUl.classList.toggle('active');
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navUl.classList.contains('active')) {
                navUl.classList.remove('active');
            }
        });
    });
    
    // تمرير سلس للروابط الداخلية
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#' && targetId !== '#contact') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // إضافة تأثير ظهور عند التمرير
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // تطبيق التأثير على عناصر المنيو
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = `opacity 0.5s ease ${index * 0.05}s, transform 0.5s ease ${index * 0.05}s`;
        observer.observe(item);
    });
    
    // إضافة تأثير على الأقسام
    const sections = document.querySelectorAll('.section-title');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(section);
    });
    
    // عرض رسالة ترحيب عند تحميل الصفحة
    setTimeout(() => {
        const heroSection = document.querySelector('.hero');
        if (heroSection) {
            heroSection.style.opacity = '0';
            heroSection.style.transform = 'translateY(20px)';
            heroSection.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            setTimeout(() => {
                heroSection.style.opacity = '1';
                heroSection.style.transform = 'translateY(0)';
            }, 100);
        }
    }, 100);
    
    // منع النقر المزدوج على الأزرار
    let isProcessing = false;
    const allOrderBtns = document.querySelectorAll('.order-btn');
    allOrderBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (isProcessing) {
                e.preventDefault();
                return;
            }
            isProcessing = true;
            setTimeout(() => {
                isProcessing = false;
            }, 1000);
        });
    });
    
    console.log('ابن الشام | تم تحميل المنيو بنجاح ✅');
});