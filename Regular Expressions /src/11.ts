//#144 - Regular Expressions - Form Validation 


/*
HTML
<form id="Confirm" action="" method="get">
  <input type="text" id="phone" name="the-phone" maxlength="15" />
  <input type="submit" value="Confirm" />
</form>
*/ 

//- Input Form Validation Practice 

const registerForm = document.getElementById("confirm") as HTMLFormElement | null;
const phoneElement = document.getElementById("phone") as HTMLInputElement | null;

if (registerForm && phoneElement) {
  registerForm.onsubmit = function (): boolean {
    const phoneInput: string = phoneElement.value;
    const phoneRe: RegExp = /\(\d{4}\)\s\d{3}-\d{4}/; // مثال: (1234) 567-8910
    const validationResult: boolean = phoneRe.test(phoneInput);
    console.log("Validation result:", validationResult, "| Value:", phoneInput);

    if (validationResult === false) {
      return false; //   يمنع إرسال النموذج إذا لم يطابق النمط المتصفج نفسه  هو من يفعل ذلك بناء على اجابتك انت 
    }
    return true; // يسمح بإرسال النموذج إذا طابق النمط
  };
}  

/*
المستفيد الذي يأخذ الـ true أو false هو المتصفح نفسه (Browser)، وتحديداً محرك الأحداث في الـ DOM المسؤول عن إدارة النموذج <form>.

لا يوجد كود JavaScript كتبته أنت يقرأ هذه القيمة، بل هي قاعدة مدمجة (Built-in behavior) في المتصفحات منذ سنوات طويلة خاصة بالخصائص التي تبدأ بـ on (مثل onsubmit وonclick).

كيف تجري العملية خطوة بخطوة؟
عندما تضغط على زر Register:

يرى المتصفح أن هذا الزر من نوع type="submit" داخل <form>.

قبل أن يرسل المتصفح البيانات فعلياً إلى الرابط في action=""، يسأل نفسه: "هل يوجد دالة مربوطة بـ registerForm.onsubmit؟"

يجد دالتك، فيقوم بتشغيلها وينتظر القيمة الراجعة (Return Value).

بناءً على ما أرجعته دالتك، يتخذ المتصفح القرار تلقائياً:

إذا أرجعت false: يلغي المتصفح الإرسال فوراً (كأنه نفّذ event.preventDefault()).

إذا أرجعت true (أو لم ترجع شيئاً): يكمل المتصفح الإرسال الطبيعي ويُعيد تحميل الصفحة مع البيانات في الرابط (method="get").

*/






























