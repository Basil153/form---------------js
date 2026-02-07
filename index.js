// 1. تحديد العناصر اللي هنشتغل عليها
const contactForm = document.getElementById('contactForm');
const fullName = document.getElementById('fullName');
const email = document.getElementById('email');
const terms = document.getElementById('terms');
const submitBtn = document.getElementById('submitBtn');

// 2. تفعيل/تعطيل زر الإرسال بناءً على الموافقة على الشروط
terms.addEventListener('change', () => {
    submitBtn.disabled = !terms.checked;
});

// 3. التحقق من صحة الإيميل (Regex)
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// 4. وظيفة لتحديث شكل الحقل (أخضر للصح / أحمر للغلط)
function setStatus(element, isValid) {
    if (isValid) {
        element.style.borderColor = "#2ecc71"; // أخضر
    } else {
        element.style.borderColor = "#e74c3c"; // أحمر
    }
}

// 5. مراقبة الكتابة في الحقول (Real-time Validation)
fullName.addEventListener('input', () => {
    setStatus(fullName, fullName.value.trim().length >= 3);
});

email.addEventListener('input', () => {
    setStatus(email, isValidEmail(email.value));
});

// 6. التعامل مع إرسال الفورم
contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // بيمنع الصفحة إنها تعمل ريفريش

    // هنا ممكن تضيف أنيميشن بسيط أو رسالة نجاح
    submitBtn.innerText = "Sending...";
    submitBtn.style.opacity = "0.7";

    setTimeout(() => {
        alert("Awesome! Your message has been sent successfully. 🚀");
        contactForm.reset(); // بيمسح البيانات بعد الإرسال
        submitBtn.disabled = true;
        submitBtn.innerText = "Submit";
        
        // إعادة ألوان الحدود لشكلها الطبيعي
        [fullName, email].forEach(el => el.style.borderColor = "#dce4ec");
    }, 2000);
});