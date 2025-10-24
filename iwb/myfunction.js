
function Details(checkbox, detailsId) {
    $("#" + detailsId).toggle(checkbox.checked); 
}

function clickbuttun() {
    var selected = $("input[name='bookSelect']:checked").length > 0; 
    if (selected) {
        ShowForm();
    } else {
        alert("يرجى اختيار كتاب للمتابعة."); 
    }
}


function ShowForm() {
    $("#show1").removeAttr("hidden").get(0).scrollIntoView({
        behavior: "smooth" 
    });
}

function validateForm() {
    var message = {};
    var hasError = false;


    var nameValue = $("input[name='name']").val();
    if (!/^[\u0600-\u06FF\s]+$/.test(nameValue)) {
        message['name'] = "يرجى إدخال الاسم باللغة العربية فقط.";
        hasError = true;
    }
    
    var idValue = $("input[name='ID_number']").val();
    if (!idValue) {
        message['ID_number'] = "يرجى إدخال الرقم الوطني.";
        hasError = true;
    } else if (idValue.length !== 11 || isNaN(idValue)) {
        message['ID_number_format'] = "يجب أن يتكون الرقم الوطني من 11 رقمًا صحيحًا.";
        hasError = true;
    } else {
        var prefix = idValue.substring(0, 2); 
        if (!["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12", "13", "14"].includes(prefix)) {
            message['ID_number_prefix'] = "يجب أن يبدأ الرقم الوطني بأحد الأرقام: 01 إلى 14.";
            hasError = true;
        }
    }
  
    var phoneValue = $("input[name='phone']").val();
    if (!/^09\d{8}$/.test(phoneValue)) {
        message['phone'] = "رقم الهاتف يجب أن يتكون من 10 أرقام ويبدأ بـ 09.";
        hasError = true;
    }
    if (hasError) {
        alert(Object.values(message).join("\n")); 
        return false;
    }
    showBookDetails(); 
    return true;
}

function showBookDetails() {
    var selectedBook = $("input[name='bookSelect']:checked").val(); 
    if (selectedBook) {
        const bookDetails = {
            "1": {
                title: "نظرية الفستق",
                author: "دار الحضارة للنشر والتوزيع",
                price: "30000 ل.س",
                description: "كتاب يختص بتنمية الذات وتحقيق النجاح.",
            },
            "2": {
                title: "الدولة الأموية في الشام",
                author: "مكتبة المشرق",
                price: "45000 ل.س",
                description: "معلومات تاريخية حول الدولة الأموية.",
            },
            "3": {
                title: "الف ليلة وليلة",
                author: "دار المعارف",
                price: "25000 ل.س",
                description: "كتاب يضم مجموعة من القصص الشعبية.",
            },
            "4": {
                title: "غربة الياسمين",
                author: "كيان للنشر والتوزيع",
                price: "40000 ل.س",
                description: "رواية عن فتاة شخصيّتها قويّة وثابتة، مثل رائحة الياسمين النفّاذة والفريدة.",
            },
            "5": {
                title: "محاط بالحمقى",
                author: "الحافظ للنشر والتوزيع",
                price: "35000 ل.س",
                description: "كتاب لمعرفة الأنماط الأربعة للسلوك البشري وكيفية التعامل معها.",
            }
        };
        const details = bookDetails[selectedBook]; 
        if (details) {
            const detailsMessage = `
                 ${details.title}
                 ${details.author}
                 ${details.price}
                 ${details.description}
            `;
            alert(detailsMessage);
        } else {
            alert("تفاصيل التطبيق غير موجودة."); 
        }
    } else {
        alert("يرجى اختيار التطبيقات أولاً."); 
    }
}



function validateAndSend() {
    const appName = document.getElementById("appName").value.trim();
    const companyName = document.getElementById("companyName").value.trim();
    const website = document.getElementById("website").value.trim();
    const isFree = document.querySelector('input[name="isFree"]:checked')?.value || "";
    const usageField = document.getElementById("usageField").value;
    const description = document.getElementById("description").value.trim();

    const errorMessage = document.getElementById("errorMessage");

    if (!appName || !companyName || !website || !isFree || !usageField || !description) {
        errorMessage.textContent = "يرجى ملء جميع الحقول المطلوبة";
        return false;
    }

    
    const newApp = { appName, companyName, website, isFree, usageField, description };

    
    let apps = JSON.parse(localStorage.getItem("apps")) || [];


    apps.push(newApp);


    localStorage.setItem("apps", JSON.stringify(apps));

    alert("✅ تم حفظ التطبيق بنجاح!");

    
    document.getElementById("addAppForm").reset();

    
    window.location.href = "apps.html";

    return false;
}
// دالة لإعادة الوضع الافتراضي للتطبيقات
function resetApps() {
    if (confirm("هل أنت متأكد أنك تريد إعادة التطبيقات إلى الوضع الافتراضي؟")) {
        // إزالة أي تطبيقات محفوظة في localStorage
        localStorage.removeItem("appsList");
        
        // إعادة تحميل الصفحة لتحديث الجدول
        location.reload();
    }
}


window.addEventListener("DOMContentLoaded", function () {
    const apps = JSON.parse(localStorage.getItem("apps")) || [];
    const tableBody = document.querySelector("#booksTable tbody");

    apps.forEach((app, index) => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${app.appName}</td>
            <td>${app.companyName}</td>
            <td>${app.usageField}</td>
            <td><input type="checkbox" onclick="toggleDetails(this, 'detailsNew${index}')"></td>
            <td>${app.isFree}</td>
        `;
        tableBody.appendChild(row);

        const detailsRow = document.createElement("tr");
        detailsRow.id = `detailsNew${index}`;
        detailsRow.className = "details-row";
        detailsRow.style.display = "none";
        detailsRow.innerHTML = `
            <td colspan="5">
                <div class="app-details">
                    <b>عنوان الموقع الإلكتروني:</b>
                    <p>${app.website}</p>
                    <b>شرح مختصر:</b>
                    <p>${app.description}</p>
                </div>
            </td>
        `;
        tableBody.appendChild(detailsRow);
    });
});


function toggleDetails(checkbox, detailsId) {
    const detailsRow = document.getElementById(detailsId);
    if (checkbox.checked) {
        detailsRow.style.display = 'table-row';
    } else {
        detailsRow.style.display = 'none';
    }
}
