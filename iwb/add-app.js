function validateAndSend() {
    const appName = document.getElementById("appName").value.trim();
    const companyName = document.getElementById("companyName").value.trim();
    const website = document.getElementById("website").value.trim();
    const isFree = document.querySelector('input[name="isFree"]:checked');
    const usageField = document.getElementById("usageField").value;
    const description = document.getElementById("description").value.trim();

    if (!appName || !companyName || !website || !isFree || !usageField || !description) {
        document.getElementById("errorMessage").textContent = "يرجى ملء جميع الحقول.";
        return false;
    }

    // إنشاء كائن التطبيق الجديد
    const newApp = {
        appName,
        companyName,
        website,
        isFree: isFree.value,
        usageField,
        description
    };

    // جلب التطبيقات الحالية من localStorage
    let apps = JSON.parse(localStorage.getItem("appsList")) || [];
    apps.push(newApp);

    // حفظ القائمة المحدثة
    localStorage.setItem("appsList", JSON.stringify(apps));

    alert("تمت إضافة التطبيق بنجاح!");
    document.getElementById("addAppForm").reset();
    return false; // منع الانتقال إلى صفحة أخرى
}
