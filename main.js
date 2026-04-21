 // تنفيذ JavaScript
        document.addEventListener('DOMContentLoaded', function() {
            // عناصر DOM
            const menuToggle = document.getElementById('menu-toggle');
            const navLinks = document.getElementById('nav-links');
            const navLinkItems = document.querySelectorAll('.nav-link');
            const sections = document.querySelectorAll('section');
            const bookButtons = document.querySelectorAll('.book-btn');
            const bookingForm = document.getElementById('booking-form');
            const roomTypeInput = document.getElementById('room-type');
            const bookingFormElement = document.getElementById('bookingForm');
            const ratingStars = document.querySelectorAll('#rating-stars i');
            const submitRatingBtn = document.getElementById('submit-rating');
            const contactForm = document.getElementById('contactForm');

            const hero=
            

            // تبديل القائمة على الأجهزة الصغيرة
            menuToggle.addEventListener('click', function() {
                navLinks.classList.toggle('active');
            });
            
            // التنقل بين الأقسام
            navLinkItems.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // إغلاق القائمة على الأجهزة الصغيرة
                    navLinks.classList.remove('active');
                    
                    // إزالة النشاط من جميع الروابط
                    navLinkItems.forEach(item => item.classList.remove('active'));
                    
                    // إضافة النشاط للرابط المحدد
                    this.classList.add('active');
                    
                    // إخفاء جميع الأقسام
                    sections.forEach(section => {
                        section.classList.add('section-hidden');
                    });
                    
                    // إظهار القسم المحدد
                    const targetSection = this.getAttribute('data-section');
                    document.getElementById(targetSection).classList.remove('section-hidden');
                    
                    // إذا كان القسم هو الحجز، نظهر نموذج الحجز إذا تم تحديد غرفة
                    if (targetSection === 'rooms') {
                        bookingForm.classList.add('section-hidden');
                    }
                    
                    // التمرير إلى أعفل القسم
                    window.scrollTo({
                        top: document.getElementById(targetSection).offsetTop - 80,
                        behavior: 'smooth'
                    });
                });
            });
            
            // معالجة أزرار حجز الغرف
            bookButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const roomType = this.getAttribute('data-room');
                    
                    // تعيين نوع الغرفة في نموذج الحجز
                    roomTypeInput.value = roomType;
                    
                    // إظهار نموذج الحجز
                    bookingForm.classList.remove('section-hidden');
                    
                    // التمرير إلى نموذج الحجز
                    window.scrollTo({
                        top: bookingForm.offsetTop - 100,
                        behavior: 'smooth'
                    });
                });
            });
            
            // معالجة نموذج الحجز
            bookingFormElement.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // جمع بيانات النموذج
                const formData = {
                    roomType: document.getElementById('room-type').value,
                    guests: document.getElementById('guests').value,
                    checkin: document.getElementById('checkin').value,
                    checkout: document.getElementById('checkout').value,
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    nights: document.getElementById('nights').value,
                    specialRequests: document.getElementById('special-requests').value
                };
                
                // هنا يمكن إرسال البيانات إلى الخادم
                // لأغراض العرض، سنعرض رسالة نجاح
                alert(`شكراً ${formData.name} على حجزك!\n\nتم استلام طلب حجز غرفة ${formData.roomType} لمدة ${formData.nights} ليالي.\nسيتم التواصل معك على ${formData.email} أو ${formData.phone} لتأكيد الحجز.`);
                
                // إعادة تعيين النموذج
                bookingFormElement.reset();
                roomTypeInput.value = '';
                bookingForm.classList.add('section-hidden');
            });
            
            // معالجة تقييم الخدمات
            let selectedRating = 0;
            
            ratingStars.forEach(star => {
                star.addEventListener('mouseover', function() {
                    const rating = parseInt(this.getAttribute('data-rating'));
                    
                    // إضافة اللون للنجوم
                    ratingStars.forEach((s, index) => {
                        if (index < rating) {
                            s.classList.add('active');
                        } else {
                            s.classList.remove('active');
                        }
                    });
                });
                
                star.addEventListener('click', function() {
                    selectedRating = parseInt(this.getAttribute('data-rating'));
                    
                    // تثبيت التقييم المحدد
                    ratingStars.forEach((s, index) => {
                        if (index < selectedRating) {
                            s.classList.add('active');
                        } else {
                            s.classList.remove('active');
                        }
                    });
                });
            });
            
            // عند إرسال التقييم
            submitRatingBtn.addEventListener('click', function() {
                if (selectedRating === 0) {
                    alert('يرجى اختيار تقييم من 1 إلى 5 نجوم');
                    return;
                }
                
                const feedback = document.getElementById('feedback').value;
                
                // هنا يمكن إرسال التقييم إلى الخادم
                alert(`شكراً لتقييمك! لقد أعطيتنا ${selectedRating} نجوم.\nنحن نقدر ملاحظاتك وسنعمل على تحسين خدماتنا.`);
                
                // إعادة تعيين التقييم
                ratingStars.forEach(star => star.classList.remove('active'));
                document.getElementById('feedback').value = '';
                selectedRating = 0;
            });
            
            // معالجة نموذج الاتصال
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const formData = {
                    name: document.getElementById('contact-name').value,
                    email: document.getElementById('contact-email').value,
                    subject: document.getElementById('contact-subject').value,
                    message: document.getElementById('contact-message').value
                };
                
                // هنا يمكن إرسال البيانات إلى الخادم
                alert(`شكراً ${formData.name} على رسالتك!\n\nسيتم الرد على استفسارك حول "${formData.subject}" في أقرب وقت ممكن.`);
                
                // إعادة تعيين النموذج
                contactForm.reset();
            });
            
            // حساب عدد الليالي تلقائياً عند تغيير التواريخ
            const checkinInput = document.getElementById('checkin');
            const checkoutInput = document.getElementById('checkout');
            const nightsInput = document.getElementById('nights');
            
            function calculateNights() {
                if (checkinInput.value && checkoutInput.value) {
                    const checkinDate = new Date(checkinInput.value);
                    const checkoutDate = new Date(checkoutInput.value);
                    
                    // الفرق بالمللي ثانية
                    const timeDiff = checkoutDate.getTime() - checkinDate.getTime();
                    
                    // التحويل إلى أيام
                    const nightCount = Math.ceil(timeDiff / (1000 * 3600 * 24));
                    
                    if (nightCount > 0) {
                        nightsInput.value = nightCount;
                    } else {
                        nightsInput.value = 1;
                    }
                }
            }
            
            checkinInput.addEventListener('change', calculateNights);
            checkoutInput.addEventListener('change', calculateNights);
            
            // تعيين الحد الأدنى لتاريخ الوصول ليكون اليوم
            const today = new Date().toISOString().split('T')[0];
            checkinInput.setAttribute('min', today);
            
            // تحديث تاريخ المغادرة الأدنى عند اختيار تاريخ الوصول
            checkinInput.addEventListener('change', function() {
                const checkinDate = this.value;
                checkoutInput.setAttribute('min', checkinDate);
                
                // إذا كان تاريخ المغادرة قبل تاريخ الوصول، نقوم بتحديثه
                if (checkoutInput.value && checkoutInput.value < checkinDate) {
                    const nextDay = new Date(checkinDate);
                    nextDay.setDate(nextDay.getDate() + 1);
                    checkoutInput.value = nextDay.toISOString().split('T')[0];
                }
            });
            
            // التنقل الأولي - إظهار القسم الرئيسي
            document.getElementById('home').classList.remove('section-hidden');
        });