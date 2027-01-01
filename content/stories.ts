export type Locale = "fa" | "en";
export const locales: Locale[] = ["fa", "en"];

type Choice = [move: string, consequence: string];
type Branch = { move: string; result: string; choices: [Choice, Choice] };
type Story = {
  title: string;
  person: string;
  hook: string;
  branches: [Branch, Branch];
  idea: string;
  task: string;
};
export type Lesson = {
  id: string;
  aliases?: string[];
  level: 1 | 2 | 3;
  group: 0 | 1 | 2;
  en: Story;
  fa: Story;
};

// Groups are thinking (0), people (1), and ownership & growth (2).
// Within a branch, list the more constructive follow-up first. Display order varies in the player.
export const lessons: Lesson[] = [
  {
    id: "critical-thinking",
    aliases: ["تفکر انتقادی"],
    level: 1,
    group: 0,
    en: {
      title: "Critical thinking",
      person: "Mina · Product lead",
      hook: "An AI report says the new checkout doubled sales. Mina wants that headline on stage.",
      branches: [
        {
          move: "Check the dates",
          result: "Launch week included Black Friday.",
          choices: [
            [
              "Compare both Fridays",
              "Last year had the same spike. Mina drops the claim.",
            ],
            [
              "Exclude Friday",
              "The lift holds, but only for weekday shoppers.",
            ],
          ],
        },
        {
          move: "Ask for the raw orders",
          result: "The agent counted retries as sales.",
          choices: [
            [
              "Count paid receipts",
              "Sales rose slightly. Mina shows the smaller win.",
            ],
            [
              "Wait for refunds",
              "You miss the keynote but get a clean baseline.",
            ],
          ],
        },
      ],
      idea: "Ask what else could produce the same result before you give a change credit.",
      task: "Pick a dashboard win. Write one rival explanation and a test for it.",
    },
    fa: {
      title: "تفکر نقادانه",
      person: "مینا · مدیر محصول",
      hook: "طبق گزارش هوش مصنوعی، فروش با صفحهٔ پرداخت جدید دو برابر شده. مینا می‌خواهد روی صحنه همین را بگوید.",
      branches: [
        {
          move: "تاریخ‌ها را بررسی کن",
          result: "جمعه‌سیاه وسط هفتهٔ انتشار بوده.",
          choices: [
            [
              "دو جمعه‌سیاه را مقایسه کن",
              "پارسال هم همین جهش را داشتیم. مینا تیتر را عوض می‌کند.",
            ],
            [
              "جمعه را کنار بگذار",
              "رشد پابرجاست، ولی فقط برای خریداران روزهای کاری.",
            ],
          ],
        },
        {
          move: "اصل سفارش‌ها را بخواه",
          result:
            "عامل هوش مصنوعی (AI Agent) هر تلاش مجدد برای پرداخت را یک فروش جدا حساب کرده.",
          choices: [
            [
              "رسیدهای پرداخت را بشمار",
              "فروش کمی بالا رفته. مینا همان رشد کوچک را نشان می‌دهد.",
            ],
            [
              "منتظر مرجوعی‌ها بمان",
              "آمار دقیق می‌شود، ولی سخنرانی را از دست می‌دهی.",
            ],
          ],
        },
      ],
      idea: "قبل از اینکه موفقیت را به تغییر تازه نسبت بدهی، دنبال توضیح دیگری برای همان نتیجه بگرد.",
      task: "برای یکی از رشدهای نمودار تیم، یک علت احتمالی دیگر و راه بررسی‌اش را بنویس.",
    },
  },
  {
    id: "analytical-thinking",
    level: 2,
    group: 0,
    en: {
      title: "Analytical thinking",
      person: "Sam · Data analyst",
      hook: "Median load time is down. Sam has a queue of complaints about speed.",
      branches: [
        {
          move: "Split by device",
          result: "Old phones take eight seconds.",
          choices: [
            [
              "Profile a slow phone",
              "A font blocks rendering. A fallback gets text up immediately.",
            ],
            [
              "Cut all images",
              "Phones speed up. Customers lose product previews.",
            ],
          ],
        },
        {
          move: "Inspect the slowest sessions",
          result: "The tail starts at sign-in.",
          choices: [
            [
              "Trace a returning user",
              "Expired tokens trigger a retry loop. Sam can reproduce it.",
            ],
            [
              "Add a timeout",
              "The spinner disappears sooner. The user still has to sign in twice.",
            ],
          ],
        },
      ],
      idea: "A single average can hide the entire group having trouble.",
      task: "Compare your median and slowest tenth by device.",
    },
    fa: {
      title: "تفکر تحلیلی",
      person: "سام · تحلیلگر داده",
      hook: "میانهٔ زمان بارگذاری کم شده، اما شکایت از کندی روی میز سام تلنبار شده.",
      branches: [
        {
          move: "به تفکیک دستگاه ببین",
          result: "روی گوشی‌های قدیمی هشت ثانیه طول می‌کشد.",
          choices: [
            [
              "روی گوشی کند تست بگیر",
              "فونت جلوی نمایش را می‌گیرد. با فونت جایگزین متن فوری می‌آید.",
            ],
            [
              "عکس‌ها را حذف کن",
              "سرعت بهتر می‌شود، ولی پیش‌نمایش محصولات از دست می‌رود.",
            ],
          ],
        },
        {
          move: "کندترین نشست‌های کاربر (Session) را بررسی کن",
          result: "کندی از لحظهٔ ورود شروع می‌شود.",
          choices: [
            [
              "مسیر کاربر قدیمی را دنبال کن",
              "توکن منقضی باعث تکرار درخواست می‌شود. سام خطا را بازسازی می‌کند.",
            ],
            [
              "برای درخواست‌ها Timeout تعیین کن",
              "چرخ انتظار زودتر می‌رود، ولی کاربر هنوز باید دو بار وارد شود.",
            ],
          ],
        },
      ],
      idea: "یک عدد کلی می‌تواند کل گروهی را که مشکل دارند پنهان کند.",
      task: "میانه و کندترین دهک را به تفکیک دستگاه مقایسه کن.",
    },
  },
  {
    id: "problem-solving",
    level: 1,
    group: 0,
    en: {
      title: "Problem solving",
      person: "Nora · Support lead",
      hook: "Nora has a dozen tickets about invoices arriving twice. Payroll runs tonight.",
      branches: [
        {
          move: "Pause invoice mail",
          result: "New duplicates stop. A client needs a receipt now.",
          choices: [
            [
              "Offer a download link",
              "The client gets paid while you isolate the mail worker.",
            ],
            [
              "Resume for that client",
              "Both workers pick up the job. Another pair goes out.",
            ],
          ],
        },
        {
          move: "Trace a duplicate",
          result: "One invoice ID, two delivery jobs. The queue is growing.",
          choices: [
            [
              "Deduplicate by invoice and recipient",
              "Resends stop and finance still gets its copy.",
            ],
            [
              "Clear the queue",
              "The flood ends. Nora has to find the missing receipts by hand.",
            ],
          ],
        },
      ],
      idea: "Separate containing the damage from finding its cause.",
      task: "Take a recent bug and write a safe stopgap plus a test for the cause.",
    },
    fa: {
      title: "حل مسئله",
      person: "نورا · سرپرست پشتیبانی",
      hook: "دوازده مشتری دو نسخه از فاکتورشان گرفته‌اند. امشب حقوق‌ها واریز می‌شود.",
      branches: [
        {
          move: "ارسال را متوقف کن",
          result: "ارسال تکراری قطع شد. یک مشتری همین حالا رسید می‌خواهد.",
          choices: [
            [
              "لینک دانلود بده",
              "مشتری پولش را می‌گیرد و تو فرصت بررسی سرویس ایمیل را داری.",
            ],
            [
              "فقط برای او فعال کن",
              "هر دو پردازش دوباره اجرا می‌شوند. باز هم دو ایمیل می‌رود.",
            ],
          ],
        },
        {
          move: "رد یکی از فاکتورها را بگیر",
          result: "یک شناسه و دو درخواست ارسال داریم. صف دارد بزرگ می‌شود.",
          choices: [
            [
              "شناسه و گیرنده را با هم چک کن",
              "ارسال تکراری متوقف می‌شود و نسخهٔ مالی هم می‌رسد.",
            ],
            [
              "صف را خالی کن",
              "سیل ایمیل قطع می‌شود. نورا باید دستی دنبال رسیدهای گمشده بگردد.",
            ],
          ],
        },
      ],
      idea: "برای مهار خسارت و پیدا کردن علت، دو کار جدا تعریف کن.",
      task: "برای یکی از باگ‌های اخیر یک راه موقت کم‌خطر و یک آزمایش برای یافتن علت بنویس.",
    },
  },
  {
    id: "decision-making",
    aliases: ["judgment and decision making"],
    level: 2,
    group: 0,
    en: {
      title: "Decision making",
      person: "Ali · Release lead",
      hook: "An hour before launch, Ali finds a crash on one browser.",
      branches: [
        {
          move: "Roll out elsewhere",
          result: "Support needs a promise for excluded users.",
          choices: [
            [
              "Set a crash-free test gate",
              "Ali reopens after the fix passes. Support can explain the wait.",
            ],
            [
              "Promise tomorrow",
              "The patch slips and support breaks a second promise.",
            ],
          ],
        },
        {
          move: "Hold the launch",
          result: "Marketing has already bought ads.",
          choices: [
            [
              "Route ads to a signup page",
              "You keep the leads but owe a follow-up.",
            ],
            [
              "Cancel the campaign",
              "Nobody hits the bug. The deposit is gone.",
            ],
          ],
        },
      ],
      idea: "Price the cost of waiting alongside the cost of being wrong.",
      task: "Give a pending decision a deadline and a condition for reversing it.",
    },
    fa: {
      title: "تصمیم‌گیری",
      person: "علی · مسئول انتشار",
      hook: "یک ساعت تا انتشار نسخه (Release) مانده و علی دیده برنامه در یکی از مرورگرها از کار می‌افتد (Crash).",
      branches: [
        {
          move: "برای بقیه منتشر کن",
          result: "پشتیبانی می‌پرسد به کاربران جامانده چه بگوییم؟",
          choices: [
            [
              "شرط انتشار را قبولی تست بگذار",
              "بعد از تست، علی دسترسی را باز می‌کند. دلیل انتظار روشن است.",
            ],
            [
              "قول فردا را بده",
              "اصلاح عقب می‌افتد و پشتیبانی دوباره بدقول می‌شود.",
            ],
          ],
        },
        {
          move: "انتشار را عقب بینداز",
          result: "تبلیغات از قبل خریداری شده.",
          choices: [
            [
              "تبلیغ را به فرم ثبت‌نام وصل کن",
              "مخاطب می‌ماند، ولی باید بعداً پیگیری کنی.",
            ],
            ["کمپین را لغو کن", "کسی به خطا نمی‌خورد. بیعانه هم می‌سوزد."],
          ],
        },
      ],
      idea: "هزینهٔ صبر کردن را کنار هزینهٔ تصمیم اشتباه بگذار.",
      task: "برای یک تصمیم معطل، مهلت و شرط بازنگری مشخص کن.",
    },
  },
  {
    id: "judgment",
    aliases: ["judgement", "judgment and decision making"],
    level: 3,
    group: 0,
    en: {
      title: "Judgment",
      person: "Leila · Designer",
      hook: "A prospect wants a live demo. Leila has only real customer screens.",
      branches: [
        {
          move: "Use a blank account",
          result: "The empty charts look broken.",
          choices: [
            [
              "Seed fictional orders",
              "The demo starts late but shows the whole journey.",
            ],
            [
              "Explain the charts verbally",
              "No data leaks. The buyer asks for another demo.",
            ],
          ],
        },
        {
          move: "Use screenshots",
          result: "Leila notices an address under a tooltip.",
          choices: [
            [
              "Rebuild with invented data",
              "The buyer gets a safe walkthrough without live filters.",
            ],
            [
              "Crop to the totals",
              "The buyer can see volume but misses the workflow.",
            ],
          ],
        },
      ],
      idea: "Give irreversible harm more weight than a reversible delay.",
      task: "Before a demo, inspect one screenshot for details someone else owns.",
    },
    fa: {
      title: "قضاوت حرفه‌ای",
      person: "لیلا · طراح",
      hook: "مشتری دموی زنده (Live Demo) می‌خواهد. لیلا فقط صفحه‌های واقعی مشتریان را دارد.",
      branches: [
        {
          move: "با حساب خالی شروع کن",
          result: "نمودارها انگار خراب‌اند.",
          choices: [
            [
              "سفارش ساختگی وارد کن",
              "کمی دیر شروع می‌کنید، ولی کل مسیر دیده می‌شود.",
            ],
            [
              "شفاهی توضیح بده",
              "اطلاعات محفوظ می‌ماند. مشتری یک دموی دیگر می‌خواهد.",
            ],
          ],
        },
        {
          move: "از اسکرین‌شات استفاده کن",
          result: "لیلا زیر راهنمای شناور یک نشانی می‌بیند.",
          choices: [
            [
              "با دادهٔ ساختگی بازطراحی کن",
              "مشتری مسیر را می‌بیند، ولی نمی‌تواند فیلترها را امتحان کند.",
            ],
            ["فقط جمع کل را نشان بده", "حجم فروش پیداست، روش کار گنگ می‌ماند."],
          ],
        },
      ],
      idea: "به آسیبی که جبران نمی‌شود بیشتر از تأخیری که جبران می‌شود وزن بده.",
      task: "قبل از دمو، یک تصویر را برای پیدا کردن اطلاعات دیگران بررسی کن.",
    },
  },
  {
    id: "creative-thinking",
    level: 2,
    group: 0,
    en: {
      title: "Creative thinking",
      person: "Omid · Researcher",
      hook: "Users abandon setup at the empty editor. Omid has one afternoon and no engineers.",
      branches: [
        {
          move: "Start with a sample",
          result: "A tester thinks the example is permanent.",
          choices: [
            [
              "Make a disposable sandbox",
              "She experiments freely and opens her own draft.",
            ],
            [
              "Add a delete hint",
              "She finds delete but worries about losing shared work.",
            ],
          ],
        },
        {
          move: "Skip the editor",
          result: "Omid tries a paper interview instead.",
          choices: [
            [
              "Turn answers into a first draft",
              "A tester edits the draft before the interview ends.",
            ],
            [
              "Send a checklist",
              "Setup feels clearer but the blank page survives.",
            ],
          ],
        },
      ],
      idea: "Change the starting condition before adding instructions.",
      task: "Prototype a version of one task where the first step is already done.",
    },
    fa: {
      title: "تفکر خلاق",
      person: "امید · پژوهشگر تجربهٔ کاربر",
      hook: "کاربران با دیدن ویرایشگر خالی می‌روند. امید فقط یک بعدازظهر وقت دارد و برنامه‌نویسی در دسترس نیست.",
      branches: [
        {
          move: "با نمونه شروع کن",
          result: "کاربر فکر می‌کند نمونه قرار است همان‌جا بماند.",
          choices: [
            [
              "محیط تمرین جدا (Sandbox) بساز",
              "با خیال راحت امتحان می‌کند و پیش‌نویس خودش را می‌سازد.",
            ],
            [
              "دکمهٔ حذف را نشان بده",
              "دکمه را می‌بیند ولی می‌ترسد کار بقیه پاک شود.",
            ],
          ],
        },
        {
          move: "ویرایشگر را کنار بگذار",
          result: "امید با کاغذ و قلم سؤال می‌پرسد.",
          choices: [
            [
              "با جواب‌ها پیش‌نویس بساز",
              "هنوز مصاحبه تمام نشده، کاربر ویرایش را شروع می‌کند.",
            ],
            ["چک‌لیست بفرست", "مراحل روشن‌تر می‌شوند، اما صفحه هنوز سفید است."],
          ],
        },
      ],
      idea: "قبل از اضافه کردن راهنما، نقطهٔ شروع را عوض کن.",
      task: "نمونه‌ای بساز که در آن قدم اول کاربر از قبل انجام شده باشد.",
    },
  },
  {
    id: "strategic-thinking",
    level: 3,
    group: 0,
    en: {
      title: "Strategic thinking",
      person: "Sara · Sales lead",
      hook: "A big contract hinges on a custom export. Sara needs an answer today.",
      branches: [
        {
          move: "Offer a reusable format",
          result: "The buyer needs a legacy column.",
          choices: [
            [
              "Add a mapping rule",
              "Two more buyers use the same mapping tool.",
            ],
            [
              "Change the default",
              "You win the deal and break existing imports.",
            ],
          ],
        },
        {
          move: "Quote a custom build",
          result: "Sara asks who will maintain it.",
          choices: [
            [
              "Price in annual support",
              "The buyer negotiates hard. Maintenance has a budget.",
            ],
            [
              "Include support for free",
              "The deal closes. Next quarter starts with unpaid work.",
            ],
          ],
        },
      ],
      idea: "A roadmap promise includes every future upgrade.",
      task: "Put a maintenance estimate next to a feature estimate.",
    },
    fa: {
      title: "تفکر راهبردی",
      person: "سارا · مدیر فروش",
      hook: "قرارداد بزرگی به یک خروجی سفارشی بستگی دارد. سارا امروز جواب می‌خواهد.",
      branches: [
        {
          move: "قالب مشترک پیشنهاد بده",
          result: "خریدار یک ستون قدیمی لازم دارد.",
          choices: [
            [
              "امکان تطبیق ستون‌ها (Column Mapping) را بده",
              "دو مشتری دیگر هم از همان ابزار استفاده می‌کنند.",
            ],
            [
              "قالب پیش‌فرض را عوض کن",
              "قرارداد بسته می‌شود و ورود دادهٔ مشتریان قبلی به مشکل می‌خورد.",
            ],
          ],
        },
        {
          move: "برای نسخهٔ اختصاصی قیمت بده",
          result: "سارا می‌پرسد نگهداری با کیست؟",
          choices: [
            [
              "پشتیبانی سالانه را حساب کن",
              "مشتری چانه می‌زند، ولی نگهداری بودجه دارد.",
            ],
            [
              "پشتیبانی را رایگان بده",
              "قرارداد بسته می‌شود. فصل بعد با کار بدون دستمزد شروع می‌شود.",
            ],
          ],
        },
      ],
      idea: "قول یک قابلیت، هزینهٔ تغییرات بعدی آن را هم دارد.",
      task: "کنار برآورد یک قابلیت، هزینهٔ نگهداری‌اش را هم بنویس.",
    },
  },
  {
    id: "curiosity",
    level: 1,
    group: 0,
    en: {
      title: "Curiosity",
      person: "Kian · Operations lead",
      hook: "Kian pays for your dashboard and still prints it every morning.",
      branches: [
        {
          move: "Watch the morning shift",
          result: "The printout goes on a warehouse wall.",
          choices: [
            [
              "Try a wall display",
              "The shift sees live counts but cannot write notes.",
            ],
            [
              "Watch the handover too",
              "The notes turn out to be the actual shift assignments.",
            ],
          ],
        },
        {
          move: "Ask what is missing",
          result: "Kian requests a PDF.",
          choices: [
            [
              "Ask to see yesterday’s copy",
              "Handwritten initials reveal a missing assignment step.",
            ],
            [
              "Ship print styles",
              "Paper looks great. Assignments still vanish overnight.",
            ],
          ],
        },
      ],
      idea: "Follow the workaround until you see what job it does.",
      task: "Ask a colleague to show you the last spreadsheet they made outside your app.",
    },
    fa: {
      title: "کنجکاوی",
      person: "کیان · مدیر عملیات",
      hook: "کیان بابت داشبورد (Dashboard) پول می‌دهد، ولی هر صبح از آن پرینت می‌گیرد.",
      branches: [
        {
          move: "شیفت صبح را تماشا کن",
          result: "برگه روی دیوار انبار می‌رود.",
          choices: [
            [
              "نمایشگر دیواری امتحان کن",
              "آمار زنده است، ولی نمی‌شود رویش نوشت.",
            ],
            [
              "تحویل شیفت را هم ببین",
              "معلوم می‌شود با همان یادداشت‌ها کارها را تقسیم می‌کنند.",
            ],
          ],
        },
        {
          move: "بپرس چه کم دارد",
          result: "کیان خروجی PDF می‌خواهد.",
          choices: [
            [
              "برگهٔ دیروز را بخواه",
              "اسم‌های دست‌نویس جای خالی تقسیم کار را نشان می‌دهند.",
            ],
            [
              "چاپ را مرتب کن",
              "برگه زیباست. مسئولیت‌ها هنوز شبانه گم می‌شوند.",
            ],
          ],
        },
      ],
      idea: "روش میان‌بُر کاربر را دنبال کن تا بفهمی چه کاری برایش انجام می‌دهد.",
      task: "از همکارت بخواه آخرین جدولی را که بیرون از برنامه ساخته نشانت بدهد.",
    },
  },
  {
    id: "validation",
    aliases: ["ولیدیشن", "اعتبارسنجی"],
    group: 0,
    level: 2,
    en: {
      title: "Hypothesis validation",
      person: "Noah · Product manager",
      hook: "Signups dip after you add a phone field. Noah wants it gone before the campaign starts.",
      branches: [
        {
          move: "Watch people fill out the form",
          result:
            "One tester hesitates at the phone field. Another never gets the verification text.",
          choices: [
            [
              "Check delivery logs by carrier",
              "One carrier drops the messages. The team fixes delivery and retests before removing the field.",
            ],
            [
              "Rewrite the privacy note",
              "The first tester finishes faster. The second is still waiting for a code.",
            ],
          ],
        },
        {
          move: "Make the field optional for a test group",
          result:
            "More people register, but Noah needs customers who can place an order.",
          choices: [
            [
              "Compare first orders per visitor",
              "More registrations lead to the same number of orders. You move verification to checkout for the next test.",
            ],
            [
              "Pick the version with more signups",
              "The campaign hits its signup target. Support gets a queue of unverifiable orders.",
            ],
          ],
        },
      ],
      idea: "Decide what would disprove your hunch and which result would change your decision.",
      task: "Before your next experiment, write down one rival explanation and a metric that can tell them apart.",
    },
    fa: {
      title: "اعتبارسنجی فرضیه",
      person: "نوح · مدیر محصول",
      hook: "از وقتی شمارهٔ موبایل می‌پرسید، ثبت‌نام کمتر شده. نوح می‌خواهد قبل از شروع کمپین این فیلد را بردارید.",
      branches: [
        {
          move: "ثبت‌نام چند نفر را از نزدیک ببین",
          result:
            "یکی روی فیلد شماره مکث می‌کند. برای نفر بعدی اصلاً پیامک تأیید نمی‌آید.",
          choices: [
            [
              "گزارش تحویل پیامک را به تفکیک اپراتور ببین",
              "پیامک‌های یک اپراتور نمی‌رسند. تیم قبل از حذف فیلد، مشکل ارسال را رفع می‌کند و دوباره تست می‌گیرد.",
            ],
            [
              "توضیح بده چرا شماره می‌خواهید",
              "نفر اول زودتر ثبت‌نام می‌کند. دومی هنوز منتظر کد است.",
            ],
          ],
        },
        {
          move: "برای یک گروه آزمایشی، شماره را اختیاری کن",
          result:
            "ثبت‌نام بالا می‌رود. نوح می‌پرسد «چند نفرشون تونستن خرید کنن؟»",
          choices: [
            [
              "نسبت خریداران بار اول به کل بازدیدکننده‌ها را مقایسه کن",
              "با وجود رشد ثبت‌نام، نسبت خرید ثابت مانده. در آزمایش بعدی تأیید شماره را به مرحلهٔ خرید می‌برید.",
            ],
            [
              "نسخه‌ای را انتخاب کن که ثبت‌نام بیشتری دارد",
              "کمپین به هدفش می‌رسد. پشتیبانی می‌ماند و سفارش‌هایی که نمی‌شود تأییدشان کرد.",
            ],
          ],
        },
      ],
      idea: "قبل از آزمایش مشخص کن چه شواهدی حدست را رد می‌کند و چه نتیجه‌ای تصمیمت را عوض می‌کند.",
      task: "برای یک فرضیه، توضیح رقیب و شاخصی بنویس که فرق این دو را نشان بدهد.",
    },
  },
  {
    id: "communication",
    level: 1,
    group: 1,
    en: {
      title: "Communication",
      person: "Tara · Account manager",
      hook: "Checkout is down. Tara needs a sentence she can send to stores right now.",
      branches: [
        {
          move: "Lead with impact",
          result: "“Can shoppers safely retry?”",
          choices: [
            [
              "Separate knowns from unknowns",
              "Stores pause retries until you verify charges. No duplicate orders.",
            ],
            [
              "Give a repair estimate",
              "Stores reopen on schedule, before payments recover.",
            ],
          ],
        },
        {
          move: "Explain the failed deploy",
          result: "“Do I forward this whole thread?”",
          choices: [
            [
              "Write a customer version",
              "Stores learn to save carts and wait for the next update.",
            ],
            [
              "Send the incident link",
              "Engineers follow along. Store owners hit a login wall.",
            ],
          ],
        },
      ],
      idea: "Write for the next decision your reader has to make.",
      task: "Rewrite a status update with impact, action and the time of the next update.",
    },
    fa: {
      title: "ارتباط مؤثر",
      person: "تارا · مدیر حساب مشتریان",
      hook: "پرداخت قطع شده. تارا همین حالا یک جمله برای فروشگاه‌ها می‌خواهد.",
      branches: [
        {
          move: "اول از اثر قطعی بگو",
          result: "«مشتری دوباره پرداخت کنه؟»",
          choices: [
            [
              "بگو چه چیزی هنوز معلوم نیست",
              "تا بررسی تراکنش‌ها فروشگاه‌ها صبر می‌کنند. سفارش تکراری ندارید.",
            ],
            [
              "زمان تقریبی رفع مشکل (ETA) را بگو",
              "طبق برنامه فروش را شروع می‌کنند، ولی پرداخت هنوز قطع است.",
            ],
          ],
        },
        {
          move: "از استقرار ناموفق نسخه (Deploy) بگو",
          result: "«همهٔ این پیام‌ها رو براشون بفرستم؟»",
          choices: [
            [
              "نسخهٔ مخصوص مشتری بنویس",
              "فروشگاه‌ها سبدها را نگه می‌دارند و منتظر خبر بعدی می‌مانند.",
            ],
            [
              "لینک گزارش فنی را بفرست",
              "مهندس‌ها در جریان‌اند. فروشنده‌ها پشت صفحهٔ ورود می‌مانند.",
            ],
          ],
        },
      ],
      idea: "پیامت را برای تصمیم بعدی خواننده بنویس.",
      task: "یک گزارش وضعیت را با اثر مشکل، اقدام لازم و زمان خبر بعدی بازنویسی کن.",
    },
  },
  {
    id: "active-listening",
    level: 1,
    group: 1,
    en: {
      title: "Active listening",
      person: "Reza · Junior developer",
      hook: "Reza says “fine” in standup. His pull request hasn’t moved in days.",
      branches: [
        {
          move: "Ask privately about the wait",
          result: "“I keep getting opposite comments.”",
          choices: [
            [
              "Reflect what you heard",
              "He corrects you. The issue is who has final say. You name one reviewer.",
            ],
            [
              "Offer to finish it",
              "The change ships. Reza still has two bosses on the next review.",
            ],
          ],
        },
        {
          move: "Walk through the thread together",
          result: "Reza skips a comment marked “obvious.”",
          choices: [
            [
              "Pause at that word",
              "He admits he needs an example. A test makes the rule click.",
            ],
            [
              "Summarize the fixes",
              "He checks off the list but copies the pattern blindly.",
            ],
          ],
        },
      ],
      idea: "Play back your interpretation and leave room for a correction.",
      task: "Before offering advice, ask “What did I miss?” and wait.",
    },
    fa: {
      title: "گوش دادن فعال",
      person: "رضا · برنامه‌نویس تازه‌کار",
      hook: "رضا در استنداپ (Standup) می‌گوید «خوبه»، ولی چند روز است کسی درخواست ادغام کدش (Pull Request) را تأیید نکرده.",
      branches: [
        {
          move: "خصوصی از معطلی بپرس",
          result: "«هر کدوم یه چیز می‌گن.»",
          choices: [
            [
              "برداشتت را با او چک کن",
              "می‌گوید «مشکل اینه که نمی‌دونم حرف آخر رو کی می‌زنه.» یک نفر را برای تأیید نهایی مشخص می‌کنید.",
            ],
            [
              "پیشنهاد بده تمامش کنی",
              "کد منتشر می‌شود. دفعهٔ بعد رضا باز دو رئیس دارد.",
            ],
          ],
        },
        {
          move: "نظرها را با هم مرور کنید",
          result: "رضا از روی کلمهٔ «بدیهی» می‌پرد.",
          choices: [
            [
              "روی همان کلمه مکث کن",
              "می‌گوید مثال لازم دارد. با یک تست موضوع را می‌گیرد.",
            ],
            [
              "اصلاحات را خلاصه کن",
              "فهرست را تمام می‌کند، ولی الگو را طوطی‌وار کپی می‌کند.",
            ],
          ],
        },
      ],
      idea: "برداشتت را به زبان خودت بگو و جا برای اصلاح بگذار.",
      task: "قبل از توصیه بپرس «چی رو جا انداختم؟» و منتظر جواب بمان.",
    },
  },
  {
    id: "empathy",
    level: 1,
    group: 1,
    en: {
      title: "Empathy",
      person: "Ava · On-call engineer",
      hook: "After a night of alerts, Ava goes quiet just before her demo.",
      branches: [
        {
          move: "Offer private options",
          result: "“I want to present. I can’t handle questions.”",
          choices: [
            ["Cover questions", "Ava gets credit and signs off early."],
            [
              "Move the whole demo",
              "She rests but misses the only slot with the director.",
            ],
          ],
        },
        {
          move: "Check the rota",
          result: "Ava is on again tonight.",
          choices: [
            [
              "Arrange a swap with her consent",
              "She keeps the demo and gets a full night off.",
            ],
            [
              "Take her off all shifts",
              "She gets sleep but loses a shift allowance she counted on.",
            ],
          ],
        },
      ],
      idea: "Check which part of the burden someone wants lifted.",
      task: "Offer two specific kinds of help and let the other person choose neither.",
    },
    fa: {
      title: "همدلی",
      person: "آوا · مهندس کشیک (On-call)",
      hook: "هشدارها تمام شب آوا را بیدار نگه داشته‌اند. درست قبل از دمو ساکت می‌شود.",
      branches: [
        {
          move: "خصوصی چند پیشنهاد بده",
          result: "«ارائه رو دوست دارم، حوصلهٔ سؤال ندارم.»",
          choices: [
            ["پرسش‌ها را تو جواب بده", "کار آوا دیده می‌شود و زودتر می‌رود."],
            [
              "کل دمو را جابه‌جا کن",
              "استراحت می‌کند، ولی تنها فرصت ارائه به مدیر را از دست می‌دهد.",
            ],
          ],
        },
        {
          move: "برنامهٔ کشیک را ببین",
          result: "امشب هم نوبت آواست.",
          choices: [
            [
              "با رضایتش شیفت را عوض کن",
              "ارائه را انجام می‌دهد و شب استراحت می‌کند.",
            ],
            [
              "همهٔ کشیک‌هایش را بردار",
              "خوابش جبران می‌شود، ولی روی اضافه‌کار حساب کرده بود.",
            ],
          ],
        },
      ],
      idea: "بپرس کدام بخش کار را می‌خواهد سبک‌تر کند.",
      task: "دو کمک مشخص پیشنهاد بده و راه رد کردن هر دو را باز بگذار.",
    },
  },
  {
    id: "teamwork",
    aliases: ["تیم ورک"],
    level: 1,
    group: 1,
    en: {
      title: "Teamwork",
      person: "Dan · QA engineer",
      hook: "Dan has one hour to test a release and three teams waiting.",
      branches: [
        {
          move: "Split by screen",
          result: "Nobody owns the jump from cart to bank.",
          choices: [
            [
              "Assign a journey owner",
              "Dan catches a broken redirect at the boundary.",
            ],
            [
              "Merge screen reports",
              "Every screen passes. The payment journey fails.",
            ],
          ],
        },
        {
          move: "Pair on checkout",
          result: "Two minor screens go untested.",
          choices: [
            [
              "Flag them in release notes",
              "Support prepares a workaround. Checkout holds.",
            ],
            [
              "Hold for full coverage",
              "The release misses its slot but catches a settings bug.",
            ],
          ],
        },
      ],
      idea: "Explicitly assign the spaces between jobs.",
      task: "Name the person checking one handoff in your next release.",
    },
    fa: {
      title: "کار تیمی",
      person: "دانیال · مهندس تضمین کیفیت (QA)",
      hook: "دانیال یک ساعت برای تست وقت دارد و سه تیم منتظرند.",
      branches: [
        {
          move: "صفحه‌ها را تقسیم کن",
          result: "مسیر سبد تا بانک صاحب ندارد.",
          choices: [
            [
              "یک نفر کل مسیر را چک کند",
              "دانیال لینک خراب درگاه را پیدا می‌کند.",
            ],
            [
              "گزارش صفحه‌ها را جمع کن",
              "تک‌تک صفحه‌ها سالم‌اند. مسیر پرداخت خراب است.",
            ],
          ],
        },
        {
          move: "دونفری روی پرداخت کار کنید",
          result: "دو صفحهٔ فرعی تست نمی‌شوند.",
          choices: [
            [
              "در یادداشت انتشار (Release Notes) بنویس",
              "پشتیبانی راه جایگزین آماده می‌کند. پرداخت سالم است.",
            ],
            [
              "تا تست کامل صبر کن",
              "فرصت انتشار از دست می‌رود، ولی باگ تنظیمات پیدا می‌شود.",
            ],
          ],
        },
      ],
      idea: "فاصلهٔ بین وظیفه‌ها هم مسئول می‌خواهد.",
      task: "برای بررسی یکی از تحویل‌های بین دو تیم یک نفر مشخص کن.",
    },
  },
  {
    id: "collaboration",
    aliases: ["همکاری تیمی"],
    level: 2,
    group: 1,
    en: {
      title: "Collaboration",
      person: "Yas · API designer",
      hook: "Mobile and web disagree on what “empty” means. Yas freezes the API at noon.",
      branches: [
        {
          move: "Bring example responses",
          result: "Mobile caches an empty list as final.",
          choices: [
            [
              "Write a shared contract test",
              "Both clients now distinguish loading from empty.",
            ],
            [
              "Document the exception",
              "Web ships. Mobile misses the footnote.",
            ],
          ],
        },
        {
          move: "Sketch the user states",
          result: "Yas spots a missing offline state.",
          choices: [
            [
              "Add an explicit status",
              "Both teams handle airplane mode. Freeze slips an hour.",
            ],
            [
              "Leave it to each client",
              "The API freezes on time. Offline users see conflicting messages.",
            ],
          ],
        },
      ],
      idea: "Work on one artifact both teams can challenge.",
      task: "Bring a failing example to your next interface discussion.",
    },
    fa: {
      title: "همکاری بین تیم‌ها",
      person: "یاس · طراح API",
      hook: "وب و موبایل از «خالی» دو برداشت دارند. ظهر قرارداد API نهایی می‌شود.",
      branches: [
        {
          move: "نمونهٔ پاسخ بیاور",
          result:
            "اپ موبایل فهرست خالی را به‌عنوان نتیجهٔ نهایی در Cache نگه می‌دارد.",
          choices: [
            [
              "برای قرارداد API تست مشترک بنویسید",
              "هر دو تیم فرق بارگذاری و خالی بودن را تشخیص می‌دهند.",
            ],
            [
              "استثنا را مستند کن",
              "وب منتشر می‌شود. تیم موبایل پاورقی را نمی‌بیند.",
            ],
          ],
        },
        {
          move: "حالت‌های کاربر را بکشید",
          result: "یاس متوجه می‌شود حالت آفلاین جا مانده.",
          choices: [
            [
              "وضعیت را صریح اضافه کنید",
              "حالت پرواز درست می‌شود. تحویل یک ساعت عقب می‌افتد.",
            ],
            [
              "به هر تیم واگذار کن",
              "قرارداد به‌موقع آماده می‌شود. کاربر آفلاین دو پیام متفاوت می‌بیند.",
            ],
          ],
        },
      ],
      idea: "روی نمونه‌ای کار کنید که هر دو تیم بتوانند ایرادش را نشان دهند.",
      task: "جلسهٔ بعدی یک نمونهٔ ناسازگار از ارتباط دو سیستم بیاور.",
    },
  },
  {
    id: "feedback",
    aliases: ["فیدبک"],
    level: 2,
    group: 1,
    en: {
      title: "Giving and receiving feedback",
      person: "Nika · Reviewer",
      hook: "Nika calls your patch “a maze” in a public review.",
      branches: [
        {
          move: "Ask where she got lost",
          result: "“The third nested condition.”",
          choices: [
            ["Extract a named check", "Nika follows the logic and approves."],
            [
              "Explain each condition",
              "She understands today. Tomorrow’s reader still needs a tour.",
            ],
          ],
        },
        {
          move: "Discuss the wording privately",
          result: "“I was rushing. How should I put it?”",
          choices: [
            [
              "Model a specific comment",
              "She rewrites it around the branch and its risk.",
            ],
            [
              "Ask for softer language",
              "The comment becomes “a bit tricky.” You still need a location.",
            ],
          ],
        },
      ],
      idea: "Separate the useful signal from the delivery. Give a concrete example of both.",
      task: "Rewrite one vague review comment as observation, impact and request.",
    },
    fa: {
      title: "بازخورد دادن و گرفتن",
      person: "نیکا · بازبین کد",
      hook: "نیکا موقع بازبینی کد (Code Review) جلوی همه نوشته «اینجا هزارتوئه».",
      branches: [
        {
          move: "بپرس کجا گم شد",
          result: "«شرط تو‌در‌توی سوم.»",
          choices: [
            [
              "شرط را به تابعی با اسم روشن تبدیل کن",
              "نیکا منطق را می‌فهمد و تأیید می‌کند.",
            ],
            [
              "شرط‌ها را توضیح بده",
              "امروز فهمید. خوانندهٔ فردا باز راهنما می‌خواهد.",
            ],
          ],
        },
        {
          move: "خصوصی از لحنش بگو",
          result: "«عجله داشتم. چی بنویسم بهتره؟»",
          choices: [
            [
              "یک نظر دقیق مثال بزن",
              "نظرش را با اشاره به شرط و خطرش بازنویسی می‌کند.",
            ],
            [
              "لحن ملایم‌تر بخواه",
              "حالا نوشته «کمی پیچیده‌ست». هنوز معلوم نیست کجا.",
            ],
          ],
        },
      ],
      idea: "محتوای بازخورد (Feedback) را از لحنش جدا کن. برای هر دو مثال مشخص بده.",
      task: "یک نظر مبهم را با مشاهده، اثر و درخواست بازنویسی کن.",
    },
  },
  {
    id: "mentoring",
    level: 2,
    group: 1,
    en: {
      title: "Coaching and mentoring",
      person: "Arman · Intern",
      hook: "Arman asks you to fix his flaky test before his first demo.",
      branches: [
        {
          move: "Ask for a prediction",
          result: "He suspects the clock.",
          choices: [
            [
              "Let him freeze time",
              "He reproduces the failure and explains the fix on stage.",
            ],
            ["Show your helper", "The test passes. He cannot explain why."],
          ],
        },
        {
          move: "Pair at his keyboard",
          result: "He hands you the mouse.",
          choices: [
            [
              "Narrate one run, then swap",
              "He finds a race on the second run.",
            ],
            [
              "Finish the patch",
              "The demo goes smoothly. The next flaky test lands with you.",
            ],
          ],
        },
      ],
      idea: "Hand back the part that requires judgment.",
      task: "Ask a learner to predict the next output before running code.",
    },
    fa: {
      title: "مربیگری و منتورینگ",
      person: "آرمان · کارآموز",
      hook: "آرمان قبل از اولین دمو می‌خواهد تست ناپایدارش (Flaky Test) را درست کنی.",
      branches: [
        {
          move: "حدسش را بپرس",
          result: "به ساعت سیستم شک دارد.",
          choices: [
            [
              "بگذار زمان را ثابت کند",
              "خطا را بازسازی می‌کند و راه‌حل را روی صحنه توضیح می‌دهد.",
            ],
            ["تابع کمکی خودت را بده", "تست سبز شد. دلیلش را نمی‌داند."],
          ],
        },
        {
          move: "کنارش بنشین",
          result: "ماوس را به دستت می‌دهد.",
          choices: [
            [
              "یک بار توضیح بده، بعد جابه‌جا شوید",
              "بار دوم خودش تداخل دو عملیات را پیدا می‌کند.",
            ],
            [
              "اصلاح را تمام کن",
              "دمو خوب پیش می‌رود. تست بعدی هم به تو می‌رسد.",
            ],
          ],
        },
      ],
      idea: "بخشی را که نیاز به قضاوت دارد به یادگیرنده برگردان.",
      task: "قبل از اجرای کد از همکارت بخواه خروجی را حدس بزند.",
    },
  },
  {
    id: "conflict",
    level: 3,
    group: 1,
    en: {
      title: "Conflict mitigation",
      person: "Sima · Tech lead",
      hook: "A review thread hits forty replies. Sima wants a merge before lunch.",
      branches: [
        {
          move: "Call a short meeting",
          result: "Both authors start defending their libraries.",
          choices: [
            [
              "Agree on a memory limit",
              "A benchmark settles the argument. Lunch survives.",
            ],
            [
              "Take a vote",
              "The bigger team wins. The smaller team forks the code.",
            ],
          ],
        },
        {
          move: "Pause the thread",
          result: "Sima worries silence means a veto.",
          choices: [
            [
              "Set a decision time and owner",
              "The authors submit trade-offs and accept the ruling.",
            ],
            [
              "Wait for tempers to cool",
              "The thread quiets down. The release waits too.",
            ],
          ],
        },
      ],
      idea: "Move the disagreement onto a criterion both sides accept.",
      task: "In one disagreement, ask what evidence would change each person’s mind.",
    },
    fa: {
      title: "مدیریت تعارض",
      person: "سیما · راهبر فنی",
      hook: "بحث روی PR به چهل پیام رسیده. سیما قبل از ناهار تأیید می‌خواهد.",
      branches: [
        {
          move: "جلسهٔ کوتاه بگذار",
          result: "هر کس از کتابخانهٔ خودش دفاع می‌کند.",
          choices: [
            [
              "روی سقف حافظه توافق کنید",
              "تست مصرف حافظه تکلیف را روشن می‌کند. ناهار نجات پیدا کرد.",
            ],
            ["رأی بگیرید", "تیم بزرگ‌تر می‌برد. تیم کوچک‌تر نسخهٔ جدا می‌سازد."],
          ],
        },
        {
          move: "بحث را متوقف کن",
          result: "سیما سکوت را نشانهٔ مخالفت می‌بیند.",
          choices: [
            [
              "زمان و مسئول تصمیم را مشخص کن",
              "طرفین مزایا و معایب را می‌نویسند و تصمیم را می‌پذیرند.",
            ],
            ["صبر کن فضا آرام شود", "بحث می‌خوابد. انتشار هم همین‌طور."],
          ],
        },
      ],
      idea: "اختلاف را به معیاری برگردان که هر دو طرف قبول دارند.",
      task: "در یک اختلاف بپرس چه مدرکی نظر هر طرف را عوض می‌کند.",
    },
  },
  {
    id: "negotiation",
    level: 3,
    group: 1,
    en: {
      title: "Negotiation",
      person: "Parsa · Buyer",
      hook: "Parsa wants the full migration by Friday for half your quote.",
      branches: [
        {
          move: "Ask what Friday unlocks",
          result: "“Our auditor needs read access.”",
          choices: [
            [
              "Offer a read-only snapshot",
              "The audit goes ahead. Migration keeps its budget.",
            ],
            [
              "Offer weekend work",
              "Friday is still tight and overtime eats the margin.",
            ],
          ],
        },
        {
          move: "Ask which data matters",
          result: "Only active accounts are urgent.",
          choices: [
            [
              "Split the quote by phase",
              "Active accounts move first with a funded archive phase.",
            ],
            [
              "Drop archives from scope",
              "The price works. Support loses access to old disputes.",
            ],
          ],
        },
      ],
      idea: "Find the constraint behind the demand before conceding on price.",
      task: "Ask which deadline, feature or cost can move in a real request.",
    },
    fa: {
      title: "مذاکره",
      person: "پارسا · خریدار",
      hook: "پارسا انتقال کامل داده‌ها (Migration) را تا جمعه با نصف قیمت می‌خواهد.",
      branches: [
        {
          move: "بپرس جمعه چه خبر است",
          result: "«حسابرس دسترسی خواندن می‌خواد.»",
          choices: [
            [
              "نسخهٔ فقط‌خواندنی پیشنهاد بده",
              "حسابرسی انجام می‌شود و بودجهٔ انتقال حفظ می‌شود.",
            ],
            [
              "آخر هفته کار کن",
              "زمان هنوز کم است و اضافه‌کاری سود را می‌خورد.",
            ],
          ],
        },
        {
          move: "بپرس کدام داده‌ها مهم‌اند",
          result: "فقط حساب‌های فعال عجله دارند.",
          choices: [
            [
              "قیمت مرحله‌ای بده",
              "حساب‌های فعال منتقل می‌شوند و مرحلهٔ بایگانی بودجه دارد.",
            ],
            [
              "بایگانی را حذف کن",
              "قیمت مناسب می‌شود. پشتیبانی سوابق اختلاف‌ها را از دست می‌دهد.",
            ],
          ],
        },
      ],
      idea: "قبل از تخفیف بفهم پشت درخواست چه محدودیتی هست.",
      task: "در یک درخواست واقعی بپرس کدام‌یک از زمان، امکانات یا هزینه قابل تغییر است.",
    },
  },
  {
    id: "relationships",
    level: 1,
    group: 1,
    en: {
      title: "Relationship building",
      person: "Hana · Platform engineer",
      hook: "You need a favor from Hana. Your last three messages were also emergencies.",
      branches: [
        {
          move: "Acknowledge the pattern",
          result: "“I can spare ten minutes.”",
          choices: [
            [
              "Bring a minimal example",
              "She spots the setting and asks you to publish the fix.",
            ],
            [
              "Give her the full history",
              "Time runs out before she sees the error.",
            ],
          ],
        },
        {
          move: "Use office hours",
          result: "The queue is full.",
          choices: [
            [
              "Post your findings for others",
              "A peer solves it. Hana links your notes next week.",
            ],
            [
              "Book next week",
              "You protect her time but miss the integration window.",
            ],
          ],
        },
      ],
      idea: "Make each request leave something useful behind.",
      task: "Close an old help thread with the fix and credit the person who helped.",
    },
    fa: {
      title: "رابطه‌سازی",
      person: "هانا · مهندس زیرساخت",
      hook: "از هانا کمک می‌خواهی. سه پیام قبلی‌ات هم فوری بوده‌اند.",
      branches: [
        {
          move: "به این تکرار اشاره کن",
          result: "«ده دقیقه وقت دارم.»",
          choices: [
            [
              "کوچک‌ترین نمونهٔ خطا را ببر",
              "تنظیم اشتباه را می‌بیند و می‌خواهد راه‌حل را منتشر کنی.",
            ],
            ["کل ماجرا را تعریف کن", "وقت قبل از دیدن خطا تمام می‌شود."],
          ],
        },
        {
          move: "به جلسهٔ رفع اشکال (Office Hours) برو",
          result: "صف پر است.",
          choices: [
            [
              "یافته‌هایت را برای بقیه بنویس",
              "همکاری مشکل را حل می‌کند. هفتهٔ بعد هانا به یادداشتت لینک می‌دهد.",
            ],
            [
              "برای هفتهٔ بعد وقت بگیر",
              "وقت هانا حفظ می‌شود، ولی فرصت اتصال دو سیستم می‌گذرد.",
            ],
          ],
        },
      ],
      idea: "از هر درخواست کمک چیزی مفید برای نفر بعد باقی بگذار.",
      task: "زیر یک پرسش قدیمی راه‌حل را بنویس و از کسی که کمک کرد نام ببر.",
    },
  },
  {
    id: "public-speaking",
    level: 2,
    group: 1,
    en: {
      title: "Public speaking",
      person: "Amir · Conference host",
      hook: "Your live demo freezes. Amir signals three minutes left.",
      branches: [
        {
          move: "Tell the user story",
          result: "Someone asks to see the result.",
          choices: [
            [
              "Show a saved run and label it",
              "The audience sees the payoff and knows it was recorded.",
            ],
            [
              "Describe the architecture",
              "Engineers take notes. The buyer still wants proof.",
            ],
          ],
        },
        {
          move: "Try a restart",
          result: "The room watches a progress bar.",
          choices: [
            [
              "Invite a prediction",
              "People debate the output until the app returns.",
            ],
            [
              "Narrate the boot log",
              "The app returns just as Amir takes the mic.",
            ],
          ],
        },
      ],
      idea: "Keep the audience’s question alive when the screen fails.",
      task: "Rehearse the point of your demo in thirty seconds without slides.",
    },
    fa: {
      title: "سخنرانی و ارائه",
      person: "امیر · مجری رویداد",
      hook: "دموی زنده هنگ کرده. امیر سه انگشت نشان می‌دهد. سه دقیقه مانده.",
      branches: [
        {
          move: "ماجرای کاربر را بگو",
          result: "یکی می‌خواهد نتیجه را ببیند.",
          choices: [
            [
              "بگو ضبط‌شده است و فیلم را پخش کن",
              "هم نتیجه را می‌بینند هم می‌دانند زنده نیست.",
            ],
            [
              "معماری را توضیح بده",
              "مهندس‌ها یادداشت برمی‌دارند. خریدار هنوز مدرک می‌خواهد.",
            ],
          ],
        },
        {
          move: "دوباره اجرا کن",
          result: "همه به نوار پیشرفت خیره‌اند.",
          choices: [
            [
              "بخواه نتیجه را حدس بزنند",
              "تا برنامه بالا بیاید، بحث راه افتاده.",
            ],
            [
              "لاگ راه‌اندازی (Log) را بخوان",
              "برنامه درست وقتی برمی‌گردد که امیر میکروفن را می‌گیرد.",
            ],
          ],
        },
      ],
      idea: "وقتی تصویر از دست می‌رود، سؤال مخاطب را زنده نگه دار.",
      task: "اصل دمویت را در سی ثانیه بدون اسلاید تمرین کن.",
    },
  },
  {
    id: "leadership",
    level: 3,
    group: 1,
    en: {
      title: "Leadership and influence",
      person: "Roya · Staff engineer",
      hook: "Roya wants safer releases. Nobody volunteers for the first canary deploy.",
      branches: [
        {
          move: "Offer your service first",
          result: "“What if the pilot fails?”",
          choices: [
            [
              "Rehearse a rollback publicly",
              "Another team signs up after seeing recovery work.",
            ],
            [
              "Promise personal coverage",
              "The pilot succeeds. Nobody will try it while you are away.",
            ],
          ],
        },
        {
          move: "Invite a skeptic to design it",
          result: "He asks for a stop button.",
          choices: [
            [
              "Give on-call the switch",
              "The skeptic runs the pilot and shares the playbook.",
            ],
            [
              "Keep approval central",
              "Leads feel safe. On-call still refuses the pilot.",
            ],
          ],
        },
      ],
      idea: "Put control of a risk near the people carrying it.",
      task: "Ask a reluctant teammate which safeguard would let them try a change.",
    },
    fa: {
      title: "رهبری و اثرگذاری",
      person: "رؤیا · مهندس ارشد",
      hook: "رؤیا انتشار کم‌خطرتر می‌خواهد. کسی برای اولین انتشار تدریجی (Canary Release) داوطلب نیست.",
      branches: [
        {
          move: "سرویس خودت را پیشنهاد بده",
          result: "«اگه خراب شد چی؟»",
          choices: [
            [
              "بازگشت به نسخهٔ قبل (Rollback) را جلوی همه تمرین کن",
              "با دیدن بازگشت موفق، یک تیم دیگر داوطلب می‌شود.",
            ],
            [
              "قول بده خودت مراقبی",
              "آزمایش موفق است، ولی در غیابت کسی حاضر به تکرارش نیست.",
            ],
          ],
        },
        {
          move: "از یک مخالف برای طراحی دعوت کن",
          result: "دکمهٔ توقف می‌خواهد.",
          choices: [
            [
              "اختیار توقف را به کشیک بده",
              "همان منتقد آزمایش را اجرا می‌کند و روشش را می‌نویسد.",
            ],
            [
              "تأیید را پیش مدیران نگه دار",
              "مدیران خیالشان راحت است. کشیک هنوز قبول نمی‌کند.",
            ],
          ],
        },
      ],
      idea: "اختیار کنترل خطر را به کسی نزدیک کن که بارش را به دوش می‌کشد.",
      task: "از همکار مردد بپرس چه تدبیری امتحان کردن تغییر را برایش ممکن می‌کند.",
    },
  },
  {
    id: "humility",
    aliases: ["تواضع"],
    group: 1,
    level: 2,
    en: {
      title: "Intellectual humility",
      person: "Lina · Junior engineer",
      hook: "You just told the team that duplicate charges are impossible. Lina posts two receipts.",
      branches: [
        {
          move: "Ask Lina to walk you through the receipts",
          result: "Both share an order ID. The timestamps are a second apart.",
          choices: [
            [
              "Reproduce the retry together",
              "A timeout bypasses your check. Lina adds the regression test and you correct your claim in the thread.",
            ],
            [
              "Check only the daily totals",
              "The totals balance after an automatic refund. The second charge still tied up a customer’s cash.",
            ],
          ],
        },
        {
          move: "Retract the claim and pause rollout",
          result: "Lina asks whether you have ruled out two separate orders.",
          choices: [
            [
              "Ask what would distinguish the cases",
              "She finds a shared payment key. You isolate the affected flow and restart the rest.",
            ],
            [
              "Wait for a full audit",
              "You avoid further charges but block unaffected stores for the afternoon.",
            ],
          ],
        },
      ],
      idea: "Say which part of your claim is now uncertain. Give the person who spotted it room to test it with you.",
      task: "Revisit one confident comment. Add the evidence that would make you change your mind.",
    },
    fa: {
      title: "فروتنی فکری",
      person: "لینا · برنامه‌نویس تازه‌کار",
      hook: "همین الان به تیم گفتی «محاله دوبار پول کم بشه». لینا دو رسید می‌فرستد.",
      branches: [
        {
          move: "از لینا بخواه رسیدها را توضیح بدهد",
          result: "شناسهٔ سفارش یکی است. زمان دو پرداخت فقط یک ثانیه فرق دارد.",
          choices: [
            [
              "با هم درخواست مجدد را بازسازی کنید",
              "وقتی مهلت پاسخ تمام می‌شود (Timeout)، بررسی تو جا می‌افتد. لینا برایش تست می‌نویسد و تو حرفت را همان‌جا اصلاح می‌کنی.",
            ],
            [
              "جمع تراکنش‌های روز را چک کن",
              "بعد از بازپرداخت خودکار، حساب‌ها ترازند. پول مشتری مدتی دو بار کم شده بود.",
            ],
          ],
        },
        {
          move: "حرفت را پس بگیر و انتشار را نگه دار",
          result: "لینا می‌پرسد «مطمئنیم دو تا سفارش جدا نبوده؟»",
          choices: [
            [
              "بپرس چطور می‌شود فرقشان را فهمید",
              "لینا کلید مشترک پرداخت را پیدا می‌کند. فقط همان مسیر را می‌بندید و بقیهٔ سرویس راه می‌افتد.",
            ],
            [
              "تا بررسی کامل صبر کن",
              "پرداخت تکراری دیگری ندارید، ولی فروشگاه‌های سالم هم تمام بعدازظهر معطل می‌شوند.",
            ],
          ],
        },
      ],
      idea: "دقیق بگو به کدام بخش حرفت شک کرده‌ای. به کسی که ایراد را دیده فرصت بده همراهت آن را بررسی کند.",
      task: "به یکی از نظرهایی که با قطعیت نوشته‌ای برگرد. اضافه کن چه شواهدی نظرت را عوض می‌کند.",
    },
  },
  {
    id: "emotional-validation",
    aliases: ["اعتباربخشی هیجانی", "تأیید احساسات"],
    group: 1,
    level: 1,
    en: {
      title: "Emotional validation",
      person: "Kimi · Designer",
      hook: "“They cut my demo again. Engineering clearly wants me out.” Kimi is still on the call.",
      branches: [
        {
          move: "“You worked all week and lost your slot. Is that what hurts?”",
          result: "“It’s that nobody told me. I found out on the call.”",
          choices: [
            [
              "Ask whether she wants company or a plan",
              "Kimi asks you to stay while she writes a request for advance notice. She leaves the motive out.",
            ],
            [
              "Find another slot right away",
              "She gets time tomorrow but asks who will tell her if the agenda changes again.",
            ],
          ],
        },
        {
          move: "Ask to look at the agenda history",
          result:
            "The meeting ran over. Kimi closes her laptop. “I know. It still stings.”",
          choices: [
            [
              "Acknowledge the surprise and listen",
              "She tells you this happened twice before. Together you ask the host for a notification rule.",
            ],
            [
              "Share the overtime notes with her",
              "The timing makes sense now. She takes the next concern to someone else.",
            ],
          ],
        },
      ],
      idea: "You can take a feeling seriously while leaving someone else’s motives open. Let the speaker correct your reading.",
      task: "In one conversation, name the impact you heard and ask if you got it right before offering a fix.",
    },
    fa: {
      title: "به‌رسمیت شناختن احساسات",
      person: "کیمیا · طراح",
      hook: "کیمیا بعد از جلسه هنوز آنلاین است. «باز دموی منو حذف کردن. تیم فنی نمی‌خواد من باشم.»",
      branches: [
        {
          move: "«یه هفته وقت گذاشتی و نوبتت پرید. این ناراحتت کرد؟»",
          result: "«بیشتر اینکه کسی خبر نداد. توی جلسه فهمیدم.»",
          choices: [
            [
              "«می‌خوای فقط گوش بدم یا با هم راهی پیدا کنیم؟»",
              "کیمیا می‌خواهد کنارش بمانی تا درخواست اطلاع‌رسانی بنویسد. دربارهٔ نیت دیگران حدسی نمی‌زند.",
            ],
            [
              "فوری یک نوبت دیگر پیدا کن",
              "فردا وقت دارد، ولی هنوز می‌پرسد «اگه دوباره برنامه عوض شه کی بهم می‌گه؟»",
            ],
          ],
        },
        {
          move: "پیشنهاد بده برنامهٔ جلسه را با هم ببینید",
          result:
            "جلسه طول کشیده بود. کیمیا لپ‌تاپ را می‌بندد. «می‌دونم، بازم بهم برخورد.»",
          choices: [
            [
              "از غافلگیر شدنش بگو و گوش بده",
              "می‌گوید دو بار دیگر هم همین اتفاق افتاده. از برگزارکننده می‌خواهید تغییر برنامه را زودتر خبر بدهد.",
            ],
            [
              "زمان‌بندی بخش‌ها را برایش بفرست",
              "دلیل کمبود وقت روشن می‌شود. دفعهٔ بعد کیمیا نگرانی‌اش را با کس دیگری در میان می‌گذارد.",
            ],
          ],
        },
      ],
      idea: "می‌توانی ناراحتی کسی را جدی بگیری و همچنان دربارهٔ نیت دیگران مطمئن نباشی. بگذار برداشتت را اصلاح کند.",
      task: "قبل از پیشنهاد راه‌حل، به زبان خودت بگو چه چیزی طرف مقابل را ناراحت کرده و بپرس درست فهمیدی یا نه.",
    },
  },
  {
    id: "ownership",
    aliases: ["اونرشیپ"],
    level: 1,
    group: 2,
    en: {
      title: "Ownership",
      person: "Aria · Support agent",
      hook: "Aria finds a stuck refund between billing and payments. Both teams closed their tickets.",
      branches: [
        {
          move: "Own the customer update",
          result: "Aria needs a time to call back.",
          choices: [
            [
              "Book a check-in before close",
              "The refund is pending, but the customer stops chasing teams.",
            ],
            [
              "Wait for settlement",
              "The money arrives after another angry call.",
            ],
          ],
        },
        {
          move: "Trace the handoff",
          result: "Billing sent the wrong reference.",
          choices: [
            [
              "Stay until payments confirms",
              "The transfer clears and Aria closes the loop.",
            ],
            [
              "Reopen billing’s ticket",
              "The reference is fixed. Payments never retries.",
            ],
          ],
        },
      ],
      idea: "Own the gap until the next person explicitly picks it up.",
      task: "Follow one handoff through to confirmation from the recipient.",
    },
    fa: {
      title: "مالکیت کار",
      person: "آریا · کارشناس پشتیبانی",
      hook: "بازپرداخت مشتری (Refund) بین تیم مالی و تیم پرداخت گیر کرده. هر دو تیم تیکت را بسته‌اند.",
      branches: [
        {
          move: "خبر دادن به مشتری را قبول کن",
          result: "آریا ساعت تماس می‌خواهد.",
          choices: [
            [
              "قبل از پایان روز پیگیری بگذار",
              "پول هنوز نرسیده، ولی مشتری دیگر دنبال تیم‌ها نمی‌دود.",
            ],
            ["تا تسویه صبر کن", "بعد از یک تماس عصبانی دیگر پول می‌رسد."],
          ],
        },
        {
          move: "مسیر تحویل کار (Handoff) را بررسی کن",
          result: "مالی شناسهٔ اشتباه فرستاده.",
          choices: [
            [
              "تأیید پرداخت را هم بگیر",
              "پول می‌رسد و آریا به مشتری خبر می‌دهد.",
            ],
            [
              "تیکت مالی را باز کن",
              "شناسه درست می‌شود، ولی پرداخت تکرار نمی‌شود.",
            ],
          ],
        },
      ],
      idea: "تا نفر بعدی صریحاً مسئولیت را نپذیرفته، پیگیری با توست.",
      task: "یک تحویل را تا تأیید گیرنده دنبال کن.",
    },
  },
  {
    id: "accountability",
    level: 2,
    group: 2,
    en: {
      title: "Accountability",
      person: "Laleh · Engineering manager",
      hook: "Your estimate missed a data migration. Laleh has already promised Friday.",
      branches: [
        {
          move: "Correct the estimate now",
          result: "“What can I still promise?”",
          choices: [
            [
              "Separate preview from rollout",
              "Clients see a preview Friday and book migration slots.",
            ],
            [
              "Give one padded date",
              "You gain time but lose the preview opportunity.",
            ],
          ],
        },
        {
          move: "Run a sample migration first",
          result: "It takes all morning and reveals bad rows.",
          choices: [
            [
              "Share the sample and a range",
              "Laleh replans with evidence and little notice.",
            ],
            [
              "Extrapolate the average",
              "Large tenants blow past your second estimate.",
            ],
          ],
        },
      ],
      idea: "State what you missed and how it changes the next commitment.",
      task: "Add one explicit assumption to an estimate and name who will check it.",
    },
    fa: {
      title: "پاسخ‌گویی",
      person: "لاله · مدیر مهندسی",
      hook: "زمان انتقال داده‌ها (Migration) را در برآوردت حساب نکردی. لاله برای جمعه قول داده.",
      branches: [
        {
          move: "همین حالا برآورد را اصلاح کن",
          result: "«هنوز چه قولی می‌تونم بدم؟»",
          choices: [
            [
              "نمایش اولیه را از انتشار جدا کن",
              "مشتری جمعه پیش‌نمایش می‌بیند و برای انتقال وقت می‌گیرد.",
            ],
            [
              "یک تاریخ با حاشیهٔ امن بده",
              "وقت می‌خری، ولی فرصت نمایش از دست می‌رود.",
            ],
          ],
        },
        {
          move: "اول یک نمونه منتقل کن",
          result: "تمام صبح طول می‌کشد و رکوردهای خراب پیدا می‌شوند.",
          choices: [
            [
              "نمونه و بازهٔ زمانی را بده",
              "لاله با مدرک و فرصت کم برنامه را تغییر می‌دهد.",
            ],
            [
              "میانگین را تعمیم بده",
              "حساب‌های بزرگ از برآورد دوم هم عبور می‌کنند.",
            ],
          ],
        },
      ],
      idea: "بگو چه چیزی جا افتاد و تعهد بعدی چطور تغییر می‌کند.",
      task: "یک فرض برآوردت را بنویس و مسئول بررسی‌اش را مشخص کن.",
    },
  },
  {
    id: "proactivity",
    level: 1,
    group: 2,
    en: {
      title: "Proactivity",
      person: "Nima · Infrastructure lead",
      hook: "A certificate expires during the holidays. Nima’s calendar is already out of office.",
      branches: [
        {
          move: "Find the backup owner",
          result: "The backup has never renewed one.",
          choices: [
            [
              "Rehearse on staging",
              "A missing permission surfaces while admins are still online.",
            ],
            [
              "Send the runbook",
              "They know the steps but discover the lockout on holiday.",
            ],
          ],
        },
        {
          move: "Open a renewal request",
          result: "The queue says next week.",
          choices: [
            [
              "Attach expiry and impact",
              "The duty manager moves it ahead of the freeze.",
            ],
            [
              "Set a personal reminder",
              "You remember on time. The approver is on a plane.",
            ],
          ],
        },
      ],
      idea: "Work backward from the last day someone can still help.",
      task: "Check the next expiry in your service and verify its backup owner.",
    },
    fa: {
      title: "پیش‌قدم شدن",
      person: "نیما · مسئول زیرساخت",
      hook: "گواهی وسط تعطیلات منقضی می‌شود. نیما مرخصی است.",
      branches: [
        {
          move: "جانشین را پیدا کن",
          result: "تا حالا تمدید نکرده.",
          choices: [
            [
              "در محیط آزمایشی (Staging) تمرین کنید",
              "تا مدیران آنلاین‌اند نقص دسترسی پیدا می‌شود.",
            ],
            [
              "راهنما را بفرست",
              "مراحل را بلد است، ولی روز تعطیل به در بسته می‌خورد.",
            ],
          ],
        },
        {
          move: "درخواست تمدید ثبت کن",
          result: "نوبت هفتهٔ بعد است.",
          choices: [
            [
              "تاریخ انقضا و اثرش را اضافه کن",
              "مدیر کشیک قبل از توقف تغییرات رسیدگی می‌کند.",
            ],
            [
              "یادآور شخصی بگذار",
              "به‌موقع یادت می‌آید. تأییدکننده در هواپیماست.",
            ],
          ],
        },
      ],
      idea: "از آخرین روزی که کسی می‌تواند کمک کند به عقب برنامه بریز.",
      task: "نزدیک‌ترین انقضای سرویس و جانشین مسئولش را بررسی کن.",
    },
  },
  {
    id: "adaptability",
    level: 2,
    group: 2,
    en: {
      title: "Adaptability",
      person: "Dina · Product manager",
      hook: "Dina swaps search for export halfway through the sprint. Search is nearly done.",
      branches: [
        {
          move: "Ask what changed",
          result: "A client needs a file for audit.",
          choices: [
            [
              "Deliver a one-off export",
              "The audit passes and search stays on track.",
            ],
            [
              "Build the full exporter",
              "Future audits get easier. This one misses its date.",
            ],
          ],
        },
        {
          move: "Park search carefully",
          result: "Another team depends on its endpoint.",
          choices: [
            ["Keep the contract stub", "They keep building while you switch."],
            [
              "Move the entire ticket",
              "Your board looks tidy. Their sprint stalls.",
            ],
          ],
        },
      ],
      idea: "Identify the new constraint and preserve useful work around it.",
      task: "When priorities shift, list what stays, what stops and who depends on it.",
    },
    fa: {
      title: "سازگاری با تغییر",
      person: "دینا · مدیر محصول",
      hook: "وسط اسپرینت (Sprint)، دینا می‌خواهد جست‌وجوی تقریباً آماده را کنار بگذاری و روی خروجی فایل کار کنی.",
      branches: [
        {
          move: "دلیل تغییر را بپرس",
          result: "مشتری برای حسابرسی فایل می‌خواهد.",
          choices: [
            [
              "یک خروجی موردی بگیر",
              "حسابرسی انجام می‌شود و جست‌وجو سر وقت می‌ماند.",
            ],
            [
              "ابزار کامل بساز",
              "حسابرسی‌های بعدی راحت می‌شوند. این یکی دیر می‌شود.",
            ],
          ],
        },
        {
          move: "جست‌وجو را موقتاً کنار بگذار",
          result: "تیم دیگری منتظر Endpoint جست‌وجو است.",
          choices: [
            [
              "نسخهٔ شبیه‌سازی‌شدهٔ API را نگه دار",
              "آن‌ها کارشان را ادامه می‌دهند و تو سراغ فایل می‌روی.",
            ],
            [
              "کل کار را منتقل کن",
              "برد تو مرتب می‌شود، ولی کار تیم دیگر می‌خوابد.",
            ],
          ],
        },
      ],
      idea: "محدودیت تازه را پیدا کن و بخش‌های مفید کار قبلی را حفظ کن.",
      task: "با تغییر اولویت بنویس چه می‌ماند، چه متوقف می‌شود و چه کسی وابسته است.",
    },
  },
  {
    id: "resilience",
    level: 2,
    group: 2,
    en: {
      title: "Resilience",
      person: "Omid · Incident lead",
      hook: "After your second rollback, Omid asks if you can take another deploy tonight.",
      branches: [
        {
          move: "Request a handoff",
          result: "The next engineer needs context.",
          choices: [
            [
              "Record a failing trace",
              "She finds the trigger while you sleep.",
            ],
            [
              "Stay on chat as backup",
              "The fix lands. You start tomorrow exhausted.",
            ],
          ],
        },
        {
          move: "Try one more run",
          result: "You almost select production instead of staging.",
          choices: [
            ["Stop and pair", "A second reader catches a flag mismatch."],
            [
              "Use the saved command",
              "It repeats the rollback with yesterday’s flags.",
            ],
          ],
        },
      ],
      idea: "Set a stopping cue before fatigue makes the decision for you.",
      task: "Write one handoff note while you still have energy.",
    },
    fa: {
      title: "تاب‌آوری",
      person: "امید · مسئول رخداد",
      hook: "بعد از دومین Rollback، امید می‌پرسد «امشب می‌تونی یه بار دیگه نسخه رو منتشر کنی؟»",
      branches: [
        {
          move: "بخواه شیفت را تحویل بدهی",
          result: "نفر بعدی جزئیات می‌خواهد.",
          choices: [
            ["رد خطا را ثبت کن", "وقتی خوابی علت را پیدا می‌کند."],
            [
              "در پیام‌رسان آماده بمان",
              "اصلاح انجام می‌شود. فردا را خسته شروع می‌کنی.",
            ],
          ],
        },
        {
          move: "یک بار دیگر امتحان کن",
          result:
            "نزدیک است به‌جای Staging، محیط اصلی (Production) را انتخاب کنی.",
          choices: [
            ["مکث کن و کمک بگیر", "نفر دوم تنظیم اشتباه را می‌بیند."],
            [
              "دستور ذخیره‌شده را اجرا کن",
              "با تنظیمات دیروز دوباره به عقب برمی‌گردید.",
            ],
          ],
        },
      ],
      idea: "قبل از اینکه خستگی برایت تصمیم بگیرد، نشانهٔ توقف تعیین کن.",
      task: "وقتی هنوز انرژی داری یادداشت تحویل شیفت بنویس.",
    },
  },
  {
    id: "agility",
    level: 2,
    group: 2,
    en: {
      title: "Flexibility and agility",
      person: "Mona · Mobile lead",
      hook: "The app store rejects your update hours before a festival. Mona needs a way in for visitors.",
      branches: [
        {
          move: "Try a web pass",
          result: "Reception is poor at the gate.",
          choices: [
            [
              "Send printable codes",
              "Visitors get in. Staff reconcile scans later.",
            ],
            ["Use live lookup", "The list stays current but the line grows."],
          ],
        },
        {
          move: "Resubmit a smaller build",
          result: "Review time is unknown.",
          choices: [
            [
              "Prepare a manual lane too",
              "Doors open on time with extra staff.",
            ],
            [
              "Wait for approval",
              "The app works by noon. Early visitors have left.",
            ],
          ],
        },
      ],
      idea: "Keep the outcome fixed while changing the delivery method.",
      task: "Find a low-tech fallback for one launch dependency.",
    },
    fa: {
      title: "انعطاف و چابکی",
      person: "مونا · راهبر موبایل",
      hook: "چند ساعت قبل از جشنواره، App Store نسخهٔ جدید را رد کرده. مونا راه ورود مهمان‌ها را می‌خواهد.",
      branches: [
        {
          move: "بلیت تحت وب بساز",
          result: "آنتن ورودی ضعیف است.",
          choices: [
            [
              "کد قابل چاپ بفرست",
              "مهمان‌ها وارد می‌شوند. تطبیق اسکن‌ها برای بعد می‌ماند.",
            ],
            ["استعلام زنده بگیر", "فهرست به‌روز است ولی صف بلند می‌شود."],
          ],
        },
        {
          move: "نسخهٔ کوچک‌تری بفرست",
          result: "زمان تأیید معلوم نیست.",
          choices: [
            ["صف دستی هم آماده کن", "با نیروی بیشتر درها سر وقت باز می‌شوند."],
            [
              "منتظر تأیید بمان",
              "ظهر برنامه کار می‌کند. مهمان‌های صبح رفته‌اند.",
            ],
          ],
        },
      ],
      idea: "هدف را ثابت نگه دار و روش تحویل را عوض کن.",
      task: "برای یکی از وابستگی‌های انتشار راهی ساده و دستی پیدا کن.",
    },
  },
  {
    id: "learning",
    level: 1,
    group: 2,
    en: {
      title: "Lifelong learning",
      person: "Farid · Maintainer",
      hook: "An agent wrote a streaming parser. Farid asks you to maintain it tomorrow.",
      branches: [
        {
          move: "Trace a tiny input",
          result: "A character splits across chunks.",
          choices: [
            [
              "Write a failing test",
              "You can explain the decoder and protect the fix.",
            ],
            [
              "Ask for a rewrite",
              "It passes the sample. You still fear the next split.",
            ],
          ],
        },
        {
          move: "Read the library guide",
          result: "Three buffering modes look plausible.",
          choices: [
            [
              "Compare them on the same file",
              "You measure the memory cost and pick a mode.",
            ],
            [
              "Copy the quick start",
              "The demo runs but large uploads fill memory.",
            ],
          ],
        },
      ],
      idea: "Test understanding with an example that could prove you wrong.",
      task: "Explain one generated function from memory, then test your prediction.",
    },
    fa: {
      title: "یادگیری مداوم",
      person: "فرید · نگهدارندهٔ پروژه",
      hook: "یک AI Agent برای خواندن جریان داده کد نوشته. فرید از فردا نگهداری‌اش را به تو می‌سپارد.",
      branches: [
        {
          move: "ورودی کوچکی را دنبال کن",
          result: "یک حرف بین دو قطعه شکسته می‌شود.",
          choices: [
            [
              "تستی بنویس که خطا را بازسازی کند",
              "حالا می‌توانی رمزگشایی را توضیح بدهی و جلوی تکرار خطا را بگیری.",
            ],
            [
              "بازنویسی بخواه",
              "نمونه درست است، ولی هنوز نگران قطعهٔ بعدی هستی.",
            ],
          ],
        },
        {
          move: "راهنمای کتابخانه را بخوان",
          result: "سه روش ذخیرهٔ موقت مناسب به نظر می‌رسند.",
          choices: [
            [
              "روی یک فایل مقایسه کن",
              "با اندازه‌گیری حافظه روش مناسب را انتخاب می‌کنی.",
            ],
            [
              "مثال اول را بردار",
              "دمو کار می‌کند، ولی فایل بزرگ حافظه را پر می‌کند.",
            ],
          ],
        },
      ],
      idea: "فهمت را با مثالی بسنج که بتواند اشتباهت را نشان بدهد.",
      task: "کار یک تابع تولیدشده را از حفظ توضیح بده و حدست را آزمایش کن.",
    },
  },
  {
    id: "motivation",
    level: 2,
    group: 2,
    en: {
      title: "Motivation and self-awareness",
      person: "Zara · Team lead",
      hook: "You keep volunteering for prototypes and dreading maintenance. Zara asks you to lead another build.",
      branches: [
        {
          move: "Name the pattern",
          result: "“Which part drains you?”",
          choices: [
            [
              "Track interruptions for a day",
              "Fragmented support is the culprit. You agree on a rota.",
            ],
            [
              "Ask for build-only work",
              "Excitement returns. Maintenance piles up for peers.",
            ],
          ],
        },
        {
          move: "Decline the prototype",
          result: "Zara offers a debugging project.",
          choices: [
            [
              "Ask to own one issue end to end",
              "Seeing a user recover brings back your interest.",
            ],
            ["Clear the ticket queue", "The numbers improve. The dread stays."],
          ],
        },
      ],
      idea: "Look for the conditions around a dip in energy before labeling the work.",
      task: "After three tasks, jot down your energy and what interrupted you.",
    },
    fa: {
      title: "انگیزه و خودآگاهی",
      person: "زارا · سرپرست تیم",
      hook: "برای نمونه‌سازی (Prototyping) همیشه داوطلبی و از نگهداری فراری. زارا پروژهٔ تازه‌ای پیشنهاد می‌دهد.",
      branches: [
        {
          move: "از این الگو بگو",
          result: "«کجاش خسته‌ات می‌کنه؟»",
          choices: [
            [
              "یک روز وقفه‌ها را بنویس",
              "درخواست‌های پراکنده مقصرند. پشتیبانی را نوبتی می‌کنید.",
            ],
            [
              "فقط کار تازه بخواه",
              "هیجان برمی‌گردد. نگهداری روی دوش بقیه می‌افتد.",
            ],
          ],
        },
        {
          move: "پیشنهاد را رد کن",
          result: "زارا عیب‌یابی پیشنهاد می‌دهد.",
          choices: [
            [
              "یک مشکل را تا آخر پیگیری کن",
              "دیدن رفع مشکل کاربر علاقه‌ات را برمی‌گرداند.",
            ],
            ["صف تیکت‌ها را خالی کن", "آمار بهتر می‌شود. دل‌زدگی می‌ماند."],
          ],
        },
      ],
      idea: "قبل از قضاوت دربارهٔ کار، ببین در چه شرایطی انرژی‌ات افت می‌کند.",
      task: "بعد از سه کار، انرژی و وقفه‌هایت را یادداشت کن.",
    },
  },
  {
    id: "prioritization",
    aliases: ["prioritisation"],
    level: 1,
    group: 2,
    en: {
      title: "Time management and prioritization",
      person: "Navid · Developer",
      hook: "Navid needs a review. You have one quiet hour left to finish a proposal.",
      branches: [
        {
          move: "Ask what is blocked",
          result: "Only a schema change blocks the team.",
          choices: [
            [
              "Review that diff now",
              "The team moves and you get most of the hour back.",
            ],
            [
              "Review everything",
              "Navid ships. The proposal loses its cost section.",
            ],
          ],
        },
        {
          move: "Protect the hour",
          result: "Navid asks when to check back.",
          choices: [
            [
              "Book a time and suggest a backup",
              "Another reviewer unblocks him. You finish the draft.",
            ],
            [
              "Mute until done",
              "The draft lands early. Three people wait for you.",
            ],
          ],
        },
      ],
      idea: "Estimate the cost of making others wait before spending a focus block.",
      task: "Label tomorrow’s tasks with whom they unblock.",
    },
    fa: {
      title: "مدیریت زمان و اولویت‌بندی",
      person: "نوید · برنامه‌نویس",
      hook: "نوید برای بازبینی کد (Code Review) منتظر توست. فقط یک ساعت وقت داری تا بدون وقفه پیشنهادت را تمام کنی.",
      branches: [
        {
          move: "بپرس چه کاری گیر کرده",
          result: "فقط تغییر ساختار دیتابیس (Schema) کار تیم را متوقف کرده.",
          choices: [
            [
              "همان بخش را الان ببین",
              "تیم راه می‌افتد و بیشتر ساعت برایت می‌ماند.",
            ],
            [
              "همه را بررسی کن",
              "نوید منتشر می‌کند. بخش هزینهٔ پیشنهادت ناتمام می‌ماند.",
            ],
          ],
        },
        {
          move: "ساعت را برای خودت نگه دار",
          result: "نوید می‌پرسد کی برگردد.",
          choices: [
            [
              "وقت بده و جایگزین معرفی کن",
              "بازبین دیگری کارش را راه می‌اندازد. پیش‌نویس تمام می‌شود.",
            ],
            [
              "اعلان‌ها را تا پایان ببند",
              "متن زود تمام می‌شود. سه نفر منتظرت مانده‌اند.",
            ],
          ],
        },
      ],
      idea: "قبل از اینکه یک ساعت تمرکزت را به کاری اختصاص بدهی، ببین معطلی بقیه چقدر هزینه دارد.",
      task: "کنار کارهای فردا بنویس چه کسی منتظر هر کدام است.",
    },
  },
  {
    id: "emotional-intelligence",
    level: 3,
    group: 2,
    en: {
      title: "Emotional intelligence",
      person: "Peyman · Co-founder",
      hook: "Peyman writes “Did anyone even test this?” Your fingers are already typing.",
      branches: [
        {
          move: "Save the reply as a draft",
          result: "You notice you are defending your weekend.",
          choices: [
            [
              "Ask which behavior failed",
              "He sends a recording. You spot a missing locale test.",
            ],
            [
              "Send the test count",
              "He concedes the effort but repeats the question.",
            ],
          ],
        },
        {
          move: "Call him directly",
          result: "His voice is shaking. A customer is on hold.",
          choices: [
            [
              "Handle the call, revisit tone later",
              "The customer gets help and Peyman apologizes in private.",
            ],
            [
              "Address the accusation first",
              "He softens his wording. The customer hangs up.",
            ],
          ],
        },
      ],
      idea: "Notice what you want to defend, then choose when to address it.",
      task: "Before a heated reply, write down the feeling and the practical request separately.",
    },
    fa: {
      title: "هوش هیجانی",
      person: "پیمان · هم‌بنیان‌گذار",
      hook: "پیمان نوشته «اصلاً کسی اینو تست کرده؟» انگشت‌هایت زودتر از تو جواب می‌دهند.",
      branches: [
        {
          move: "جواب را پیش‌نویس کن",
          result: "می‌بینی داری از آخر هفته‌ای که کار کردی دفاع می‌کنی.",
          choices: [
            [
              "بپرس دقیقاً کجا خطا دیده",
              "ویدئو می‌فرستد. تست یکی از تنظیمات زبانی (Locale) جا افتاده.",
            ],
            [
              "تعداد تست‌ها را بفرست",
              "تلاشت را قبول می‌کند و سؤال را تکرار می‌کند.",
            ],
          ],
        },
        {
          move: "مستقیم تماس بگیر",
          result: "صدایش می‌لرزد. مشتری پشت خط است.",
          choices: [
            [
              "اول مشتری، بعد گفت‌وگو دربارهٔ لحن",
              "مشتری کمک می‌گیرد و پیمان خصوصی عذرخواهی می‌کند.",
            ],
            ["اول به اتهام بپرداز", "لحنش نرم می‌شود. مشتری قطع می‌کند."],
          ],
        },
      ],
      idea: "ببین می‌خواهی از چه چیزی دفاع کنی، بعد زمان پرداختن به آن را انتخاب کن.",
      task: "قبل از جواب تند، احساست و خواستهٔ عملی طرف را جدا بنویس.",
    },
  },
  {
    id: "responsibility",
    aliases: ["مسئولیت پذیری", "مسوولیت پذیری"],
    group: 2,
    level: 1,
    en: {
      title: "Responsibility",
      person: "Eva · Release coordinator",
      hook: "You agreed to test the restore before noon. At eleven, Eva asks you to join a customer call.",
      branches: [
        {
          move: "Tell Eva what the call would displace",
          result: "She needs you for the opening question only.",
          choices: [
            [
              "Agree on a ten-minute handoff",
              "Eva takes over on cue. At noon she has the restore log and the customer has an answer.",
            ],
            [
              "Keep the test running during the call",
              "The command finishes. You miss the empty table until Eva asks for a row count.",
            ],
          ],
        },
        {
          move: "Ask a teammate to run the test",
          result: "Jo says, “I can start it. What counts as done?”",
          choices: [
            [
              "Agree on checks and who signs off",
              "Jo verifies the rows. You inspect the log and send Eva the result just before noon.",
            ],
            [
              "Forward last week’s script",
              "The script passes against last week’s backup. Today’s restore is still untested.",
            ],
          ],
        },
      ],
      idea: "A commitment needs a result, a deadline and a way to verify it. Renegotiate those terms before adding another promise.",
      task: "For one task you accepted, send the recipient a deadline and the evidence you will deliver.",
    },
    fa: {
      title: "مسئولیت‌پذیری",
      person: "اوا · هماهنگ‌کنندهٔ انتشار",
      hook: "قول داده‌ای تا ظهر بازیابی نسخهٔ پشتیبان (Backup) را تست کنی. ساعت یازده اوا می‌خواهد در تماس با مشتری باشی.",
      branches: [
        {
          move: "بگو با رفتن به جلسه کدام تعهد عقب می‌افتد",
          result: "اوا می‌گوید فقط برای سؤال اول به تو نیاز دارد.",
          choices: [
            [
              "قرار بگذار بعد از ده دقیقه ادامهٔ جلسه با اوا باشد",
              "اوا سر وقت جلسه را تحویل می‌گیرد. تا ظهر هم مشتری جواب دارد، هم اوا گزارش تست را.",
            ],
            [
              "هم‌زمان با تماس، تست را اجرا کن",
              "دستور تمام می‌شود. تا اوا تعداد ردیف‌ها را نمی‌پرسد، نمی‌بینی یک جدول خالی مانده.",
            ],
          ],
        },
        {
          move: "از همکارت بخواه تست را اجرا کند",
          result: "جو می‌گوید «شروعش می‌کنم. از کجا بفهمم کار تمومه؟»",
          choices: [
            [
              "معیار قبولی و مسئول تأیید را روشن کن",
              "جو ردیف‌ها را می‌شمارد. تو گزارش را بررسی می‌کنی و تا ظهر نتیجه به اوا می‌رسد.",
            ],
            [
              "اسکریپت هفتهٔ قبل را بفرست",
              "اسکریپت روی بکاپ هفتهٔ قبل موفق است. هنوز کسی بازیابی امروز را تست نکرده.",
            ],
          ],
        },
      ],
      idea: "وقتی کاری را قبول می‌کنی، نتیجه، موعد تحویل و روش بررسی‌اش را مشخص کن. قبل از قول بعدی، اگر لازم است دربارهٔ قبلی دوباره توافق کن.",
      task: "برای یکی از کارهایی که قبول کرده‌ای، زمان تحویل و چیزی را که انجامش را نشان می‌دهد به طرف مقابل بگو.",
    },
  },
  {
    id: "learning-agility",
    aliases: ["یادگیری چابک"],
    group: 2,
    level: 2,
    en: {
      title: "Learning agility",
      person: "Ben · Mobile lead",
      hook: "Ben needs offline drafts by Friday. Your last sync project was on the web, where tabs stayed open.",
      branches: [
        {
          move: "Try the web approach on a phone",
          result:
            "The app saves every minute. Ben kills it after ten seconds. His last sentence vanishes.",
          choices: [
            [
              "Test saving on each edit with a slow device",
              "The sentence survives. You measure the lag and batch only the network writes.",
            ],
            [
              "Shorten the timer to five seconds",
              "Most drafts survive. Ben loses the last edit again when he swipes the app away.",
            ],
          ],
        },
        {
          move: "Ask what broke in the last mobile release",
          result: "Ben shows you two phones overwriting the same note.",
          choices: [
            [
              "Adapt your web version check and replay the conflict",
              "Both copies survive. Ben can show users which version needs a decision.",
            ],
            [
              "Reuse the web rule that the newest timestamp wins",
              "One phone has the wrong time. An older draft replaces a new one.",
            ],
          ],
        },
      ],
      idea: "Carry the lesson into the new setting, then test the assumption most likely to have changed.",
      task: "Take one familiar solution into a new context. Write down what you expect to transfer and run a small test.",
    },
    fa: {
      title: "چابکی یادگیری",
      person: "بنیامین · راهبر تیم موبایل",
      hook: "بنیامین تا جمعه ذخیرهٔ آفلاین پیش‌نویس‌ها را می‌خواهد. تجربهٔ قبلی‌ات روی وب بوده، جایی که تب‌ها باز می‌ماندند.",
      branches: [
        {
          move: "روش وب را روی گوشی امتحان کن",
          result:
            "برنامه هر دقیقه یک بار متن را ذخیره می‌کند. بنیامین بعد از ده ثانیه برنامه را می‌بندد و جملهٔ آخر می‌پرد.",
          choices: [
            [
              "ذخیره بعد از هر تغییر را روی گوشی کند بسنج",
              "جمله می‌ماند. تأخیر را می‌سنجی و فقط ارسال به سرور را دسته‌ای می‌کنی.",
            ],
            [
              "فاصلهٔ ذخیره را به پنج ثانیه برسان",
              "بیشتر متن می‌ماند، ولی با بستن ناگهانی برنامه آخرین تغییر باز هم می‌پرد.",
            ],
          ],
        },
        {
          move: "بپرس در نسخهٔ قبلی موبایل چه مشکلی داشتند",
          result:
            "بنیامین نشان می‌دهد چطور دو گوشی روی یک یادداشت می‌نویسند و تغییر هم را پاک می‌کنند.",
          choices: [
            [
              "بررسی نسخه در وب را برای موبایل تغییر بده و تداخل را بازسازی کن",
              "هر دو نسخه می‌مانند. حالا کاربر می‌تواند بین آن‌ها انتخاب کند.",
            ],
            [
              "مثل وب، نسخه‌ای را نگه دار که زمان ثبتش جدیدتر است",
              "ساعت یکی از گوشی‌ها اشتباه است. متن قدیمی جای متن تازه را می‌گیرد.",
            ],
          ],
        },
      ],
      idea: "از تجربهٔ قبلی استفاده کن و اول همان فرضی را بیازما که احتمال دارد در محیط تازه دیگر درست نباشد.",
      task: "یک راه‌حل آشنا را در موقعیت تازه‌ای امتحان کن. قبلش بنویس انتظار داری کدام بخش هنوز جواب بدهد.",
    },
  },
  {
    id: "coachability",
    aliases: ["کوچ‌پذیری", "کوچ پذیری", "بازخوردپذیری"],
    group: 2,
    level: 1,
    en: {
      title: "Coachability",
      person: "Rana · Engineering lead",
      hook: "“I can’t find the decision in your updates.” Rana has five minutes before your next project review.",
      branches: [
        {
          move: "Ask her to point to the first confusing line",
          result: "“I read three paragraphs before I knew you needed a yes.”",
          choices: [
            [
              "Rewrite the opening and ask her to read it back",
              "Rana spots the deadline but misses the cost. One more edit gets both into the first line.",
            ],
            [
              "Move the entire summary to the top",
              "Rana reads it faster. She still has to ask what to approve.",
            ],
          ],
        },
        {
          move: "Ask for an update she thought worked",
          result:
            "Rana sends an incident note that opens with the customer impact.",
          choices: [
            [
              "Adapt the example and check the next response",
              "You open with the cost of waiting and ask for a decision. The sponsor replies with approval.",
            ],
            [
              "Copy the incident template as written",
              "The sponsor thinks there is an outage. Half the meeting goes to clearing that up.",
            ],
          ],
        },
      ],
      idea: "Turn advice into a small behavior change. Check with someone who can see whether it worked.",
      task: "Ask for one example of something to improve, try a change, then show the same person the result.",
    },
    fa: {
      title: "پذیرش و به‌کارگیری بازخورد",
      person: "رعنا · مدیر مهندسی",
      hook: "رعنا می‌گوید «از گزارش‌هات نمی‌فهمم چه تصمیمی باید بگیرم». تا جلسهٔ بعدی فقط پنج دقیقه وقت دارد.",
      branches: [
        {
          move: "بخواه اولین جمله‌ای را که گیجش کرده نشان بدهد",
          result: "«سه بند خوندم تا فهمیدم تأیید منو می‌خوای.»",
          choices: [
            [
              "جملهٔ اول را عوض کن و بپرس چه برداشتی دارد",
              "رعنا مهلت را می‌بیند، ولی هزینه را نه. با یک ویرایش دیگر هر دو در خط اول جا می‌گیرند.",
            ],
            [
              "کل خلاصه را به اول گزارش منتقل کن",
              "رعنا زودتر می‌خواند، ولی هنوز می‌پرسد چه چیزی را باید تأیید کند.",
            ],
          ],
        },
        {
          move: "یک نمونه گزارش خوب از او بخواه",
          result:
            "رعنا گزارشی از یک اختلال می‌فرستد که با اثر آن روی مشتری شروع می‌شود.",
          choices: [
            [
              "ایدهٔ نمونه را برای این گزارش به کار ببر و جواب را بررسی کن",
              "اول هزینهٔ معطلی را می‌نویسی و بعد تصمیم مشخصی می‌خواهی. مدیر پروژه تأیید می‌کند.",
            ],
            [
              "قالب گزارش اختلال را عیناً کپی کن",
              "مدیر پروژه فکر می‌کند سرویس قطع شده. نصف جلسه صرف رفع سوءتفاهم می‌شود.",
            ],
          ],
        },
      ],
      idea: "بازخورد (Feedback) را به یک تغییر کوچک در رفتارت تبدیل کن. از کسی که نتیجه را می‌بیند بپرس چه فرقی کرده.",
      task: "یک مثال مشخص برای بهتر شدن کارت بخواه، تغییری را امتحان کن و نتیجه را به همان نفر نشان بده.",
    },
  },
];
