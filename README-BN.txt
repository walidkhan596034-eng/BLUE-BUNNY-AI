BLUE BUNNY AI — API FIX

ডিজাইন আগের index.html-এর মতোই রাখা হয়েছে। Gemini API key এখন browser-এর HTML-এ নেই; server-এর environment variable-এ থাকবে।

Render-এ চালানোর ধাপ:
1) ZIP extract করে GitHub repository-তে সব ফাইল upload করো।
2) Render-এ New > Web Service দিয়ে ওই repository connect করো।
3) Build Command: npm install
4) Start Command: npm start
5) Render > Environment-এ GEMINI_API_KEY নামে নতুন variable যোগ করো।
6) Value ঘরে Google AI Studio থেকে তৈরি নতুন Gemini API key বসাও। Save করে redeploy করো।
7) Deploy হলে /api/health খুলে keyConfigured: true দেখো।

গুরুত্বপূর্ণ:
- পুরোনো HTML-এ API key সরাসরি ছিল। যদি সেটি আসল key হয়ে থাকে, Google AI Studio-তে গিয়ে পুরোনো key revoke/delete করে নতুন key বানাও।
- নতুন key কাউকে পাঠাবে না এবং index.html-এ বসাবে না।
- Render-এর পুরোনো account-এ access না থাকলে সেই account-এর deployed website এই ZIP দিয়ে সরাসরি বদলানো যাবে না। নিজের access থাকা account-এ নতুন Web Service deploy করতে হবে।
- এই project-এর server চালাতে Node.js 18 বা তার পরের সংস্করণ দরকার (Render Node runtime ব্যবহার করবে)।
