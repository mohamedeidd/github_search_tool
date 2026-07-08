# 🔍 A&M - Modern GitHub Search Tool

A&M هو تطبيق ويب عصري، بسيط، وسريع للغاية يتيح للمستخدمين البحث عن مستودعات GitHub (Repositories) مع إمكانية تحديد عدد النتائج المطلوبة. يعتمد التطبيق على واجهة برمجية (API) قوية مبنية بـ Flask في الخلفية، وواجهة مستخدم بتصميم راقٍ وبسيط باستخدام تقنيات الويب الأساسية (HTML5 / CSS3 / JavaScript).

![HTML5](https://shields.io)
![CSS3](https://shields.io)
![JavaScript](https://shields.io)
![Flask](https://shields.io)
![Python 3.9](https://shields.io)

---

## ✨ المميزات (Features)

- **واجهة مستخدم عصرية (UI/UX):** تصميم مظلم (Dark Mode) مريح للعين، مستوحى من لوحات التحكم الاحترافية والحديثة.
- **تخصيص عمق البحث:** إمكانية تعديل الحد الأقصى لعدد النتائج مباشرة من واجهة المستخدم.
- **ربط مباشر ولحظي:** اتصال آمن ومباشر مع واجهة GitHub البرمجية الرسمية باستخدام مكتبة `PyGithub`.
- **معالجة قوية للأخطاء:** فحص دقيق لبيانات الـ JSON المرسلة وتوافقية كاملة بين المكتبات لتجنب التوقف المفاجئ.

---

## 🛠️ هيكل المشروع (Project Structure)

```text
├── backend/
│   ├── github_tool.py      # ملف المنطق البرمجي والاتصال بـ GitHub API
│   ├── app.py              # خادم Flask ومسارات الـ REST API
│   ├── .env                # ملفات البيئة (تحتوي على مفتاح التوثيق لـ GitHub)
│   └── requirements.txt    # الاعتماديات الخاصة بـ Python
│
└── frontend/
    ├── index.html          # الهيكل الأساسي وتنسيق واجهة التطبيق
    ├── style.css           # التصميم العصري البسيط للتطبيق
    └── app.js              # معالجة طلبات الـ Fetch وتحديث عناصر الصفحة ديناميكيًا
```

---

## 🚀 بدء التشغيل (Getting Started)

### 1. إعداد الخلفية (Backend Setup - Flask)

توجه إلى مجلد الخلفية وتأكد من أنك تستخدم بيئة **Python 3.9**.

```bash
# استنساخ المستودع
git clone https://github.com
cd A-M/backend

# تفعيل بيئة الأناكوندا الخاصة بك
conda activate tf-gpu

# تثبيت الحزم المطلوبة (مع تثبيت إصدار متوافق من Werkzeug)
conda install -c conda-forge pygithub flask "werkzeug<3.0.0" python-dotenv
# أو باستخدام pip: pip install pygithub flask "werkzeug<3.0.0" python-dotenv
```

قم بإنشاء ملف باسم `.env` داخل المجلد الرئيسي لـ `backend/` وأضف فيه رمز الوصول الخاص بك:
```env
GITHUB_TOKEN=your_github_personal_access_token_here
```

قم بتشغيل خادم Flask المحلي:
```bash
python app.py
```
*الخلفية تعمل الآن على الرابط المحلي: `http://127.0.0.1:5000`*

### 2. إعداد الواجهة الأمامية (Frontend Setup - HTML/CSS/JS)

بما أن الواجهة مبنية بتقنيات الويب الأساسية، فلا تحتاج إلى أي خطوات تثبيت أو بناء (Compilation).

1. انتقل إلى مجلد `frontend/`.
2. افتح ملف `index.html` مباشرة في أي متصفح إنترنت (أو استخدم إضافة مثل **Live Server** في متصفح VS Code).

---

## 🔌 توثيق الواجهة البرمجية (API Documentation)

### البحث في مستودعات GitHub
* **الرابط (Endpoint):** `/github_search`
* **الطريقة (Method):** `POST`
* **نوع المحتوى (Content-Type):** `application/json`

**مثال على البيانات المرسلة (Request Body):**
```json
{
  "search_query": "machine learning",
  "max_num": 5
}
```

**مثال على الاستجابة الناجحة (Success Response - 200 OK):**
```json
[
  {
    "name": "awesome-machine-learning",
    "description": "A curated list of awesome machine learning frameworks, libraries and software.",
    "stars": 62400,
    "forks": 14100,
    "url": "https://github.com",
    "language": "Python"
  }
]
```

---

## 🤝 المساهمة (Contributing)

نرحب دائمًا بمساهماتكم لتطوير التطبيق!
1. قم بعمل Fork للمشروع.
2. أنشئ فرعًا جديدًا لميزتك (`git checkout -b feature/AmazingFeature`).
3. احفظ التغييرات (`git commit -m 'Add some AmazingFeature'`).
4. ارفع الفرع الخاص بك (`git push origin feature/AmazingFeature`).
5. افتح طلب سحب (Pull Request).

---

## 📝 الترخيص (License)
هذا المشروع مرخص بموجب رخصة MIT. لمزيد من التفاصيل راجع ملف `LICENSE`.
