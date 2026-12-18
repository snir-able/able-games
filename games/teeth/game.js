/* =====================================================================
   שומרים על חיוך מנצח — צחצוח שיניים לפני השינה (games/teeth)
   התסריט: games/teeth/script.csv (19 שקפים). נבנה מהטמפלייט (games/_template/game.js).
   A/E_/I = קבצים משותפים של המנוע, GA/GI = קבצי המשחק (games/teeth/assets/).
   ===================================================================== */
window.ABLE_GAME=({A,I,E_,GA,GE,GI})=>{

/* ---------- קריינות משתנה: טבלת מיפוי אחת ----------
   הקבצים: games/teeth/assets/audio/trimmed/NN.mp3 — 01 כותרת לשניהם, 02–20 אופק, 21–39 אלה (באותו סדר).
   סבב 2 (2026-12-14): 06, 25 ו-42–57 הם MP3 ב-redo/trimmed/. ה-06 וה-25 הישנים, וגם 40 ו-41, נשארו ב-trimmed/ ולא בשימוש.
   המיפוי עוד לא אושר סופית בהאזנה: תיקון = שינוי מספר בטבלה הזו בלבד.        [אופק, אלה] */
const CLIP={
  title:    [1, 1],   // 1  שומרים על חיוך מנצח
  together: [42, '43_v2'], // 3  ונצליח ביחד לצחצח את השיניים בקלות! (אחרי הקטע הקבוע "היום, אנחנו נלמד, נתרגל")
  bedtime:  [3, 22],  // 4  עכשיו זה זמן ההתארגנות שלי לשינה.
  bathroom: [4, 23],  // 4  אני עומד/ת בחדר הרחצה...
  askPaste: [5, 24],  // 4  תוכלו בבקשה לשים לי משחה...
  drag:     [6, 25],  // 4  גררו את המשחה אל המברשת שלי, או לחצו על המשחה ואז על המברשת
  ready:    [7, 26],  // 5  מעולה! עכשיו המברשת שלי מוכנה...
  tickle:   [8, 27],  // 6  אוי, רגע... תחושה מדגדגת
  emoQ:     [9, 28],  // 8  איך לדעתכם אני מרגיש/ה...
  breathe:  [10, 29], // 11 הגוף שלי אומר לי לנשום עמוק...
  whatQ:    ['44_v3', '51_v3'], // 12 מה אתם חושבים שמדגדג לי? לחצו על המברשת, על המשחה, או על "לא יודעים". (הוקלט מחדש? לעדכן גם את CARD_AT)
  nBrush:   [45, '52_v2'], // 12 המברשת (שלושת השמות: רק במעבר עכבר או במקלדת)
  nPaste:   [46, 53], // 12 המשחה
  nDont:    [47, 54], // 12 לא יודעים
  aBrush:   [48, 55], // 12 יכול להיות! המברשת זזה לי בפה הלוך ושוב.
  aPaste:   [49, 56], // 12 יכול להיות! למשחה יש טעם חזק.
  aDont:    [50, 57], // 12 זה בסדר לא לדעת. נחשוב ביחד.
  think:    [11, 30], // 13 אני חושב/ת שהמברשת מדגדגת...
  rinse:    [12, 31], // 13 אסיים לצחצח... הכל בסדר.
  help:     [13, 32], // 14 תוכלו לעזור לי לשטוף את הפה שלי?
  tapReq:   [14, 33], // 14 לחצו על ברז הכיור...
  full:     [15, 34], // 15 יופי! הכוס שלי מלאה...
  back:     [16, 35], // 16 חזרתי.
  relief:   [17, 36], // 17 אההה... התחושה הלא נעימה עברה!
  goOn:     [18, 37], // 17 אני יכול/ה להמשיך להתארגן לשינה.
  success:  [19, 38], // 18 צחצחתי שיניים... + עכשיו אני מרגיש/ה הרבה יותר טוב! (קובץ אחד)
  everytime:[20, 39]  // 19 ומעכשיו, בכל פעם שתצחצחו...
};
const REDO=n=>{n=parseInt(n);return n===6||n===25||n>=42};   // '44_v3' = גרסה חדשה של 44, גם היא ב-redo/trimmed/
const CARD_AT={ofek:[2.96,4.20,5.64],ella:[2.86,4.14,5.57]};   // שקף 12: השנייה בקובץ whatQ שבה נאמר כל שם (המברשת, המשחה, לא יודעים)
const V=(k,c)=>{const n=CLIP[k][c==='ella'?1:0],f=String(n).padStart(2,'0');return GA(REDO(n)?'redo/trimmed/'+f+'.mp3':'trimmed/'+f+'.mp3')};
const FX=n=>GA(n+'.mp3');                        // אפקטים של המשחק: games/teeth/assets/audio/sfx_*.mp3
const F=(c,n)=>c==='ella'?E_(n):A(n);            // קריינות קבועה של המנוע, בקול של הדמות
const both=f=>({ofek:f('ofek',false),ella:f('ella',true)});   // f(char, isElla) → אירועים

/* ---------- תמונות ----------
   כל התמונות של המשחק ב-games/teeth/assets/img/<name>.webp.
   אם צריך placeholder זמני: שמים games/teeth/assets/_placeholder/<name>.svg ומוסיפים את השם ל-PH. */
const PH=new Set([]);   // כרגע כל התמונות אמיתיות
const IMG=n=>PH.has(n)?GI(`../_placeholder/${n}.svg`):GI(n);

/* ---------- נכסים שמגיעים מהמעצב (הערות ה-QA של שניר, 2026-12-14) ----------
   שם שנמצא ב-NEW = הקובץ כבר ב-assets/img והמשחק משתמש בו. שם שעוד לא שם = נשאר מה שהיה. */
const NEW=new Set([
  'ofek_pj_neutral_v2','ofek_pj_calm','ofek_pj_calm_awake','ofek_pj_worried_v2','ofek_pj_sad_v2', 'ella_pj_neutral_v2','ella_pj_calm','ella_pj_calm_awake','ella_pj_worried','ella_pj_sad_v2',
  'emo_pj_ofek_ragua','emo_pj_ofek_mevulbal','emo_pj_ofek_hosesh_v2','emo_pj_ofek_atzuv_v2', 'emo_pj_ella_ragua','emo_pj_ella_mevulbal','emo_pj_ella_hosesh','emo_pj_ella_atzuv_v2',
  'bg_kidroom_night','icon_tingle']);
const has=n=>NEW.has(n), pick=(n,old)=>has(n)?GI(n):old;

/* ---------- מקומות על הרקע (1280x720) ----------
   הפסים על הקיר: y≈312 ו-535. כל מספר של מקום נרשם כאן פעם אחת. */
/* bg_sink_v2: כיור שקוע בשיש. המספרים נמדדו על הרקע הזה (מהמעצב) */
const SINK={bg:'bg_sink_v2', spout:[355.5,244],            // פיית הברז
  basinY:372, cupY:307,                                    // איפה הזרם נגמר: בלי כוס, ובתוך הכוס
  tap:[278,195,140,146], cup:[329,298,52,62], zoom:{x:350,y:330,s:2}};
const BG=GI(SINK.bg);
const BED=pick('bg_kidroom_night',GI('bg_kidroom'));   // חדר השינה אחרי שטיפת הפה – בלילה
const NEAR=815;                  // ליד הכיור: איפה שהדמות עומדת בכל שקפי חדר הרחצה (קודם 1110/860)
const BRUSH=[1102,332,158,178];  // המברשת (יעד הגרירה בשקף 4), מימין לדמות, בין שני הפסים
const PASTE=[935,332,155,178];   // המשחה, בין הדמות למברשת
/* איפה שהמברשת נראית בסוף שקף 4 (התמונה יושבת 8% בתוך המסגרת, בלי מסגרת 4px) – שקף 5 מתחיל בדיוק שם */
const BRUSH_DONE=(([x,y,w,h])=>{const iw=(w-8)*.84,ih=(h-8)*.84,pw=ih*360/440;return [Math.round(x+4+(w-8)*.08+(iw-pw)/2),Math.round(y+4+(h-8)*.08),Math.round(pw),Math.round(ih)]})(BRUSH);
const MOUTH={ofek:[NEAR-57,324,86,105],ella:[NEAR-54,312,86,105]};   // המברשת ליד הפה (ראש המברשת על הפה)
const water=(h,off)=>({x:SINK.spout[0],y:SINK.spout[1],h,off,w:14});
/* שלושת השקפים 8–10 (מקשיבים, בחירה, מה מדגדג לי): הדמות באותו מקום בימין, כדי שלא תקפוץ; משם היא ניגשת לכיור */
const RIGHT=970;

/* זרם המים (עיצוב של המעצב, הערות 13 ו-17) – עותק של assets/water/water.js. שינוי בעיצוב: לעדכן בשני המקומות */
function waterCss(basinH,cupH){
  const svg=h=>{ // גוף הזרם: 14×h, מצטמצם מעט כלפי מטה, קצה מעוגל
    const b=h-.5, d=`M2 0H12C11.6 ${h*.3} 10.7 ${h*.55} 10.7 ${b-5}C10.7 ${b-1.8} 9.1 ${b} 7 ${b}C4.9 ${b} 3.3 ${b-1.8} 3.3 ${b-5}C3.3 ${h*.55} 2.4 ${h*.3} 2 0Z`;
    return `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='14' height='${h}' viewBox='0 0 14 ${h}'><defs><linearGradient id='g' x1='0' x2='1'><stop offset='.12' stop-color='#8fcbe8'/><stop offset='.36' stop-color='#eefaff'/><stop offset='.6' stop-color='#c4ebfa'/><stop offset='.88' stop-color='#7dbfe2'/></linearGradient></defs><path d='${d}' fill='url(#g)' fill-opacity='.94' stroke='#4f93bd' stroke-opacity='.6' stroke-width='.9'/></svg>`)}")`;
  };
  const S='#stage .water', C=S+':has(~ .tcup)', A=svg(basinH), B=svg(cupH);
  return `
${S} i{border-radius:0;box-shadow:none;background:${A} 0 0/100% 100% no-repeat}
${C}{z-index:2}
${C} i{background-image:${B}}
/* ברק רך שיורד לאט בתוך הזרם */
${S} i::after{border-radius:0;opacity:.85;animation:wflow 1.1s linear infinite;
  background:radial-gradient(1.6px 11px at 50% 50%,#fff 30%,rgba(255,255,255,0)) 4px 0/4px 46px repeat-y,
             radial-gradient(1.3px 8px at 50% 50%,#fff 30%,rgba(255,255,255,0)) 7px 23px/4px 46px repeat-y;
  -webkit-mask:${A} 0 0/100% 100% no-repeat;mask:${A} 0 0/100% 100% no-repeat}
${C} i::after{-webkit-mask-image:${B};mask-image:${B}}
@keyframes wflow{from{background-position:4px 0,7px 23px}to{background-position:4px 46px,7px 69px}}
/* נקודת הנחיתה: שלולית קטנה ושתי טבעות שמתרחבות לאט */
${S} b{width:52px;height:15px;bottom:-6px;border:0;animation:none;scale:1;opacity:1;
  background:radial-gradient(closest-side,rgba(240,251,255,.95) 25%,rgba(168,218,242,.75) 60%,rgba(168,218,242,0))}
${S} b::before,${S} b::after{content:'';position:absolute;inset:0;border-radius:50%;border:1.5px solid rgba(92,160,200,.75);
  opacity:0;animation:wring 2.2s ease-out infinite}
${S} b::after{animation-delay:1.1s}
${C} b{width:28px;height:9px;bottom:-4px}
@keyframes wring{0%{scale:.3;opacity:0}15%{opacity:.8}100%{scale:1.15;opacity:0}}
.calm ${S} i::after,.calm ${S} b::before,.calm ${S} b::after{animation:none}
.calm ${S} b::before{opacity:.5;scale:.8}
`;
}

/* ---------- מיני סרטון: שטיפת הפה (שקף הפעולה) ----------
   שניר, 2026-12-14: "כמו מעין מיני סרטון כזה נחמד... שכולל את השטיפה בכיור". 7.3 שניות, אחרי "הכוס שלי מלאה".
   render(root,t,calm) היא פונקציה של הזמן בלבד: אותו t נותן תמיד אותה תמונה, ולכן ההשהיה פשוטה. תצוגה לבד: qa/rinse-preview.html */
const rinseFilm=(c,img)=>{
  const SLOW=1.5;                                      // שניר, 2026-12-15: "מהר ותזזיתי מדי" – כל הסרטון (תנועה וצלילים) איטי פי 1.5
  const X=815, FLOOR=702, H=c==='ella'?490:505;        // אותו גובה כמו במנוע (BODY), כדי שלא תהיה קפיצה בגודל
  const MOUTH={ofek:[.499,.270],ella:[.499,.212]}[c]; // הפה ב-swish, כחלק מרוחב 400 ומגובה הדמות
  const SMILE={ofek:[.563,.255],ella:[.563,.222]}[c];   // ליד קצה החיוך, לנצנוץ
  const DX={ofek:{cup:0,drink:0,swish:0,happy:-1},ella:{cup:0,drink:-1,swish:-1,happy:-2}}[c];   // יישור עדין בין התנוחות (נמדד, פיקסלים)
  const DUR=7.3;
  // מצלמה: [מרכז x, מרכז y, זום]. הראשונה = בדיוק הזום של המנוע על הכיור (SINK.zoom)
  const SINK=[350,300,2], MED=[X,375,1.6], FACE=[X,c==='ella'?312:300,2.4], BASIN=[350,345,3], END=[X,c==='ella'?338:328,1.9];
  const CAM=[[0,.95,SINK,MED,0],[1.1,2.75,MED,FACE,0],[3.5,4.4,FACE,BASIN,.1],[5.55,6.45,BASIN,END,.1]];   // [מ, עד, ממצב, למצב, התרחקות קלה באמצע]
  const PUD=[281,324,132,57], DRAIN=[347,372];           // השלולית ונקודת הפתח
  const DROPS=[[190,0,78,76,-9,0],[412,30,74,70,9,.05],[190,82,48,46,-14,.1],[320,94,44,44,2,.03],[470,94,44,40,13,.08]];   // [x,y,w,h בתמונה 640x279, סטייה לצד, השהיה]
  const STAR=[[0,0,24,0],[17,-15,14,.14],[19,12,11,.26]];
  const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), u=(t,a,b)=>cl((t-a)/(b-a)), io=x=>(1-Math.cos(Math.PI*x))/2, bell=(t,a,b)=>Math.sin(Math.PI*u(t,a,b));
  const at=(x,y,w,h)=>`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  const pose=p=>`<img class="rf-p" data-p="${p}" src="${img(c+'_pj_'+p)}" alt="" style="margin-left:${DX[p]}px">`;
  const html=`<style>
    .rf-cam,.rf-cam *{position:absolute}.rf-cam{inset:0;transform-origin:0 0}
    .rf-bg{inset:0;width:100%;height:100%;object-fit:cover}
    .rf-fig{transform-origin:50% 100%}.rf-set{inset:0;isolation:isolate}
    .rf-p{left:50%;top:0;height:100%;width:auto;max-width:none;translate:-50% 0;visibility:hidden;mix-blend-mode:plus-lighter}
    .rf-ground{left:85px;bottom:-17px;width:230px;height:39px;border-radius:50%;background:radial-gradient(closest-side,rgba(16,72,98,.30),rgba(16,72,98,0))}
    .rf-star{opacity:0;overflow:visible}
    .rf-pud,.rf-drop,.rf-cup{opacity:0}.rf-cup{object-fit:contain}
  </style><div class="rf-cam">
    <img class="rf-bg" src="${img('bg_sink_v2')}" alt="">
    <img class="rf-cup" src="${img('cup_full')}" alt="" style="${at(329,298,52,62)}">
    <img class="rf-pud" src="${img('rinse_puddle')}" alt="" style="${at(...PUD)};transform-origin:${DRAIN[0]-PUD[0]}px ${DRAIN[1]-PUD[1]}px">
    ${DROPS.map(([x,y,w,h])=>`<img class="rf-drop" src="${img('rinse_drops')}" alt="" style="${at(...PUD)};clip-path:inset(${y/2.79}% ${100-(x+w)/6.4}% ${100-(y+h)/2.79}% ${x/6.4}%)">`).join('')}
    <div class="rf-fig" style="${at(X-200,FLOOR-H,400,H)}"><i class="rf-ground"></i>
      <div class="rf-set">${['cup','drink','swish','happy'].map(pose).join('')}</div>
      <div class="rf-cheek" style="inset:0;-webkit-mask:radial-gradient(34px 25px at ${MOUTH[0]*400}px ${MOUTH[1]*H}px,#000 45%,transparent);mask:radial-gradient(34px 25px at ${MOUTH[0]*400}px ${MOUTH[1]*H}px,#000 45%,transparent)"><img class="rf-p rf-in" src="${img(c+'_pj_swish')}" alt="" style="margin-left:${DX.swish}px;mix-blend-mode:normal"></div>
      ${STAR.map(([x,y,d])=>`<svg class="rf-star" viewBox="-10 -10 20 20" style="${at(SMILE[0]*400+x-d/2,SMILE[1]*H+y-d/2,d,d)}"><path d="M0-10Q1.6-1.6 10 0Q1.6 1.6 0 10Q-1.6 1.6-10 0Q-1.6-1.6 0-10Z" fill="#fff" stroke="#F6C453" stroke-width="1.1" stroke-linejoin="round"/></svg>`).join('')}
    </div></div>`;

  /* החלפת תנוחה: בבת אחת, ברגע אחד, ולכן בכל פריים יש תנוחה אחת שלמה עם יד וכוס. הקפיצה הקטנה של הגוף (hop) מרככת את המעבר.
     (קודם היה "וילון" שעבר בין התנוחות, ובדרך היד והכוס נעלמו) */
  const SWAP=[[1.28,'drink'],[2.23,'swish'],[4.95,'happy']];
  function render(root,t,calm){
    const q=s=>root.querySelector(s),qa=s=>root.querySelectorAll(s);
    // מצלמה: מלבן המבט זז בקו ישר (x, y ו-1/זום), ולכן אף פעם לא יוצא מגבולות הרקע
    let v=SINK;for(const [a,b,A,B,k] of CAM)if(t>=a){const e=io(u(t,a,b)),w=1/A[2]+(1/B[2]-1/A[2])*e+k*Math.sin(Math.PI*e);v=[A[0]+(B[0]-A[0])*e,A[1]+(B[1]-A[1])*e,1/w]}
    if(calm)v=[640,360,1];
    const z=v[2],hx=640/z,hy=360/z,cx=cl(v[0],hx,1280-hx),cy=cl(v[1],hy,720-hy);
    q('.rf-cam').style.transform=`translate(${640-cx*z}px,${360-cy*z}px) scale(${z})`;
    // תנוחות
    let now='cup';for(const [a,p] of SWAP)if(t>=a)now=p;
    qa('.rf-set .rf-p').forEach(im=>{im.style.visibility=im.dataset.p===now?'visible':'hidden'});
    // גוף: שתי לגימות קטנות, נדנוד בשטיפה, ורכינה עדינה אל הכיור
    const env=Math.min(u(t,2.35,2.7),1-u(t,3.35,3.7)),sw=Math.sin((t-2.35)*Math.PI*2/.72)*env;
    const sip=bell(t,1.42,1.76)+bell(t,1.76,2.1),lean=t<4.9?io(u(t,3.4,4.3)):0,pop=bell(t,6.35,6.85),hop=bell(t,1.14,1.42)+bell(t,2.09,2.37);
    q('.rf-fig').style.transform=calm?'none':`translate(${-70*lean}px,${-1.6*sip-3*hop}px) rotate(${(.7*sip+.75*sw-6*lean).toFixed(3)}deg) scale(${(1+.006*pop).toFixed(4)})`;
    // המים עוברים מלחי ללחי: רק אזור הפה זז, מעט. בלי בועות: על הפנים הן נראו כמו דמעות, ועל השיער כמו עגילים
    const ck=q('.rf-cheek'),cin=ck.querySelector('img');cin.style.visibility=!calm&&now==='swish'&&env>0?'visible':'hidden';cin.style.transform=`translateX(${(2.6*sw).toFixed(2)}px)`;
    // הכוס שמתחת לברז נעלמת כשהמצלמה יוצאת לדרך (הדמות כבר מחזיקה אותה)
    const cup=q('.rf-cup');cup.style.opacity=calm?0:1-u(t,0,.22);cup.style.transform=`translateY(${-12*io(u(t,0,.22))}px)`;
    // הכיור: כמה טיפות קופצות, שלולית קטנה, והיא מתכווצת אל הפתח
    const gr=io(u(t,4.2,4.6)),dr=u(t,4.8,5.5),pud=q('.rf-pud'),d2=dr*dr*(3-2*dr);
    pud.style.opacity=calm?Math.min(u(t,4.2,4.4),1-u(t,5.2,5.45)):Math.min(u(t,4.2,4.35),1-u(t,5.38,5.5));
    pud.style.transform=calm?'none':`scale(${(.35+.65*gr)*(1-.9*d2)})`;
    qa('.rf-drop').forEach((d,k)=>{const [x,y,w,h,side,dl]=DROPS[k],e=u(t,4.3+dl,4.98+dl),up=4*e*(1-e),s=PUD[2]/640;
      if(calm){d.style.opacity=Math.min(u(t,4.2,4.4),1-u(t,4.75,5));d.style.transform='none';return}
      // מתחילות בתוך המים, עולות עד המקום שצוירו בו, ונופלות חזרה
      const low=(200-(y+h/2))*s;d.style.opacity=Math.min(1,up*2.6);d.style.transform=`translate(${(side*.35*(e-.5)*2).toFixed(2)}px,${(low*(1-up)-2*up).toFixed(2)}px)`});
    qa('.rf-star').forEach((s,k)=>{const a=6.35+STAR[k][3],e=u(t,a,a+.75);s.style.opacity=calm?u(t,6.35,6.65)*(k?0:1):Math.min(1,Math.sin(Math.PI*e)*1.4);s.style.transform=calm?'none':`scale(${.35+.65*Math.sin(Math.PI*e)}) rotate(${18*e}deg)`});
  }
  // הזמנים בתוך render נשארו כמו שהם; SLOW מאט את כולם יחד
  return {html,render:(root,t,calm)=>render(root,t/SLOW,calm),dur:DUR*SLOW,sounds:[[2.2,'sfx_swish.mp3'],[4.2,'sfx_rinse_sink.mp3'],[6.35,'sfx_sparkle.mp3']].map(([t,f])=>[t*SLOW,f])};
};
const RINSE=rinseFilm('ofek',GI), FILM=.7;   // FILM = כמה שניות אחרי המשפט "יופי!" הסרטון מתחיל

/* ---------- שקף הבחירה (12) ----------
   המנוע ממלא את כל המסגרת [x,y,w,h], ולכן w = h × היחס של הקובץ (רוחב/גובה). אחרת התמונה נמתחת. מרכז התמונה: x≈106 */
const guess=(k,label,card,img,box,name,ans,text)=>{const e={k,card};for(const c of ['ofek','ella'])e[c]={label,img:box,src:GI(img),name:V(name,c),answer:{t:0,a:V(ans,c),text}};return e};

const title={text:'שומרים על חיוך מנצח'};   // רווח קשיח: "שומרים על / חיוך מנצח" בשתי שורות

/* ---------- הדמויות בפיג'מה (נוצרו ב-Recraft מהקבצים המקוריים, אושרו ע"י שניר) ----------
   calm/worried/sad = הדמות לפי הרגש שנבחר (שקף הכלי המעשי), neutral = לפני הבחירה. עד שהקובץ קיים: העמידה בפיג'מה. */
const PJ=c=>{const g=p=>pick(c+'_pj_'+p,GI(c+'_pj_stand'));
  return {stand:GI(c+'_pj_stand'),happy:GI(c+'_pj_happy'),confused:GI(c+'_pj_confused'),cup:GI(c+'_pj_cup'),jump:GI(c+'_pj_jump'),arms:GI(c+'_pj_arms'),   // jump: "הצלחנו", arms: "הדרך שלנו"
    calm:g('calm_awake'),   // רגוע, אחרי ש"מקשיבים" הופיע: עיניים פקוחות בלי חיוך. לפני כן (שקף כלי מעשי) העיניים עצומות, ר' EYES (שניר, הערה 31)
    // v2 של אופק (יד ליד הפה): הרגליים בתמונה 6 פיקסלים ימינה, ולכן המרכז נמדד לפי הרגליים (cb) והעמידה לא קופצת
    worried:c==='ofek'?{src:g('worried_v2'),cb:[.308,0,1,.539]}:g('worried'),sad:g('sad_v2'),...(has(c+'_pj_neutral_v2')?{neutral:GI(c+'_pj_neutral_v2')}:{})}};
/* כרטיסי הרגש בשקף הבחירה: פרצופים בפיג'מה */
const CARD=(c,k,old)=>pick('emo_pj_'+c+'_'+k,old);

/* הערה 31 (שניר): בחר "רגוע" = עיניים עצומות, ורק כש"מקשיבים" מופיע הן נפתחות, בלי חיוך.
   הדמות עצמה כבר בעיניים פקוחות (calm_awake), ומעליה תמונת העיניים העצומות, שנמוגה עם cue 'scrub:0' (לא hide: בחזרה לשקף המנוע מדלג על hide, והעיניים היו נעצמות שוב; scrub רק שם class על התמונה). מופיעה רק כשנבחר "רגוע" (ה-CSS למטה) */
const EYES={img:{ofek:GI('ofek_pj_calm'),ella:GI('ella_pj_calm')},box:[892.23,197,155.54,505],pop:false,alt:''};

/* עיצוב קטן שהוא רק של המשחק הזה: אייקון "מדגדג בפה" ככרטיס לבן (כמו כרטיסי הבחירה) */
const css=document.createElement('style');
css.textContent=`#stage .sit[src*="icon_tingle"]{box-sizing:border-box;padding:16px;object-fit:contain;background:#fff;border:2.5px solid var(--line);border-radius:var(--r-card);box-shadow:var(--press)}
/* התקריב לכיור איטי ורגוע יותר (במנוע 1.6 שניות) */
#stage .world{transition:transform 2.4s cubic-bezier(.45,0,.25,1)}.calm #stage .world{transition:none}
/* הדמות בשקפים 5 ו-8–11 כבר עומדת במקום: בלי עלייה מלמטה ובלי הבהוב במעבר */
#stage .who.f,#stage .walk>.f,#stage .scene:has(.emos.keep)>.fig.f,#stage .scene:has(.emos.keep)>.ground.f{transition:none;transform:none}
/* שקף 9: שלושה כרטיסים ליד הדמות (שניים בשורה ו"לא יודעים" מתחתם), התמונה למעלה והשם מתחתיה */
#stage .emos.keep .emo{width:335px;height:245px}
#stage .emos.keep .emo b{left:0;top:178px;width:100%;height:56px;font-size:42px!important}
/* והרקע מתעמעם בעדינות כשהכרטיסים מופיעים */
#stage .scene:has(.emos.keep){background:#14304a}
#stage .scene:has(.emos.keep)>img.bg{transition:opacity .9s ease}
#stage .scene:has(.emos.keep .emo.in)>img.bg{opacity:.68}`
  +`
/* העיניים העצומות מעל הדמות (הערה 31): רק כשנבחר "רגוע". כל עוד הן מוצגות הדמות שמתחת מוסתרת, וכשהן נמוגות היא כבר שם (בלי הבהוב ובלי תזוזה) */
#stage .scene>.sit[src$="_pj_calm.webp"]{display:none;object-fit:contain;transform:translateY(22px);--d:.9s!important}
#stage .scene>.sit.in[src$="_pj_calm.webp"]{transform:none}
#stage .scene>.sit[src$="ella_pj_calm.webp"]{left:887.19px!important;top:212px!important;width:165.62px!important;height:490px!important}
#stage .scene:has(>.who img[src*="_pj_calm_awake"])>.sit[src$="_pj_calm.webp"]{display:block}
#stage .scene>.sit.scrub[src$="_pj_calm.webp"]{opacity:0!important;animation:none!important}
#stage .scene:has(>.sit[src$="_pj_calm.webp"]:not(.scrub))>.who img.char[src*="_pj_calm_awake"]{visibility:hidden}
`
  +waterCss(SINK.basinY-SINK.spout[1],SINK.cupY-SINK.spout[1]);
document.head.append(css);

return {name:'שומרים על חיוך מנצח', studio:false,   // מצב עריכה כבוי: שניר אישר את המשחק (2026-12-16)
  titleSwap:true,       // כותרת חדשה: הישנה יוצאת, ואז החדשה מופיעה
  titleFade:true,       // כותרת חדשה באותו רקע: בהדרגה. ברקע אחר היא זזה (titleByBg במנוע, שניר 2026-12-17)
  hearTitle:true,       // קריינות הכותרת מתחילה בנגיעה או במקש הראשונים, בכל מקום בדף
  resetOnSwitch:true,   // החלפת דמות באמצע = המשחק מתחיל מחדש עם הקריינות של הדמות החדשה
  lock:true,            // אי אפשר לגרור, ללחוץ או לבחור עד שההוראה נגמרת (שניר, הערה 23)
  figs:{ofek:PJ('ofek'),ella:PJ('ella')}, slides:[
  // 1 פתיחה
  {type:'opening', label:'פתיחה', title:title.text, titleIcon:IMG('icon_toothbrush'), board:[600,158,588,196], iconSize:104,   // שלט פתיחה קטן יותר – רק במשחק הזה
   
    narration:[{t:.4,a:V('title'),text:'שומרים על חיוך מנצח'}], hoverStart:A('start_hover')},
  // 2 בחירת דמות (קבוע)
  {type:'choose', label:'בחירת דמות', title:'עם מי תרצו לשחק היום?', narration:[{t:.6,a:A('choose_title'),text:'עם מי תרצו לשחק היום?'}]},
  // 3 מה נעשה היום — הקטע הקבוע "היום, אנחנו נלמד, נתרגל" (נעצר ב-cut) ואז 42/43 צמוד אליו. שלוש התחנות לפי המילים בקובץ: t = התחלת המשפט + השנייה בקובץ / 1.1 (TEMPO במנוע)
  {type:'plan', label:'מה נעשה היום', title:'מה נעשה היום?',
    N:{ofek:[{t:0,a:A('intro_hello_ofek'),text:'איזה כיף שאתם כאן! אני אופק. נעים מאוד!'},{t:3.5,cue:'title'},{t:4.5,a:A('intro_today_ofek'),cut:1.75,text:'היום, אנחנו נלמד, נתרגל'},   // cut: עוצרים אחרי "נתרגל"
         {t:5.72,cue:0},{t:6.88,cue:1},{t:7,cue:2,a:V('together','ofek'),gap:.05,text:'ונצליח ביחד לצחצח את השיניים בקלות!'},
         {t:7.1,a:A('intro_ready_ofek'),text:'מוכנים? בואו נצא לדרך!'}],
       ella:[{t:0,a:A('intro_hello_ella'),text:'איזה כיף שאתם כאן! אני אלה. נעים מאוד!'},{t:3,cue:'title'},{t:3.958,a:A('intro_today_ella'),cut:1.64,text:'היום, אנחנו נלמד, נתרגל'},
         {t:4.98,cue:0},{t:6.16,cue:1},{t:6.4,cue:2,a:V('together','ella'),gap:.05,text:'ונצליח ביחד לצחצח את השיניים בקלות!'},
         {t:6.5,a:A('intro_ready_ella'),text:'מוכנים? בואו נצא לדרך!'}]}},
  // 4 שגרה 1/2 — גוררים את המשחה אל המברשת; המברשת מתחלפת למברשת עם משחה
  {type:'routine', label:'שגרה', auto:.3, title:'זמן התארגנות לשינה', icon:'icon_calendar', bg:BG, figX:NEAR, water:water(SINK.basinY-SINK.spout[1]),
    N:both((c,f)=>[{t:0,a:GA('sfx_water_bg_'+c+'.mp3'),fx:1},   // מים עמומים ברקע עד סוף ההוראה, נחלשים ב-2 השניות האחרונות. קובץ לכל דמות, כי אורך הקול שונה. הקול השתנה? מתאימים גם את המים: הנעילה משתחררת רק כשגם הם נגמרו
      {t:1.2,a:V('bedtime',c),text:'עכשיו זה זמן ההתארגנות שלי לשינה.'},
      {t:1.2,a:V('bathroom',c),text:f?'אני עומדת בחדר הרחצה. המים זורמים בכיור, הם נעימים וקרירים.':'אני עומד בחדר הרחצה. המים זורמים בכיור, הם נעימים וקרירים.'},
      {t:1.2,a:V('askPaste',c),text:'תוכלו בבקשה לשים לי משחה על מברשת השיניים שלי?'},
      {t:1.2,a:V('drag',c),cue:'items',text:'גררו את המשחה אל המברשת שלי, או לחצו על המשחה ואז על המברשת'}   // המשחה והמברשת מופיעות רק כאן
      ]),
    after:[{t:0,a:A('sfx_success'),fx:1,cut:.6}],   // בלי הזנב השקט, כדי שהקריינות של השקף הבא לא תתעכב
    item:{box:PASTE,img:IMG('paste'),label:'משחת שיניים'},
    zone:{box:BRUSH,img:IMG('brush'),doneImg:IMG('brush_paste'),label:{ofek:'מברשת השיניים של אופק',ella:'מברשת השיניים של אלה'}}},
  // 5 שגרה 2/2 — שמח/ה, המברשת עם משחה, צעד לכיוון הכיור, צליל צחצוח
  {type:'say', label:'המברשת מוכנה', auto:1, title:'זמן התארגנות לשינה', icon:'icon_calendar', bg:BG, water:water(SINK.basinY-SINK.spout[1]),
    fig:{pose:'happy',x:NEAR},
    items:[{img:IMG('brush_paste'),box:BRUSH_DONE,pop:false,to:MOUTH,alt:'מברשת שיניים עם משחה'}],
    N:both((c,f)=>[{t:0,a:V('ready',c),text:f?'מעולה! עכשיו המברשת שלי מוכנה ואני יכולה להתחיל לצחצח את השיניים.':'מעולה! עכשיו המברשת שלי מוכנה ואני יכול להתחיל לצחצח את השיניים.'},
      {t:0,cue:'go:0',seq:1,gap:.6},                                   // המברשת עולה אל הפה
      {t:0,a:FX('sfx_brush'),fx:1,cue:'scrub:0',seq:1,gap:2.1},        // ומצחצחת עם הצליל (2.6 ש')
      {t:0,cue:'still:0',seq:1,gap:4.8},{t:0,cue:'hide:0',seq:1,gap:4.8}])},   // בסוף הצחצוח המברשת נעלמת (במקום שלה עומדת עכשיו הדמות)
  // 6+7 טריגר (במנוע זה שקף אחד: התחושה ואז סימן היד)
  {type:'trigger', label:'טריגר', bg:BG, title:'משהו מדגדג ולא נעים לי בפה', icon:'icon_exclaim', iconBox:[1181,63,31,76], pose:'confused', figX:NEAR,
    sign:{img:'sign_stop',box:[605,276,118,168],label:'עוצרים'},
    N:both((c,f)=>[{t:.8,a:GA('sfx_alert.mp3'),fx:1},   // התראה עדינה כשהכותרת החדשה יורדת
      {t:1.75,a:V('tickle',c),text:f?'אוי, רגע... אני לפתע מרגישה תחושה מדגדגת ולא נעימה בפה. זה מוזר לי.':'אוי, רגע... אני לפתע מרגיש תחושה מדגדגת ולא נעימה בפה. זה מוזר לי.'},
      {t:1.75,a:A('sfx_sign'),fx:1,cue:'sign',seq:1,gap:.8},
      {t:1.75,a:F(c,'trig_sign'),text:'הנה הסימן שלנו! מופיעה כאן היד. אתם רואים אותה?',gap:1.5},
      {t:1.75,a:F(c,'trig_stop'),text:'הסימן הזה אומר, שקודם כל אנחנו עוצרים. כשיש תחושה כזו בגוף, אנחנו לא ממשיכים כרגיל – אנחנו עוצרים כדי להבין מה קורה לנו',gap:1.2}])},
  // 8+9 בדיקה רגשית (רגשות ברירת המחדל; התשובות קבועות במנוע)
  {type:'emotions', label:'איך אני מרגיש',
    N:{ofek:[{t:0,a:V('emoQ','ofek'),text:'איך לדעתכם אני מרגיש כשיש לי את התחושה הזו בפה?'},{t:0,a:A('emo_lookme_ofek'),text:'הסתכלו עליי, ובחרו את הרגש המתאים לדעתכם',gap:.8},
        {t:0,a:A('emo_name_ragua'),text:'רגוע',cue:'ragua',gap:1.1},{t:0,a:A('emo_name_mevulbal'),text:'מבולבל',cue:'mevulbal',gap:1.4},
        {t:0,a:A('emo_name_hosesh'),text:'חושש',cue:'hosesh',gap:1.4},{t:0,a:A('emo_name_atzuv'),text:'עצוב',cue:'atzuv',gap:1.4}],
       ella:[{t:0,a:V('emoQ','ella'),text:'איך לדעתכם אני מרגישה כשיש לי את התחושה הזו בפה?'},{t:0,a:E_('emo_lookme'),text:'הסתכלו עליי, ובחרו את הרגש המתאים לדעתכם',gap:.8},
        {t:0,a:E_('emo_name_ragua'),text:'רגועה',cue:'ragua',gap:1.1},{t:0,a:E_('emo_name_mevulbal'),text:'מבולבלת',cue:'mevulbal',gap:1.4},
        {t:0,a:E_('emo_name_hosesh'),text:'חוששת',cue:'hosesh',gap:1.4},{t:0,a:E_('emo_name_atzuv'),text:'עצובה',cue:'atzuv',gap:1.4}]},
    emotions:[
      {k:'ragua',    card:[684,64],
        ofek:{label:'רגוע', img:[24,15,193,243], src:CARD('ofek','ragua','emo_ragua'), name:A('emo_name_ragua'), answer:{t:0,a:A('emo_ans_ragua'),text:'זה נכון, אני רגוע, אבל אני מרגיש שמשהו קורה'}},
        ella:{label:'רגועה', img:[20,14,212,246], src:CARD('ella','ragua','emo_ella_ragua'), name:E_('emo_hover_ragua'), answer:{t:.25,a:E_('emo_ans_ragua'),text:'זה נכון, אני רגועה, אבל אני מרגישה שמשהו קורה'}}},
      {k:'mevulbal', card:[165,64],
        ofek:{label:'מבולבל', img:[17,15,220,243], src:CARD('ofek','mevulbal','emo_mevulbal'), name:A('emo_name_mevulbal'), answer:{t:0,a:A('emo_ans_mevulbal'),text:'זה נכון, אני מבולבל, מה הגוף שלי אומר לי?'}},
        ella:{label:'מבולבלת', img:[20,14,212,246], src:CARD('ella','mevulbal','emo_ella_mevulbal'), name:E_('emo_hover_mevulbal'), answer:{t:.25,a:E_('emo_ans_mevulbal'),text:'זה נכון, אני מבולבלת, מה הגוף שלי אומר לי?'}}},
      {k:'hosesh',   card:[683,401],
        ofek:{label:'חושש', img:[31,23,202,235], src:CARD('ofek','hosesh_v2','emo_hosesh'), name:A('emo_name_hosesh'), answer:{t:0,a:A('emo_ans_hosesh'),text:'נכון, אני חושש ומרגיש קצת לחץ בבטן'}},
        ella:{label:'חוששת', img:[20,14,212,246], src:CARD('ella','hosesh','emo_ella_hosesh'), name:E_('emo_hover_hosesh'), answer:{t:.5,a:E_('emo_ans_hosesh'),text:'נכון, אני חוששת ומרגישה קצת לחץ בבטן'}}},
      {k:'atzuv',    card:[165,406],
        ofek:{label:'עצוב', img:[26,12,216,246], src:CARD('ofek','atzuv_v2','emo_atzuv'), name:A('emo_name_atzuv'), answer:{t:0,a:A('emo_ans_atzuv'),text:'נכון, אני עצוב. לא נעים לי במצב הזה'}},
        ella:{label:'עצובה', img:[20,14,212,246], src:CARD('ella','atzuv_v2','emo_ella_atzuv'), name:E_('emo_hover_atzuv'), answer:{t:.25,a:E_('emo_ans_atzuv'),text:'נכון, אני עצובה. לא נעים לי במצב הזה'}}}]},
  // 10+11 כלי מעשי (סימן האוזן). נגמר בשאלה, ועובר לבד לשקף הבחירה
  {type:'practical', label:'כלי מעשי', auto:1, bg:BG, figX:RIGHT, title:{ofek:'אני מקשיב לעצמי',ella:'אני מקשיבה לעצמי'}, icon:'icon_bulb', iconBox:[1175,63,49,76], sign:{img:'sign_listen',box:[575,272,176,180],label:'מקשיבים'},
    items:[EYES],
    N:both((c,f)=>[{t:f?.25:.75,a:F(c,'prac_ok'),text:'זה בסדר גמור להרגיש ככה!'},{t:3.75,a:F(c,'prac_listen'),text:f?'כשאני מרגישה ככה, אני מקשיבה לגוף שלי':'כשאני מרגיש ככה, אני מקשיב לגוף שלי'},
      {t:f?6.75:8.0,a:A('sfx_sign'),fx:1,cue:'sign'},{t:f?7.35:8.6,cue:'scrub:0'},   // העיניים נפתחות אחרי ש"מקשיבים" הופיע (הערה 31)
     {t:f?8.75:8.5,a:F(c,'prac_ear'),text:'הנה הסימן שלנו, מופיעה כאן האוזן – היא מזכירה לנו להקשיב לעצמנו'},
      {t:9,a:V('breathe',c),text:'הגוף שלי אומר לי לנשום עמוק ולחשוב- ממה יכולה להיות התחושה הזו?',gap:.9}])},
  // 12 בחירה: מה מדגדג? הדמות נשארת באותו פרצוף, והכרטיסים סביבה. אין תשובה לא נכונה, ואפשר ללחוץ על עוד כרטיס.
  //    הדמות בימין, הכרטיסים משמאלה (x 130–835): שניים בשורה ו"לא יודעים" במרכז מתחתם (שניר, הערה 28).
  //    הם נגמרים ב-y=590, ומתחתם מקום לכתובית בטלפון לרוחב. משמאל ל-x=130 נשאר לכפתור השמיעה החוזרת
  //    הקול אומר בהוראה את שמות הכרטיסים, וכל כרטיס מופיע 0.1 שניות לפני השם שלו. השמות לא מושמעים שוב אחריה
  {type:'emotions', label:'מה זה יכול להיות', title:'מה זה יכול להיות?', keep:true, bg:BG, figX:RIGHT,
    N:both(c=>[{t:.4,a:V('whatQ',c),text:'מה אתם חושבים שמדגדג לי? לחצו על המברשת, על המשחה, או על "לא\u00a0יודעים".'},
      ...['brush','paste','dont'].map((cue,i)=>({t:.4+(CARD_AT[c][i]-.1)/1.1,cue}))]),   // 1.1 = TEMPO במנוע
    emotions:[
      guess('brush','המברשת',  [500,80], 'brush_paste',  [100,8,135,166],'nBrush','aBrush','יכול להיות! המברשת זזה לי בפה הלוך ושוב.'),
      guess('paste','המשחה',   [130,80], 'paste',        [103,8,130,166],'nPaste','aPaste','יכול להיות! למשחה יש טעם חזק.'),
      guess('dont', 'לא יודעים',[315,345],'icon_question',[115,8,106,166],'nDont','aDont','זה בסדר לא לדעת. נחשוב ביחד.')]},
  // 13 כלי מעשי, סוף: הדמות חושבת בקול, בפרצוף של הרגש שנבחר. בלי סימן האוזן (כבר הופיע בשקף 11):
  //    practical חייב sign, ואין כאן cue:'sign'. ה-'unsign' הוא בשביל חזרה לשקף, שם המנוע מציג את הסימן לבד
  {type:'practical', label:'מה מדגדג לי', bg:BG, figX:RIGHT, title:{ofek:'אני מקשיב לעצמי',ella:'אני מקשיבה לעצמי'}, icon:'icon_bulb', iconBox:[1175,63,49,76],
    sign:{img:'sign_listen',label:'מקשיבים'},
    items:has('icon_tingle')?[{img:GI('icon_tingle'),box:[RIGHT+125,235,160,160],cue:1,alt:'משהו מדגדג וחריף בפה'}]:[],
    N:both((c,f)=>[{t:0,cue:'unsign'},{t:.8,cue:has('icon_tingle')?'show:0':undefined,a:V('think',c),text:f?'אני חושבת שהמברשת מדגדגת לי בפה והמשחה מרגישה קצת חריפה וקרה על הלשון.':'אני חושב שהמברשת מדגדגת לי בפה והמשחה מרגישה קצת חריפה וקרה על הלשון.'},
      {t:.8,a:V('rinse',c),cue:'hide:0',text:'אסיים לצחצח את השיניים, ומיד אשטוף את הפה במים. הכל בסדר.',gap:1}])},
  // 14–17 פעולה: לוחצים על הברז → הכוס מתמלאת → מיני סרטון: שוטפים את הפה → מעבר לבן → חזרתי → סימן לחיצת היד
  {type:'tapAction', label:'פעולה', title:'עזרו לי לשטוף את הפה', icon:'icon_bulb', iconBox:[1175,63,49,76], bg:BG,
    fig:{x:RIGHT,to:NEAR}, zoom:SINK.zoom, water:water(SINK.cupY-SINK.spout[1],true),
    tap:{box:SINK.tap,label:'ברז הכיור'},
    cup:{img:IMG('cup'),full:IMG('cup_full'),box:SINK.cup,fill:2.5,reveal:'fade'},   // הכוס לא שקופה: הכוס המלאה מתחלפת בהדרגה (fade)
    film:{ofek:RINSE,ella:rinseFilm('ella',GI)},
    sign:{img:'sign_act',box:[563,289,202,147],label:'פועלים'},
    N:both(c=>[{t:0,a:V('help',c),text:'תוכלו לעזור לי לשטוף את הפה שלי?'},{t:.7,cue:'move'},{t:.7,a:V('tapReq',c),text:'לחצו על ברז הכיור, כדי שאוכל למלא את כוס המים שלי',cue:'zoom',gap:.5}]),   // זום אל הכיור והכוס
    // אחרי "הכוס שלי מלאה": הסרטון (מתחיל בדיוק מהזום על הכיור) ← מעבר לבן ← חדר השינה, בלי הכותרת ← "חזרתי"
    //  (ה-gap של כל שלב נמדד מסוף המשפט "יופי!")
    afterTap:both(c=>[{t:.4,a:FX('sfx_water_run'),fx:1,cue:'fill'},{t:.4,cue:'water'},
      {t:3.0,cue:'dry'},   // בלי צליל סגירת ברז (שניר, הערה 30): רק המים שנחלשים בסוף sfx_water_run
      {t:3.5,a:V('full',c),text:c==='ella'?'יופי! הכוס שלי מלאה. אשטוף את הפה ואחזור בקרוב':'יופי! הכוס שלי מלאה. אשטוף את הפה ומיד אחזור'},
      {t:3.5,cue:'film',seq:1,gap:FILM},
      ...RINSE.sounds.map(([t,f])=>({t:3.5,a:GA(f),fx:1,seq:1,gap:FILM+t})),
      {t:3.5,cue:'out',seq:1,gap:FILM+RINSE.dur-.1},                          // מעבר לבן
      ...['bg:'+BED,'untitle','back','pose:happy'].map(cue=>({t:3.5,cue,seq:1,gap:FILM+RINSE.dur+1.1})),   // חוזרים – כבר בחדר השינה
      {t:3.5,a:V('back',c),text:'חזרתי.',gap:FILM+RINSE.dur+2.3}]),
    layer:both(c=>[{t:.5,a:A('sfx_sign'),fx:1,cue:'sign'},
      {t:1.0,a:F(c,'act_handshake'),text:'הנה הסימן שלנו! מופיעה כאן לחיצת יד. היא מסמנת לנו שפעלנו – ועשינו בדיוק את מה שהגוף שלנו ביקש מאיתנו'},
      {t:1.0,a:V('relief',c),text:'אההה... התחושה הלא נעימה עברה! כבר לא מדגדג לי, הטעם החזק נעלם ונעים לי בפה',gap:.9},
      {t:1.0,a:V('goOn',c),text:c==='ella'?'אני יכולה להמשיך להתארגן לשינה.':'אני יכול להמשיך להתארגן לשינה.',gap:.6}])},
  // 18 הצלחה
  {type:'success', label:'הצלחנו',
    N:both((c,f)=>[{t:0,a:A('suc_sfx'),fx:1},{t:.3,a:F(c,'suc_we'),text:f?'הצלחנו! איזה כיף!':'הצלחנו! איזה יופי!'},
      {t:2.8,a:V('success',c),text:f?'צחצחתי שיניים והן מבריקות ולבנות. עכשיו אני מרגישה הרבה יותר טוב!':'צחצחתי שיניים והן מבריקות ולבנות. עכשיו אני מרגיש הרבה יותר טוב!'}])},
  // 19 הדרך שלנו
  {type:'anchor', label:'הדרך שלנו', title:'הדרך שלנו',
    N:both(c=>[{t:0,a:F(c,'anc_champs'),text:'איזה אלופים אתם! בואו נסתכל על הדרך שלנו'},{t:0,a:F(c,'anc_stopped'),text:'קודם כל, עצרנו להבין מה קורה לנו',cue:'b0',gap:.9},
      {t:0,a:F(c,'anc_listened'),text:'לאחר מכן, הקשבנו לעצמנו ולגוף שלנו',cue:'b1',gap:.9},{t:0,a:F(c,'anc_acted'),text:'ובסוף, פעלנו בצורה הכי טובה שיש',cue:'b2',gap:.9},
      {t:0,a:V('everytime',c),text:'ומעכשיו, בכל פעם שתצחצחו את השיניים ותרגישו תחושה מדגדגת בפה, תזכרו שיש לכם את הדרך הזו!',gap:1},
      {t:0,a:A('sfx_sign'),fx:1,cue:'pink',seq:1,gap:.5},
      {t:0,a:F(c,'anc_thanks'),text:'תודה שעזרתם לי היום, אתם יכולים ללחוץ על כפתור הסיום. נתראה בפעם הבאה!',gap:1.4}])},
  {type:'end', label:'להתראות'}
]}};
