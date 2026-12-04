الباص V11 — Firebase Spark + Netlify Functions + FCM

هذه حزمة مصدر كاملة وليست مجرد مجلد موقع ثابت. لا تحتاج إلى Blaze أو SMS.
احتفظ بمشروع Firebase albas-bus-system وبحساباتك وبياناتك الحالية. لا تحذف أي مستند أو حساب. قواعد V11 هي V10 نفسها مع منع صريح لقراءة رموز أجهزة FCM من المتصفح (كانت ممنوعة أصلاً بالقاعدة العامة).

١. Firebase Console > Project settings > Cloud Messaging > Web Push certificates > Generate key pair (إن لم يكن موجوداً). انسخ المفتاح العام VAPID. تحقق أيضاً من تمكين Firebase Cloud Messaging API (HTTP v1) وFCM Registration API للمشروع.
٢. Project settings > Service accounts > Generate new private key. احفظ JSON سراً. يفضل حساب خدمة مخصص بصلاحيات Cloud Datastore User وFirebase Cloud Messaging API Admin وFirebase Authentication Viewer اللازمة للقراءة والتحقق من الحسابات. لا تستخدم المفتاح في HTML أو GitHub أو المحادثات. إذا منعت سياسة المؤسسة إصدار المفتاح فاستشر مالك المشروع.
٣. Netlify > موقعك الحالي > Project configuration > Environment variables. أضف ALBAS_VAPID_PUBLIC_KEY بقيمة المفتاح العام، وFIREBASE_SERVICE_ACCOUNT_JSON بمحتوى ملف JSON كاملاً (وليس اسم الملف). اختر نطاق Functions إن كان متاحاً؛ اجعل JSON سرياً. لا تضعه في netlify.toml. احفظ ثم أعد النشر.
٤. Firebase > Firestore Database > Rules: انسخ firestore.rules واضغط Publish. لا تغير إعداد Authentication Email/Password.
٥. النشر: لا تستخدم Netlify Drop للمصدر لأن الوظائف تحتاج بناءً. إما اربط الموقع الحالي بمستودع GitHub خاص يحتوي ملفات الحزمة بعد فك الضغط (جذر المشروع)، مع build command: npm run build، publish directory: public، functions directory: netlify/functions، أو على كمبيوتر عليه Node.js 22 نفذ داخل المجلد:
 npm install
 npx netlify-cli login
 npx netlify-cli link
 npx netlify-cli deploy --build --prod
 اختر الموقع الموجود وليس موقعاً جديداً. ملفات public فقط هي التي تنشر للمتصفح؛ لا تنشر ملفات الخادم أو المفاتيح داخلها.
٦. افتح رابط الموقع الحالي HTTPS. من الضبط فعل «إشعارات الهاتف عند إغلاق التطبيق» ووافق على إذن المتصفح. أعد ذلك لكل جهاز. على iPhone/iPad استخدم إضافة إلى الشاشة الرئيسية من Safari (iOS/iPadOS 16.4 فأحدث) ثم افتح التطبيق المثبت وامنح الإذن، إن كان المتصفح يدعم FCM. اختبر على جهازين: أغلق واجهة الطالبة دون تسجيل الخروج وأرسل الباص برا في رحلة عودة اليوم من السائق. اختبر أيضاً تأكيد الصعود والردود.

حدود التنفيذ: الإرسال الخارجي المباشر للعودة وتأكيد الصعود يعتمد على نجاح عملية Firestore وطلب Netlify من جهاز المرسل. إشعارات الدوام السابقة والمحادثات ونتائج الطلبات التي تتطلب دمج البيانات المركزية ترسل بعد معالجة الإدارة. تنبيه عام للمشرف للتغييرات المعلقة عند إرسالها من الحساب، مع دمج تنبيهات الدقيقة الواحدة. لا يوجد تشغيل دوري مستمر أو إعادة إرسال مضمونة عند قطع الاتصال. إشعارات الهاتف ليست بديلاً عن التواصل المباشر في مواعيد النقل. بيانات الإشعارات في شاشة القفل عامة ولا تحتوي أسماء الطالبات أو نص المحادثة. قد يتأخر التسليم أو لا يتم بسبب إعدادات الجهاز أو الشبكة. حد الأجهزة 10 لكل حساب، وإزالة الرمز عند تسجيل الخروج. FCM مجاني، لكن Netlify Functions وFirestore تستهلكان الحصص المجانية. راقب Usage في الخدمتين. لا يوجد نشر فعلي أو اختبار FCM حقيقي ضمن هذه الحزمة.
اختبارات محاكاة: node tests/push-test.cjs. اختبارات JavaScript: node --check app.js وnode --check firebase-messaging-sw.js وnode --check netlify/functions/push.cjs. تم التحقق من هذه الاختبارات محلياً. لم يتم تثبيت تبعيات npm أو اختبار الاتصال الحقيقي أو نشر الوظائف.
