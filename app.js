const $=i=>document.getElementById(i),AR=s=>String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),P=n=>String(n).padStart(2,'0');
const LOC={lat:31.0409,lon:31.3785,name:'المنصورة'};
const WC=c=>c==0?['☀️','صافٍ']:c<=2?['⛅','غائم جزئيًا']:c==3?['☁️','غائم']:c<50?['🌫️','ضباب']:c<70?['🌧️','مطر']:c<80?['❄️','ثلج']:c<90?['🌦️','زخات']:['⛈️','عاصفة'];
let lastMin=-1,vi=0,dn=0;
function clock(){const n=new Date(),h=n.getHours();
 $('hm').textContent=`${(h%12)||12}:${P(n.getMinutes())}`;$('ap').textContent=h<12?'ص':'م';
 $('greg').textContent=n.toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'});
 $('day').textContent=n.toLocaleDateString('ar-EG',{weekday:'long'});
 $('hij').textContent=n.toLocaleDateString('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).replace(/ هـ$/,'')+' هـ';
 if(n.getMinutes()!==lastMin){lastMin=n.getMinutes();verse();$('app').style.transform=`translate(${(lastMin%5-2)*2}px,${(lastMin%3-1)*2}px)`}}
async function verse(){let t,s;
 try{const c=new AbortController();setTimeout(()=>c.abort(),6000);
  for(let k=0;k<4&&!t;k++){const r=await(await fetch(`https://api.alquran.cloud/v1/ayah/${1+Math.floor(Math.random()*6236)}/quran-uthmani`,{signal:c.signal})).json(),d=r.data;
   if(d.text.length<=130&&d.numberInSurah>1){t=d.text;s=`${d.surah.name} ${AR(d.numberInSurah)}`}}}catch(e){}
 if(!t){[t,s]=VERSES[vi++%VERSES.length]}
 const v=$('v');v.classList.add('fade');setTimeout(()=>{v.textContent='﴿ '+t+' ﴾';$('vs').textContent=s;$('deed').textContent='✦ '+DEEDS[dn++%DEEDS.length];v.classList.remove('fade')},800)}
async function weather(){try{
 const r=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${LOC.lat}&longitude=${LOC.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto&forecast_days=4`)).json(),c=r.current,[i,d]=WC(c.weather_code);
 $('wic').textContent=i;$('wt').textContent=Math.round(c.temperature_2m)+'°';$('wd').textContent=d;$('wf').textContent='الإحساس '+Math.round(c.apparent_temperature)+'°';$('wh').textContent='الرطوبة '+c.relative_humidity_2m+'%';
 $('fc').innerHTML=[1,2,3].map(k=>{const dt=new Date(r.daily.time[k]);return`<div>${k==1?'غدًا':dt.toLocaleDateString('ar-EG',{weekday:'long'})}<span>${WC(r.daily.weather_code[k])[0]}</span>${Math.round(r.daily.temperature_2m_min[k])}° / ${Math.round(r.daily.temperature_2m_max[k])}°</div>`}).join('');
 }catch(e){$('wd').textContent='لا يوجد اتصال'}}
function locate(){navigator.geolocation&&navigator.geolocation.getCurrentPosition(p=>{LOC.lat=p.coords.latitude;LOC.lon=p.coords.longitude;LOC.name='موقعك الحالي';$('city').textContent=LOC.name;weather()},()=>{},{timeout:8000})}
async function wake(){try{await navigator.wakeLock.request('screen')}catch(e){}}
document.addEventListener('visibilitychange',()=>!document.hidden&&wake());
clock();setInterval(clock,1000);weather();setInterval(weather,900000);locate();wake();
