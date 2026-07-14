import { Step } from './types';

export const TUTORIAL_STEPS: Step[] = [
  {
    id: 1,
    badge: "အဆင့် ၁",
    instruction: "Hiddify App ကို ဒေါင်းပေးပါ",
    englishTitle: "Download the Hiddify App",
    imageFilename: "step1.jpg",
    description: "သင့်ဖုန်း (သို့မဟုတ် ကွန်ပျူတာ) ထဲသို့ Hiddify VPN အက်ပ်ကို အရင်ဦးဆုံး ဒေါင်းလုဒ်ဆွဲပြီး သွင်းပေးပါခင်ဗျာ။ အောက်ပါ Play Store/App Store လင့်ခ်များမှတစ်ဆင့် အလွယ်တကူ သွင်းယူနိုင်ပါသည်။",
    hint: "Play Store မရှိသော ဖုန်းများအတွက်လည်း တိုက်ရိုက် Direct APK လင့်ခ်ကို အသုံးပြုနိုင်ပါသည်။"
  },
  {
    id: 2,
    badge: "အဆင့် ၂",
    instruction: "ပိုပေးတဲ့ key လေးကို အစအဆုံး ကူးပေးပါ",
    englishTitle: "Copy the provided VPN Key completely",
    imageFilename: "step2.jpg",
    description: "ကျွန်တော်တို့ ပို့ပေးထားတဲ့ VPN Config Key (vless://... စာတန်း) ကို အစအဆုံး အပြည့်အစုံ ကူးယူ (Copy) ပေးပါခင်ဗျာ။",
    hint: "တစ်လုံးတစ်ပါဒမှ မကျန်ခဲ့စေရန်နှင့် ကွက်လပ်များ မပါဝင်စေရန် သေချာစွာ ဂရုစိုက်ကူးယူပေးပါ။"
  },
  {
    id: 3,
    badge: "အဆင့် ၃",
    instruction: "Hiddify App ထဲကိုဝင်ပါ > ညာဘက်အပေါ် ဒေါင့်က \" + \" လေးကိုနှိပ်ပါ",
    englishTitle: "Open Hiddify > Tap the '+' icon in the top right",
    imageFilename: "step3.jpg",
    description: "သွင်းယူထားသော Hiddify အက်ပ်ထဲသို့ ဝင်ရောက်ပြီး၊ ဖုန်းမျက်နှာပြင်၏ ညာဘက်အပေါ်ထောင့်နားတွင်ရှိသော အပေါင်း ' + ' ပုံစံ သင်္ကေတခလုတ်လေးကို တစ်ချက် နှိပ်ပေးပါ။",
    hint: "ဤအပေါင်းခလုတ်သည် VPN key အသစ်ကို အက်ပ်ထဲသို့ ထည့်သွင်းပေးရန်အတွက် ဖြစ်ပါသည်။"
  },
  {
    id: 4,
    badge: "အဆင့် ၄",
    instruction: "ပေါ်လာတဲ့ ၃ ခုထဲက အလယ်က \"Clipboard\" ကိုနှိပ်ပါ",
    englishTitle: "Tap the middle option 'Clipboard'",
    imageFilename: "step4.jpg",
    description: "အပေါင်းခလုတ်ကို နှိပ်လိုက်ပါက ရွေးချယ်စရာ ၃ ခု ပေါ်လာပါလိမ့်မည်။ ထိုအထဲမှ အလယ်တွင်ရှိသော Clipboard ပုံစံ 'Clipboard' စာသားခလုတ်လေးကို နှိပ်ပေးပါခင်ဗျာ။",
    hint: "Clipboard ကို နှိပ်လိုက်ခြင်းဖြင့် စောစောက အဆင့် ၂ တွင် ကူးယူထားသော VPN Key ကို အက်ပ်ထဲသို့ အလိုအလျောက် ရေးထည့်ပြီးသား ဖြစ်သွားပါမည်။"
  },
  {
    id: 5,
    badge: "အဆင့် ၅",
    instruction: "အလယ်က အဝိုင်းလေးကို နှိပ်ပြီး သုံးလို့ရပါပြီ",
    englishTitle: "Tap the circle in the middle to Connect",
    imageFilename: "step5.jpg",
    description: "အားလုံးပြီးသွားပါက Hiddify အက်ပ်၏အလယ်တွင်ရှိသော အဝိုင်းပုံစံ ဆက်သွယ်မှုခလုတ်ကြီး (Hi လိုဂိုပါဝင်သော ခလုတ်) အား နှိပ်ပေးပါ။ ခလုတ်အရောင်ပြောင်းလဲသွားပြီး Connected ဖြစ်သွားပါက လုံခြုံစိတ်ချရသော Premium VPN ကို စတင်အသုံးပြုနိုင်ပါပြီ!",
    hint: "အသုံးပြုပြီးပါက ထိုအဝိုင်းခလုတ်ကိုပင် ပြန်နှိပ်၍ VPN အား ပိတ်နိုင်ပါသည်ခင်ဗျာ။"
  }
];
