// ==========================================
// الخطوة 2: الكبسلة وحماية البيانات (Classes & Encapsulation)
// ==========================================
class Student {
    #sub1;
    #sub2;
    #sub3;
    #attendance;

    constructor(name, sub1, sub2, sub3, attendance) {
        if (!name || name.trim() === "") {
            throw new Error("يرجى إدخال اسم الطالب بشكل صحيح.");
        }
        this.name = name.trim();
        this.sub1 = sub1;
        this.sub2 = sub2;
        this.sub3 = sub3;
        this.attendance = attendance;
    }

    // دالة مساعدة للتحقق من صحة الأرقام (حارس الأمان)
    #validateScore(value, fieldName) {
        if (value === "" || value === null || isNaN(value)) {
            throw new Error(`حقل (${fieldName}) مطلوب ولا يمكن تركه فارغاً.`);
        }
        const num = Number(value);
        if (num < 0 || num > 100) {
            throw new Error(`قيمة (${fieldName}) يجب أن تكون بين 0 و 100.`);
        }
        return num;
    }

    // Setters & Getters
    set sub1(val) {
        this.#sub1 = this.#validateScore(val, "المادة الأولى");
    }
    get sub1() {
        return this.#sub1;
    }

    set sub2(val) {
        this.#sub2 = this.#validateScore(val, "المادة الثانية");
    }
    get sub2() {
        return this.#sub2;
    }

    set sub3(val) {
        this.#sub3 = this.#validateScore(val, "المادة الثالثة");
    }
    get sub3() {
        return this.#sub3;
    }

    set attendance(val) {
        this.#attendance = this.#validateScore(val, "نسبة الحضور");
    }
    get attendance() {
        return this.#attendance;
    }

    // حساب متوسط الدرجات
    getAverage() {
        return (this.#sub1 + this.#sub2 + this.#sub3) / 3;
    }
}

// ==========================================
// الخطوة 3: التفاعل مع الشاشة واصطياد الأخطاء (DOM & Try/Catch)
// ==========================================
const studentsList = [];

// الإمساك بجميع عناصر الشاشة
const studentNameInput = document.getElementById("studentName");
const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsListBox = document.getElementById("studentsListBox");
const mercyReportBox = document.getElementById("mercyReportBox");

// دالة تحديث قائمة الطلاب المعروضة على الشاشة
function renderStudentsList() {
    if (studentsList.length === 0) {
        studentsListBox.innerHTML = `<p class="text-muted text-center my-3">لم يتم إضافة طلاب بعد.</p>`;
        return;
    }

    studentsListBox.innerHTML = studentsList
        .map((student, index) => `
            <div class="student-item d-flex justify-content-between align-items-center">
                <div>
                    <strong>${index + 1}. ${student.name}</strong>
                    <div class="small text-muted">الحضور: ${student.attendance}%</div>
                </div>
                <span class="badge bg-primary rounded-pill">
                    المتوسط: ${student.getAverage().toFixed(2)}
                </span>
            </div>
        `)
        .join("");
}

// حدث الضغط على زر "إضافة طالب"
addStudentBtn.onclick = function () {
    // إخفاء صندوق الخطأ في بداية المحاولة
    errorBox.classList.add("d-none");
    errorBox.textContent = "";

    try {
        const newStudent = new Student(
            studentNameInput.value,
            subject1Input.value,
            subject2Input.value,
            subject3Input.value,
            attendanceInput.value
        );

        // إضافة الطالب للمصفوفة وتحديث القائمة
        studentsList.push(newStudent);
        renderStudentsList();

        // تفريغ حقول الإدخال
        studentNameInput.value = "";
        subject1Input.value = "";
        subject2Input.value = "";
        subject3Input.value = "";
        attendanceInput.value = "";
        studentNameInput.focus();

    } catch (error) {
        // عرض رسالة الخطأ للمستخدم على الشاشة
        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");
    }
};

// ==========================================
// الخطوة 4: لجنة الرأفة (Array Methods & Template Literals)
// ==========================================
mercyBtn.onclick = function () {
    // 1. Filter: استخراج الطلاب الذين يقع متوسط درجاتهم بين 40 و 49
    const strugglingStudents = studentsList.filter(student => {
        const avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });

    // التحقق من وجود طلاب متعثرين لمنع القسمة على صفر
    if (strugglingStudents.length === 0) {
        mercyReportBox.innerHTML = `
            <div class="alert alert-secondary mb-0 text-center">
                لا يوجد طلاب متعثرون (متوسطهم بين 40 و 49) يستحقون درجات الرأفة حالياً.
            </div>
        `;
        return;
    }

    // 2. Map: إضافة 5 درجات رأفة لمتوسط كل طالب تم استخراجه
    const upgradedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            oldAvg: student.getAverage(),
            newAvg: student.getAverage() + 5
        };
    });

    // 3. Reduce: حساب مجموع المتوسطات الجديدة ثم القسمة على عددهم
    const totalNewAvg = upgradedStudents.reduce((sum, student) => sum + student.newAvg, 0);
    const generalAverageAfterMercy = totalNewAvg / upgradedStudents.length;

    // 4. الطباعة على الشاشة باستخدام قوالب النصوص
    const namesListHTML = upgradedStudents
        .map(s => `<li><strong>${s.name}</strong> (من ${s.oldAvg.toFixed(1)} إلى <span class="text-success fw-bold">${s.newAvg.toFixed(1)}</span>)</li>`)
        .join("");

    mercyReportBox.innerHTML = `
        <div class="p-2">
            <p class="mb-2"><strong>عدد الطلاب المتعثرين:</strong> <span class="badge bg-warning text-dark">${upgradedStudents.length}</span></p>
            <p class="mb-1"><strong>أسماء الطلاب المشمولين بالرأفة:</strong></p>
            <ul class="mb-3">${namesListHTML}</ul>
            <div class="alert alert-info mb-0">
                <strong>المتوسط العام للدرجات بعد الرأفة:</strong> ${generalAverageAfterMercy.toFixed(2)}
            </div>
        </div>
    `;
};