import type { Locale } from './types';

export type PartnerPath = 'relationships' | 'growth-partner';

interface PartnerCopy {
  title: string;
  intro: string;
  tryLabel: string;
  processTitle: string;
  steps: { title: string; body: string }[];
  evidenceTitle: string;
  evidence: string;
  source: string;
  updates: string;
}

export const partners: Record<Locale, Record<PartnerPath, PartnerCopy>> = {
  fa: {
    relationships: {
      title: 'با چه کسی می‌خواهی زندگی بسازی؟',
      intro: 'وقتی دنبال رابطه‌ای جدی هستی، حرف زدن دربارهٔ یک روز معمولی گاهی از گفتن «ارزش‌هایمان شبیه است» بیشتر به شناخت هم کمک می‌کند. با یک پرسش شروع کن.',
      tryLabel: 'یک پرسش را امتحان کن',
      processTitle: 'آشنایی در رائین چطور پیش خواهد رفت؟',
      steps: [
        { title: 'از خواستهٔ خودت شروع کن', body: 'به رابطه‌ای که می‌خواهی فکر کن. چه چیزی برایت ضروری است و دربارهٔ چه چیزی حاضری بیشتر گفت‌وگو کنی؟' },
        { title: 'برای آشنایی انتخاب کن', body: 'در مسیر پیشنهادی رائین، هر دو نفر باید به آشنایی علاقه نشان دهند تا گفت‌وگو شروع شود.' },
        { title: 'برای ادامه به خودت وقت بده', body: 'از یک موقعیت واقعی در زندگی‌تان حرف بزنید. بعد از گفت‌وگو هر کدام تصمیم می‌گیرید که دوست دارید دوباره صحبت کنید یا نه.' },
      ],
      evidenceTitle: 'چرا از یک گفت‌وگو شروع می‌کنیم؟',
      evidence: 'در دو پژوهش دربارهٔ قرارهای کوتاه آشنایی، پژوهشگران با پاسخ‌های پیش از دیدار نتوانستند پیش‌بینی کنند که فرد مشخصی به چه کسی کشش ویژه‌ای پیدا می‌کند. برای همین در این پیش‌نمایش، پرسش‌ها کمک می‌کنند خودت طرف مقابل را بشناسی.',
      source: 'پژوهش جوئل و همکاران، ۲۰۱۷',
      updates: 'از شروع معرفی شریک عاطفی باخبر شو',
    },
    'growth-partner': {
      title: 'هدفت مال توست. پیگیری‌اش می‌تواند دونفره باشد.',
      intro: 'همراه رشد کسی است که خودش هم هدفی دارد. شاید تو بخواهی اولین داستانت را بنویسی و او بخواهد برای یک آزمون آماده شود. چیزی که لازم دارید زمانی است که هر دو بتوانید برای هم کنار بگذارید.',
      tryLabel: 'یک قرار هفتگی بساز',
      processTitle: 'همراهی از کجا شروع می‌شود؟',
      steps: [
        { title: 'یک قدم مشخص کن', body: 'کاری را انتخاب کن که تا هفتهٔ بعد شدنی باشد. مثلاً سه‌شنبه یک صفحه از داستانت را بنویس.' },
        { title: 'با یک هم‌مسیر قرار بگذار', body: 'در مسیر پیشنهادی رائین، زمان آزاد و شیوهٔ پیگیری کمک می‌کند یک هم‌مسیر پیدا کنی. با هم توافق می‌کنید که پیام بدهید یا تماس بگیرید.' },
        { title: 'نوبت را به هم بدهید', body: 'هر کدام بگویید چه کاری پیش رفت و کجا به کمک نیاز دارید. در پایان، قدم بعدی و زمان گفت‌وگوی بعد را مشخص کنید.' },
      ],
      evidenceTitle: 'چرا یک قرار تکرارشونده؟',
      evidence: 'مروری بر ۱۳۸ پژوهش آزمایشی نشان داد کسانی که به پیگیری پیشرفتشان تشویق شدند، به‌طور میانگین بیشتر به هدف رسیدند. یک قرار کوتاه هفتگی راهی عملی است تا ببینی چه پیش رفته و قدم بعدی‌ات را انتخاب کنی.',
      source: 'مرور پژوهش‌های هارکین و همکاران، ۲۰۱۶',
      updates: 'از شروع معرفی همراه رشد باخبر شو',
    },
  },
  en: {
    relationships: {
      title: 'Who would you like to build a life with?',
      intro: 'If you’re looking for a serious relationship, talking about an ordinary Sunday can tell you more about each other than saying you share the same values. Start with a question.',
      tryLabel: 'Try a conversation starter',
      processTitle: 'How an introduction would work',
      steps: [
        { title: 'Name what matters to you', body: 'Think about the relationship you want. Which parts feel essential, and where would you like to learn about someone else’s way of living?' },
        { title: 'Choose an introduction', body: 'In the path Raein is designing, a conversation can begin once both people express interest in meeting each other.' },
        { title: 'Take time to decide', body: 'Trade stories about a real moment in your lives. Afterward, you each get to decide whether you’d enjoy another conversation.' },
      ],
      evidenceTitle: 'Why start with a conversation?',
      evidence: 'In two speed-dating studies, researchers could not use pre-date questionnaires to predict which particular person someone would feel drawn to. This preview gives you questions to explore together and leaves that judgment with you.',
      source: 'Read Joel and colleagues’ study (2017)',
      updates: 'Hear when romantic introductions open',
    },
    'growth-partner': {
      title: 'Your own goal. Someone to check in with.',
      intro: 'A growth partner is a peer working on a goal of their own. You might be writing your first story while they study for an exam. The part you share is a little time for each other.',
      tryLabel: 'Make a weekly check-in',
      processTitle: 'How a partnership would work',
      steps: [
        { title: 'Pick one doable step', body: 'Choose something you can do before next week. If you’re writing a story, that might be drafting a page on Tuesday.' },
        { title: 'Find a rhythm together', body: 'Raein’s planned introductions would use your availability and check-in preferences to help you find a peer. You would agree on a message or call that works for you both.' },
        { title: 'Give each person a turn', body: 'Share what happened and where you could use a hand. Finish by choosing your next small steps and a time to check in again.' },
      ],
      evidenceTitle: 'Why make it a regular check-in?',
      evidence: 'A review of 138 experiments found that people encouraged to monitor their progress were more likely, on average, to reach their goals. A weekly conversation gives you a practical occasion to see what happened and choose your next step.',
      source: 'Read Harkin and colleagues’ review (2016)',
      updates: 'Hear when growth partner introductions open',
    },
  },
};

export const researchUrls: Record<PartnerPath, string> = {
  relationships: 'https://pubmed.ncbi.nlm.nih.gov/28853645/',
  'growth-partner': 'https://pubmed.ncbi.nlm.nih.gov/26479070/',
};
