# Dreamy Book — React + Bootstrap + Open Library API

ဒီ project ကို React + Vite နဲ့ တည်ဆောက်ထားပါတယ်။ Assignment ရဲ့ Home, Books, Book Details, Favorites နဲ့ About/Contact pages ပါဝင်ပါတယ်။

## လိုအပ်ချက်
- Node.js 18 သို့မဟုတ် ပိုသစ်သော version
- VS Code (အကြံပြု)
- Internet connection (Open Library API နဲ့ online images အတွက်)

## ဖွင့်ပြီး run လုပ်နည်း
1. `dreamy-book-project.zip` ကို Extract လုပ်ပါ။
2. Extract လုပ်ထားတဲ့ `dreamy-book` folder ကို VS Code မှာ **File → Open Folder** နဲ့ဖွင့်ပါ။
3. VS Code မှာ **Terminal → New Terminal** ကိုနှိပ်ပါ။
4. အောက်က command ကို run လုပ်ပါ။

```bash
npm install
```

5. Install ပြီးသွားရင် run ပါ။

```bash
npm run dev
```

6. Terminal မှာ ပြတဲ့ address (ဥပမာ `http://localhost:5173`) ကို browser မှာဖွင့်ပါ။

> မှတ်ချက်: React project ဖြစ်တဲ့အတွက် `index.html` ကို double-click လုပ်ရုံနဲ့ မဖွင့်နိုင်ပါ။ အပေါ်က command တွေနဲ့ Vite development server ကို စတင်ဖို့လိုပါတယ်။

## Assignment တင်ခါနီး စစ်ရန်

```bash
npm run build
```

Build အောင်မြင်ရင် `dist/` folder ထွက်လာပါမယ်။

## ပါဝင်သော features
- Home: Bootstrap carousel, intro, featured books
- Books: Open Library Search API, `limit=12`, search by title/keyword, responsive Bootstrap cards
- Book Details: author names, publisher/date when available, description, subjects, Open Library link
- Favorites: add/remove favorite, saved in browser `localStorage`
- About/Contact: About section and validated contact demo form
- Responsive lavender theme

## အရေးကြီးသော မှတ်ချက်
- Open Library ရဲ့ metadata က စာအုပ်အလိုက် မတူပါ။ Publisher, published date, cover, description တချို့ မရှိနိုင်တာကြောင့် fallback text ပြထားပါတယ်။
- Contact form သည် demo ဖြစ်ပြီး email ကို တကယ်မပို့ပါ။
- API နဲ့ remote images အတွက် internet လိုအပ်ပါတယ်။
