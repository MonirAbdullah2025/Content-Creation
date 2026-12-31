# স্ট্যাটাস ও জবাবদিহি — বাংলা ডকুমেন্টারি (Remotion প্রজেক্ট)

- **ফরম্যাট:** YouTube 16:9 (`1920×1080`, `30fps`, H.264 + AAC)
- **কালার স্কিম:** Golden Hour
- **মোট দৈর্ঘ্য:** ২১৫.৬১ সেকেন্ড (৩ মিনিট ৩৫.৬ সেকেন্ড)
- **অডিও সিঙ্ক:** `src/word_timestamps.json` (৪৫৭টি শব্দের হুবহু টাইমিং)

## কম্পিউটারে রেন্ডার করার নিয়ম
```bash
npm install
npx remotion render src/index.ts YouTube out/status_youtube.mp4 --codec=h264
```

## মোবাইল থেকে GitHub Actions দিয়ে রেন্ডার করার নিয়ম
1. এই প্রজেক্টের সব ফাইল (এবং `.github/workflows/render.yml`) একটি নতুন GitHub রিপোজিটরিতে আপলোড করুন।
2. রিপোজিটরির **Actions** ট্যাবে যান।
3. বাম পাশ থেকে **render** ওয়ার্কফ্লো নির্বাচন করে **Run workflow** চাপুন।
4. রেন্ডার শেষ হলে **Artifacts** থেকে `status-youtube-video` (`status_youtube.mp4`) ডাউনলোড করুন।
