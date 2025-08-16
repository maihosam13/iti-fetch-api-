// const moodAyahs = {
//   "حزين": [
//     { surah: 3, ayah: 139 },
//     { surah: 10, ayah: 62 },
//     { surah: 94, ayah: 5 },
//     { surah: 94, ayah: 6 }
//   ],
//   "خائف": [
//     { surah: 26, ayah: 62 },
//     { surah: 2, ayah: 38 },
//     { surah: 20, ayah: 46 },
//     { surah: 106, ayah: 4 }
//   ],
//   "قلق": [
//     { surah: 13, ayah: 28 },
//     { surah: 20, ayah: 46 },
//     { surah: 2, ayah: 286 }
//   ],
//   "سعيد": [
//     { surah: 10, ayah: 58 },
//     { surah: 41, ayah: 30 }
//   ],
//   "محتاج_راحة": [
//     { surah: 78, ayah: 9 },
//     { surah: 48, ayah: 4 },
//     { surah: 94, ayah: 5 },
//     { surah: 94, ayah: 6 }
//   ]
// };

// document.getElementById('getVerse').onclick = async () => {
//   const feeling = document.getElementById('feeling').value;
//   const container = document.getElementById('verse-container');
//   container.innerHTML = '';

//   if (!moodAyahs[feeling]) {
//     container.textContent = 'رجاءً اختاري شعور أولاً.';
//     return;
//   }

//   for (const { surah, ayah } of moodAyahs[feeling]) {
//     try {
//       // جلب الآية مع التلاوة
//       const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/ar.alafasy`);
//       const data = await res.json();
//       const { text, numberInSurah } = data.data;
//       const audioUrl = data.data.audio;

//       // جلب التفسير
//       const tafsirRes = await fetch(`https://api.quran.com/api/v4/quran/tafsirs/169/${surah}:${ayah}`);
//       const tafsirData = await tafsirRes.json();
//       const tafsirText = tafsirData?.tafsirs?.[0]?.text || "التفسير غير متاح حالياً.";

//       // إنشاء الكارت
//       const card = document.createElement('div');
//       card.className = 'ayah-card';
//       card.innerHTML = `
//         <img src="https://cdn.islamic.network/quran/images/${surah}_${ayah}.png" alt="Ayah Image" />
//         <p class="text">${text}</p>
//         <p class="ref">سورة رقم ${surah}، آية ${numberInSurah}</p>
//         <audio controls src="${audioUrl}"></audio>
//         <p class="tafsir">التفسير (ابن كثير):<br>${tafsirText}</p>
//       `;
//       container.appendChild(card);

//     } catch (err) {
//       console.error(err);
//       container.textContent = 'حدث خطأ أثناء التحميل، يرجى المحاولة لاحقاً.';
//     }
//   }
// };








const moodAyahs = {
  "حزين": [
    { surah: 3, ayah: 139 },
    { surah: 10, ayah: 62 },
    { surah: 94, ayah: 5 },
    { surah: 94, ayah: 6 }
  ],
  "خائف": [
    { surah: 26, ayah: 62 },
    { surah: 2, ayah: 38 },
    { surah: 20, ayah: 46 },
    { surah: 106, ayah: 4 }
  ],
  "قلق": [
    { surah: 13, ayah: 28 },
    { surah: 20, ayah: 46 },
    { surah: 2, ayah: 286 }
  ],
  "سعيد": [
    { surah: 10, ayah: 58 },
    { surah: 41, ayah: 30 }
  ],
  "محتاج_راحة": [
    { surah: 78, ayah: 9 },
    { surah: 48, ayah: 4 },
    { surah: 94, ayah: 5 },
    { surah: 94, ayah: 6 }
  ]
};

document.getElementById('getVerse').onclick = async () => {
  const feeling = document.getElementById('feeling').value;
  const container = document.getElementById('verse-container');
  container.innerHTML = '';

  if (!moodAyahs[feeling]) {
    container.textContent = 'رجاءً اختر شعور أولاً.';
    return;
  }

  try {
    const results = await Promise.all(moodAyahs[feeling].map(async ({ surah, ayah }) => {
      // جلب الآية والتلاوة
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/ar.alafasy`);
      const data = await res.json();
      const { text, numberInSurah, audio } = data.data;

      // جلب التفسير
      const tafsirRes = await fetch(`https://api.quran.com/api/v4/tafsirs/169/by_ayah/${surah}:${ayah}`);
      const tafsirData = await tafsirRes.json();
      let tafsirText = tafsirData?.tafsir?.text || "التفسير غير متاح حالياً.";

      // تقليل التفسير إلى 30 كلمة
      let words = tafsirText.split(/\s+/).slice(0, 50).join(" ");
      if (tafsirText.split(/\s+/).length > 50) {
        words += "...";
      }

      return { surah, numberInSurah, text, audio, tafsirText: words };
    }));

    results.forEach(({ surah, numberInSurah, text, audio, tafsirText }) => {
      const card = document.createElement('div');
      card.className = 'ayah-card';
      card.innerHTML = `
        <p class="text">${text}</p>
        <p class="ref">سورة ${surah}، آية ${numberInSurah}</p>
        <audio controls src="${audio}"></audio>
        <p class="tafsir"><strong>التفسير:</strong> ${tafsirText}</p>
      `;
      container.appendChild(card);
    });

  } catch (err) {
    console.error(err);
    container.textContent = 'حدث خطأ أثناء التحميل، يرجى المحاولة لاحقاً.';
  }
};

























































// const moodAyahs = {
//   "حزين": [
//     { surah: 3, ayah: 139 },
//     { surah: 10, ayah: 62 },
//     { surah: 94, ayah: 5 },
//     { surah: 94, ayah: 6 }
//   ],
//   "خائف": [
//     { surah: 26, ayah: 62 },
//     { surah: 2, ayah: 38 },
//     { surah: 20, ayah: 46 },
//     { surah: 106, ayah: 4 }
//   ],
//   "قلق": [
//     { surah: 13, ayah: 28 },
//     { surah: 20, ayah: 46 },
//     { surah: 2, ayah: 286 }
//   ],
//   "سعيد": [
//     { surah: 10, ayah: 58 },
//     { surah: 41, ayah: 30 }
//   ],
//   "محتاج_راحة": [
//     { surah: 78, ayah: 9 },
//     { surah: 48, ayah: 4 },
//     { surah: 94, ayah: 5 },
//     { surah: 94, ayah: 6 }
//   ]
// };

// document.getElementById('getVerse').onclick = async () => {
//   const feeling = document.getElementById('feeling').value;
//   const container = document.getElementById('verse-container');
//   container.innerHTML = '';

//   if (!moodAyahs[feeling]) {
//     container.textContent = 'رجاءً اختر شعور أولاً.';
//     return;
//   }

//   for (const { surah, ayah } of moodAyahs[feeling]) {
//     try {
//       const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/ar.alafasy`);
//       const data = await res.json();
//       const { text, numberInSurah } = data.data;
//       const audioUrl = data.data.audio;

//       const tafsirRes = await fetch(`https://api.quran.com/api/v4/quran/tafsirs/169/${surah}:${ayah}`);
//       const tafsirData = await tafsirRes.json();
//       let tafsirText = tafsirData?.tafsirs?.[0]?.text || "التفسير غير متاح حالياً.";
//       tafsirText = tafsirText.split(" ").slice(0, 30).join(" ") + "...";

//       const card = document.createElement('div');
//       card.className = 'ayah-card';
//       card.innerHTML = `
//         <img src="https://cdn.islamic.network/quran/images/${surah}_${ayah}.png" alt="Ayah Image" />
//         <p class="text">${text}</p>
//         <p class="ref">سورة رقم ${surah}، آية ${numberInSurah}</p>
//         <audio controls src="${audioUrl}"></audio>
//         <p class="tafsir"><strong>تفسير مختصر:</strong> ${tafsirText}</p>
//       `;
//       container.appendChild(card);

//     } catch (err) {
//       console.error(err);
//       container.textContent = 'حدث خطأ أثناء التحميل، يرجى المحاولة لاحقاً.';
//     }
//   }
// };





// /////////////////////////////////
// const moodAyahs = {
//   "حزين":    [{surah: 3, ayah: 139}, {surah: 94, ayah: 1}],
//   "خائف":    [{surah: 26, ayah: 62}],
//   "قلق":     [{surah: 13, ayah: 28}],
//   "سعيد":    [{surah: 10, ayah: 58}],
//   "محتاج_راحة": [{surah: 78, ayah: 9}]
// };

// document.getElementById('getVerse').onclick = async () => {
//   const feeling = document.getElementById('feeling').value;
//   const container = document.getElementById('verse-container');
//   container.innerHTML = '';
//   if (!moodAyahs[feeling]) {
//     container.textContent = 'رجاءً اختاري شعور أولاً.';
//     return;
//   }

//   for (const {surah, ayah} of moodAyahs[feeling]) {
//     try {
//       const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surah}:${ayah}/ar.alafasy`);
//       const data = await res.json();
//       const {text, numberInSurah} = data.data;
//       const audioUrl = data.data.audio;
      
//       const tafsirRes = await fetch(`https://api.alquran.cloud/v1/tafsir/ibn_kathir/${surah}/${ayah}`);
//       const tafsirData = await tafsirRes.json();
//       const tafsirText = tafsirData.data.text;

//       const card = document.createElement('div');
//       card.className = 'ayah-card';
//       card.innerHTML = `
//         <img src="https://cdn.islamic.network/quran/images/${surah}_${ayah}.png" alt="Ayah Image" />
//         <p class="text">${text}</p>
//         <p class="ref">سورة رقم ${surah}، آية ${numberInSurah}</p>
//         <audio controls src="${audioUrl}"></audio>
//         <p class="tafsir">التفسير (ابن كثير):<br>${tafsirText}</p>
//       `;
//       container.appendChild(card);

//     } catch(err) {
//       console.error(err);
//       container.textContent = 'حدث خطأ أثناء التحميل، يرجى المحاولة لاحقاً.';
//     }
//   }
// };


