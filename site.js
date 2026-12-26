const sets = [
 [
  [
   "Sayıları karşılaştırma",
   "8 ve 12 sayılarından hangisi daha büyüktür?",
   [
    "8",
    "12",
    "Eşitler"
   ],
   1,
   "8’den başlayıp 12’ye kadar ilerle.",
   "8’den sonra 9, 10, 11 ve 12 gelir. 12, sayı doğrusunda 8’in sağındadır."
  ],
  [
   "Ritmik sayma",
   "2, 4, 6, 8… Sırada hangi sayı var?",
   [
    "9",
    "12",
    "10"
   ],
   2,
   "Her adımda iki tane ekle.",
   "8’den iki adım ilerleyelim. Önce 9, sonra 10 gelir."
  ],
  [
   "Toplama",
   "Bir daldaki 5 kuşun yanına 3 kuş daha kondu. Şimdi dalda kaç kuş var?",
   [
    "8",
    "7",
    "2"
   ],
   0,
   "5’ten sonra üç adım say.",
   "5’in üzerine 3 ekleriz. 6, 7 ve 8. Dalda 8 kuş var."
  ],
  [
   "Çıkarma",
   "12 balonun 2’si uçtu. Kaç balon kaldı?",
   [
    "14",
    "9",
    "10"
   ],
   2,
   "Uçan balonları toplamdan çıkar.",
   "12’den iki adım geri sayalım. Önce 11, sonra 10. Geriye 10 balon kaldı."
  ]
 ],
 [
  [
   "Saat okuma",
   "Akrep 9 ile 10 arasında, yelkovan 6’da. Saat kaç?",
   [
    "09.00",
    "10.30",
    "09.30"
   ],
   2,
   "Yelkovan 6’yı gösterdiğinde yarım saat geçmiştir.",
   "Akrep 9’u geçmiş. Yelkovan yarım tur attığı için 30 dakika geçti. Saat dokuz buçuk."
  ],
  [
   "Çarpma",
   "4 tabakta üçer çilek var. Toplam kaç çilek var?",
   [
    "12",
    "7",
    "9"
   ],
   0,
   "Dört kez 3 ekle.",
   "3 + 3 + 3 + 3 = 12. Dört grup üç çilek, toplam 12 çilek eder."
  ],
  [
   "Bölme",
   "15 kalemi 3 arkadaş eşit paylaşıyor. Her birine kaç kalem düşer?",
   [
    "3",
    "5",
    "6"
   ],
   1,
   "Üç arkadaşın her birine sırayla bir kalem ver.",
   "15 ÷ 3 = 5. Her biri 5 kalem alırsa 5 + 5 + 5 = 15 olur."
  ],
  [
   "Uzunluk ölçme",
   "Bir kurdele 65 cm. 20 cm kesilirse kaç cm kalır?",
   [
    "85",
    "55",
    "45"
   ],
   2,
   "65’in içinden iki onluk çıkar.",
   "6 onluktan 2 onluk çıkınca 4 onluk kalır. 5 birliği eklersek 45 cm buluruz."
  ]
 ],
 [
  [
   "Çarpım tablosu",
   "6 sıranın her birinde 7 kitap var. Toplam kaç kitap var?",
   [
    "36",
    "42",
    "48"
   ],
   1,
   "Önce 5 sırayı düşün. Sonra 7 kitap daha ekle.",
   "5 × 7 = 35. Bir sıra daha ekleyince 35 + 7 = 42 kitap olur."
  ],
  [
   "Birim kesirler",
   "Aynı büyüklükteki iki pizzadan birinin dörtte biri, diğerinin sekizde biri kaldı. Hangi parça daha büyük?",
   [
    "1/4",
    "1/8",
    "Eşitler"
   ],
   0,
   "Bir bütünü daha çok parçaya böldüğünde her parça küçülür.",
   "1/4, iki tane 1/8 büyüklüğündedir. Dörtte bir daha büyüktür."
  ],
  [
   "Simetri",
   "Bir karenin kaç simetri doğrusu vardır?",
   [
    "2",
    "3",
    "4"
   ],
   2,
   "Köşegenleri de düşün.",
   "Yatay ve dikey orta çizgiler ile iki köşegen kareyi üst üste gelen iki parçaya böler."
  ],
  [
   "İki adımlı problem",
   "24 kurabiye 4 kutuya eşit konuyor. Her kutuya 2 kurabiye daha ekleniyor. Bir kutuda kaç kurabiye olur?",
   [
    "6",
    "8",
    "10"
   ],
   1,
   "Önce her kutuda kaç kurabiye olduğunu bul.",
   "24 ÷ 4 = 6. Her kutuya 2 daha eklenirse bir kutuda 6 + 2 = 8 kurabiye olur."
  ]
 ],
 [
  [
   "Denk kesirler",
   "3/4 kesrine denk olan kesir hangisi?",
   [
    "4/6",
    "3/8",
    "6/8"
   ],
   2,
   "Payı ve paydayı aynı sayıyla çarp.",
   "3 × 2 = 6 ve 4 × 2 = 8. Bir bütünün dörtte üçü ile sekizde altısı aynı miktardır."
  ],
  [
   "Açılar",
   "Hangi açı dar açıdır?",
   [
    "45°",
    "90°",
    "120°"
   ],
   0,
   "Dar açı, dik açıdan küçüktür.",
   "Dik açı 90° ölçüsündedir. 45° bundan küçük, 120° ise büyüktür."
  ],
  [
   "Bölme",
   "168 bilye 8 kutuya eşit paylaştırılıyor. Her kutuya kaç bilye düşer?",
   [
    "20",
    "21",
    "24"
   ],
   1,
   "168’i 160 ve 8 olarak ayır.",
   "160 ÷ 8 = 20 ve 8 ÷ 8 = 1. Bir kutuda 20 + 1 = 21 bilye olur."
  ],
  [
   "Alan",
   "Kenarları 12 cm ve 5 cm olan dikdörtgenin alanı kaç cm²?",
   [
    "34",
    "17",
    "60"
   ],
   2,
   "Alan için iki komşu kenarın uzunluklarını çarp.",
   "Her sırada 12 birim kare bulunan 5 sıra düşün. 12 × 5 = 60 cm²."
  ]
 ]
];
const toggle=document.querySelector('#toggle'),links=document.querySelector('#links')
function closeNav(){toggle.setAttribute('aria-expanded','false');links.classList.remove('open')}
toggle.hidden=false
toggle.onclick=()=>toggle.setAttribute('aria-expanded',String(links.classList.toggle('open')))
links.addEventListener('click',closeNav)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){closeNav();toggle.focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('.nav'))closeNav()})
const box=document.querySelector('.quiz')
if(box){
 const g=Number(box.dataset.grade),pool=g?sets[g-1]:sets.map((q,i)=>q[[2,0,0,1][i]])
 const $=s=>box.querySelector(s),next=$('.next'),hint=$('.hint'),statusLine=$('.feedback')
 let index=0,done=false
 function show(focus){
 const [topic,text,choices,answer,clue,why]=pool[index]
 done=false
 $('.subject').textContent=topic
 $('.progress').textContent=(index+1)+' / '+pool.length
 $('.dots').innerHTML=pool.map((_,i)=>'<i class="'+(i<=index?'on':'')+'"></i>').join('')
 $('.choices').replaceChildren()
 $('h3').textContent=text
 statusLine.textContent=''
 hint.hidden=false;next.hidden=true
 hint.onclick=()=>{statusLine.textContent=clue}
 choices.forEach((s,i)=>{
 const btn=document.createElement('button');btn.textContent=s
 btn.onclick=()=>{
 if(done)return
 if(i!==answer){btn.classList.add('wrong');statusLine.textContent='Tekrar dene. '+clue;return}
 btn.classList.add('good');done=true;hint.hidden=true;next.hidden=false
 for(const b of $('.choices').children)b.setAttribute('aria-disabled','true')
 const last=index===pool.length-1
 statusLine.textContent=(last?'Dört soruyu da çözdün! ':'Doğru! ')+why
 next.textContent=last?'Yeniden oyna':'Sonraki soru →'
 }
 $('.choices').append(btn)
 })
 if(focus)$('h3').focus({preventScroll:true})
 }
 next.onclick=()=>{index=(index+1)%pool.length;show(true)}
 show(false)
}
