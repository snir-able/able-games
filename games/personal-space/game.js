/* =====================================================================
   שומרים על המרחב האישי — מגע מותאם ומושג הבועה (games/personal-space)
   מקור: brain/examples/scripts/שומרים_על_המרחב_האישי.md (18 שקפים), הטבלה: games/personal-space/script.csv
   A/E_/I = קבצים משותפים של המנוע, GA/GI = קבצי המשחק (games/personal-space/assets/).
   החבר/ה: ארנון לאופק, גאיה לאלה (שמות הקבצים שלה נשארו lihi_*).
   ===================================================================== */
window.ABLE_GAME=({A,I,E_,GA,GE,GI})=>{

/* ---------- קריינות משתנה: טבלת מיפוי אחת ----------
   games/personal-space/assets/audio/trimmed/NN.mp3 — 01 כותרת לשניהם, 02–33 אופק, 34–66 אלה. נוספו: 67 אופק, 68 אלה, 69 אופק, 70 אלה, 71 אופק, 72 אלה, 73–76 אופק (אמא, אבא), 77–80 אלה, 81–92 סבתא וסבא בנפרד (81, 83, 85, 87 = השמות בלי "ל", לא בשימוש), 93 אופק ו-94 אלה ("אופס" עם הנגיעה, במקום 08 ו-40).
   המיפוי נבדק מול תמלול (2026-12-12, reports/בדיקת-הקלטות), והכתוביות לפי מה שנאמר בהקלטה. תיקון = שינוי מספר כאן בלבד.     [אופק, אלה] */
const CLIP={
  title:    [1, 1],   // 1  שומרים על המרחב האישי
  today:    [69, 70], // 3  שתי הדמויות: "ונצליח ביחד לשמור על המרחב האישי שלנו!"
  reading:  [3, 35],  // 4  אני קורא/ת עכשיו את הספר האהוב עליי...
  friendHi: [4, 36],  // 5  החבר/ה: היי אופק! / שלום אלה, מה נשמע?
  hiBack:   [5, 37],  // 5  היי ארנון! / היי גאיה!
  joined:   [6, 38],  // 5  הצטרף/ה אליי... תוכלו להביא לנו ספר נוסף...
  dragBook: [67, 68], // 5  גררו את הספר אל ארנון / גאיה, או לחצו על הספר ואז על ארנון / גאיה
  thanks:   [7, 39],  // 5  תודה רבה! / תודה!
  oops:     [93, 94], // 6  אופס, ... והוא נוגע / והיא נוגעת לי בבטן (שניר, 2026-12-24)
  maybe:    [9, 41],  // 6  אולי הוא/היא רק סקרן/ית... נכנס/נכנסת למרחב האישי שלי
  heart:    [10, 42], // 6  מתחיל להיות לי קצת חם, והבטן שלי מתכווצת
  emoQ:     [11, 43], // 8  איך לדעתכם אני מרגיש/ה, כשמישהו נכנס לי למרחב האישי? / נכנס למרחב האישי שלי?
  body1:    [12, 44], // 11 הגוף שלי אומר לי שהוא צריך יותר מקום, כדי שאוכל להיות יותר רגוע/ה...
  body2:    [13, 45], // 11 הוא מסמן לי שמישהו נכנס למרחב האישי שלי!
  calm:     [14, 46], // 12 אבל אפשר להירגע. אני זוכר/ת: מה שמכוסה בבגדים הוא פרטי
  step:     [15, 47], // 12 אני לוקח/ת צעד אחורה, מסמן/ת ביד 'עצור' / 'עצרי'...
  askHelp:  [16, 48], // 13 תוכלו לעזור לי לבקש מ... לשמור על המרחב האישי שלי?
  pressStop:[17, 49], // 13 לחצו על כפתור העצור!
  private:  [18, 51], // 13 (אופק: ארנון – זה הגוף הפרטי שלי...; אלה: רק המשפט, השם ב-50)
  sorry:    [19, 52], // 13 החבר/ה: מצטער/ת. לא התכוונתי...
  forgive:  [20, 53], // 14 תודה שהקשבת לי.
  nice:     [21, 54], // 15 יופי! עכשיו יש לי מספיק מקום מסביבי...
  success:  [22, 55], // 16 שמרתי על המרחב האישי שלי... בטוח וטוב / בטוחה
  tellAdult:[23, 56], // 17 אספר היום למבוגר אחראי על המקרה שקרה לי
  whoTell:  [24, 57], // 17 למי כדאי לספר שנכנסו למרחב האישי שלי היום?
  nTeacher: [25, 58], aTeacher: [26, 59],   // 17 מורה
  nGannet:  [27, 60], aGannet:  [28, 61],   // 17 גננת
  nMom:     [73, 77], aMom:     [74, 78],   // 17 אמא (כרטיס נפרד מאבא, הערות 16 ו-24)
  nDad:     [75, 79], aDad:     [76, 80],   // 17 אבא
  nGrandma: [89, 91], aGrandma: [82, 86],   // 17 סבתא (כרטיס נפרד מסבא, שניר 2026-12-24; השם נאמר "לסבתא", כמו "לאמא")
  nGrandpa: [90, 92], aGrandpa: [84, 88],   // 17 סבא
  everytime:[33, 66]  // 18 ומעכשיו, בכל פעם שתרגישו...
};
const V=(k,c)=>GA('trimmed/'+String(CLIP[k][c==='ella'?1:0]).padStart(2,'0')+'.mp3');
const F=(c,n)=>c==='ella'?E_(n):A(n);            // קריינות קבועה של המנוע, בקול של הדמות
const both=f=>({ofek:f('ofek',false),ella:f('ella',true)});
const FR={ofek:'ארנון',ella:'גאיה'};             // שם החבר/ה לפי הדמות

/* ---------- תמונות: טבלת מידות אחת ----------
   שם הקובץ ב-assets/img: [רוחב, גובה, נעליים (px), מרכז הגוף (חלק מהרוחב), ראש (px)]. בתמונות הישיבה יש ספר ליד, ולכן המרכז של הגוף לא באמצע התמונה.
   החלפת תמונה = שורה אחת כאן. */
const SIT_O=[743,891,883,.352], SIT_E=[760,931,916,.364], SIT_A=[820,942,934,.651], SIT_L=[852,928,921,.656];
const PIC={
  ofek_read:[503,944,937], ella_read:[505,930,923], ofek_look:[504,945,937], ella_look:[502,902,895],
  ofek_neutral:[291,960,953,.5,7], ella_neutral_v2:[337,1000,993,.5,6],
  ofek_sit_neutral:SIT_O, ofek_sit_ragua_v2:SIT_O, ofek_sit_mevulbal:SIT_O, ofek_sit_hosesh:SIT_O, ofek_sit_atzuv:SIT_O, ofek_sit_stop:SIT_O, ofek_sit_ragua:SIT_O,
  ella_sit_neutral:SIT_E, ella_sit_ragua_v2:SIT_E, ella_sit_mevulbal:SIT_E, ella_sit_hosesh:SIT_E, ella_sit_atzuv:SIT_E, ella_sit_stop:SIT_E, ella_sit_ragua:SIT_E,
  arnon_sit_look:SIT_A, arnon_sit_sorry:SIT_A, lihi_sit_look:SIT_L, lihi_sit_sorry:SIT_L
};
const IMG=GI;
/* טעינה מראש של התמונות (המנוע טוען מראש רק קול). בלי זה, במחשב או ברשת איטיים: דמות מופיעה באיחור (שקפים 6 ו-12),
   והתנוחה הקודמת נמתחת לרגע כי התיבה כבר במידות של התנוחה החדשה ("קוראת" -> "חוששת" בשקף 6). בעדיפות נמוכה, כדי לא לעכב את הקריינות */
const PRE=[...[...Object.keys(PIC),'bg_library_v3','book','icon_private','stop_button','arnon_stand','arnon_book','lihi_stand','lihi_book','arnon_sit_touch','arnon_sit_touch_base','lihi_sit_touch','lihi_sit_touch_base','adult_grandma','adult_grandpa','adult_mom_v2','adult_dad_v2','adult_gannet','adult_teacher'].map(IMG),
  ...['ofek_jump','ella_jump','medal','podium','sign_stop','sign_listen','sign_act','icon_bulb','icon_exclaim','icon_calendar'].map(n=>'assets/img/'+n+'.webp')]
  .map(u=>{const i=document.createElement('img');i.fetchPriority='low';i.src=u;return i});
const FRN={ofek:'arnon',ella:'lihi'};
const FRI=p=>({ofek:IMG('arnon_'+p),ella:IMG('lihi_'+p)});   // תמונת החבר/ה לפי הדמות
const dims=n=>{const [w,h,feet,cx=.5,top=0]=PIC[n];return {w,h,feet,cx,top}};

/* ---------- מקומות על הרקע (1280x720) ---------- */
/* שני צילומים של אותו חדר: רחב (שקפים 4–5) ותקריב (שקפים 6, 7, 9, 10, 11).
   הסימון #close בכתובת הרקע לא מוריד קובץ נוסף. לפיו ה-css למטה יודע שהשקף בתקריב, ומגדיל את הרקע. */
const BG=IMG('bg_library_v3'), BGC=BG+'#close';
const SHELF=[56,112,386,454];          // הכוננית ברקע, כולל הרגליים (עד y 564): רק היא מטושטשת בשקף 5
// קו המתאר של הכוננית בתוך SHELF: גוף עם פינות עליונות עגולות ושתי רגליים. לפיו חותכים את הטשטוש, כדי שהקיר והרצפה סביבה נשארים חדים. רקע חדש = למדוד מחדש
const SHELF_SHAPE='M2 50Q2 1 52 1H334Q384 1 384 50V422Q384 434 372 434H368V446Q368 452 361 452H348Q341 452 341 446V434H42V446Q42 452 35 452H20Q13 452 13 446V434Q2 434 2 422Z';
let KID=1050;                          // רחב: אופק/אלה יושבים מימין. מחושב מחדש למטה (הערה 28)
/* תקריב: השלטים "עוצרים / מקשיבים / פועלים" של המנוע תמיד במרכז (x 537–743, y 196–482), ולכן הפנים של שתי הדמויות משני הצדדים שלו.
   בתקריב השלט מוצג ב-84% מהגודל, באותו מקום בדיוק, כדי שהשתיים יוכלו לשבת באמת צמוד (css למטה).
   px = כמה נקודות על המסך לכל פיקסל בתמונה. מספר אחד לכל דמות, ולכן היא באותו גודל בכל התנוחות. feet = קו הנעליים (הספר שליד יורד עוד כ-10) */
/* ZOOM: 1 = התקריב המקורי. 0.9 לפי הערה של שניר (2026-12-15): הראשים היו קרובים מדי לכותרת. אותו מספר לרקע, לגודל הדמויות ולמרחק ביניהן,
   סביב מרכז המסך וקו הנעליים, ובכל שקפי התקריב (6, 7, 9, 10, 11), כדי שלא תהיה קפיצה ביניהם */
const ZOOM=.9, zx=x=>Math.round(640+(x-640)*ZOOM);
const CLOSE={feet:706, friend:zx(478), kid:zx(818), px:{ofek:.606*ZOOM,ella:.598*ZOOM,arnon:.565*ZOOM,lihi:.567*ZOOM}};
// אותה הקטנה לרקע: 1.6 עם הזזה (600-,432-) הוא התקריב המקורי
const ZX0=Math.round(-600*ZOOM+640*(1-ZOOM)), ZY0=Math.round(-432*ZOOM+706*(1-ZOOM))+2, CLOSE_S=1.6*ZOOM;
const CLOSE_BG=`translate(${ZX0}px,${ZY0}px) scale(${CLOSE_S.toFixed(3)})`;
/* הערה 28 (שניר, 2026-12-17): במעבר לתקריב אופק/אלה לא זזים, רק החבר/ה מגיע/ה אליהם. לכן בצילום הרחב (שקפים 4–5) הם יושבים בדיוק בנקודה בחדר
   שבה הם יושבים בתקריב: המיקום, הגודל וקו הנעליים של התקריב, מחולקים בהגדלה של הרקע. ארנון/גאיה זזו שמאלה באותה מידה (ZONE_X) */
KID=Math.round((CLOSE.kid-ZX0)/CLOSE_S);
const ROOM_FEET=(CLOSE.feet-ZY0)/CLOSE_S, ZONE_X=590-Math.min(120,1050-KID);
const WIDE={ofek:CLOSE.px.ofek/CLOSE_S,ella:CLOSE.px.ella/CLOSE_S};
const STEP=34;                         // "צעד אחורה" של אופק/אלה (שקפים 10–11)
const AWAY=40;                         // איפה החבר/ה נמצא/ת אחרי הבקשה: 40 שמאלה מ-CLOSE.friend. התנועה עצמה כ-95 (מהמקום הצמוד), ב-2.4 שניות

/* המידות שהמנוע מצפה להן: [יחס, ראש, נעליים, מרכז]. המנוע קובע גובה גוף קבוע (BODY) וקו רצפה 702, ולכן מחשבים אחורה:
   איזה "ראש" ו"נעליים" יתנו בדיוק את הגובה ואת קו הנעליים שרוצים */
const BODY={ofek:505,ella:490};
const fig=(n,c,px,feet)=>{const d=dims(n),H=px*d.h,c2=(702-feet+d.feet*px)/H;return {src:IMG(n),cb:[d.w/d.h,c2-BODY[c]/H,c2,d.cx]}};
const wide=(c,p)=>fig(c+'_'+p,c,WIDE[c],ROOM_FEET), near=(c,p)=>fig(c+'_'+p,c,CLOSE.px[c],CLOSE.feet);
const stand=(n,c)=>{const d=dims(n);return fig(n,c,BODY[c]/(d.feet-d.top),702)};   // עמידה בגובה הרגיל של המנוע
const FIGS=c=>({read:wide(c,'read'),look:wide(c,'look'),neutral:stand(c==='ella'?'ella_neutral_v2':'ofek_neutral',c),
  sitneutral:near(c,'sit_neutral'),sitstop:near(c,'sit_stop'),sitcalm:near(c,'sit_ragua_v2'),
  calm:near(c,'sit_neutral'),confused:near(c,'sit_mevulbal'),worried:near(c,'sit_hosesh'),sad:near(c,'sit_atzuv')});   // הרגש שהילד בחר (שקפים 9 ו-11). calm = הפנים אחרי "מקשיבים": עיניים פקוחות ורגועות, בלי חיוך. לפני כן העיניים עצומות, ר' EYES

/* החבר/ה: תמונה נמתחת לתיבה שלה, והתיבה לא משתנה לפי דמות. לכן תמיד שני פריטים, ארנון (לאופק) ואחריו גאיה (לאלה), וכל דמות מציגה רק את שלה (cue 'show:k') */
const friendBox=(c,p,x)=>{const n=FRN[c]+'_'+p,d=dims(n),k=CLOSE.px[FRN[c]];return [x-d.cx*d.w*k,CLOSE.feet-d.feet*k,d.w*k,d.h*k].map(Math.round)};
/* near (שניר, 2026-12-24): החבר/ה נשאר/ת צמוד/ה, בדיוק במקום של הנגיעה (CLOSE.friend + TOUCH_DX), ידיים על הברכיים, מ"כלי מעשי" ועד שמבקשים ממנו/ה להתרחק (שקף 11) */
const FRIEND=(p,alt,to,near)=>['ofek','ella'].map(c=>({img:IMG(FRN[c]+'_'+p),box:friendBox(c,p,CLOSE.friend).map((v,i)=>near&&!i?v+TOUCH_DX[c]:v),...(to?{to:friendBox(c,p,to)}:{}),cue:1,pop:false,alt:alt[c]}));
/* הנגיעה בבטן, מעל החולצה (שניר, 2026-12-24): רק ב"צפוף לי" (מ"אופס") וב"עוצרים". הצל על החולצה אפוי בקובץ, ולכן המקום קבוע ותלוי ב-CLOSE: שינוי ZOOM = לבנות מחדש (assets/_drafts/touch_export_v2.py).
   שתי שכבות לכל חבר/ה: base = רק החלק של הגוף שאטום גם ב-sit_look וגם ב-sit_touch (כדי שהגוף לא יהיה שקוף לרגע בזמן שהזרוע מתחלפת), ומעליו התמונה המלאה.
   TOUCH_DX = כמה החבר/ה מתקרב/ת לפני ההחלפה, כדי ש-sit_look ישב בדיוק על הנגיעה */
const TOUCH_BOX=[259.35,231.73,592.43,477.84],TOUCH_DX={ofek:54.46,ella:51.7};
const TOUCH=(n='')=>['ofek','ella'].map(c=>({img:IMG(FRN[c]+'_sit_touch'+n),box:TOUCH_BOX,cue:1,pop:false,alt:n?'':c==='ofek'?'ארנון יושב צמוד ונוגע לאופק בבטן, מעל החולצה':'גאיה יושבת צמוד ונוגעת לאלה בבטן, מעל החולצה'}));
/* סדר השכבות (שניר, 2026-12-24): החבר/ה תמיד מעל אופק/אלה. פריט מאוחר ברשימה מצויר מעל הקודם, ולכן כל שכבה נוספת של אופק/אלה (READING, EYES) באה ברשימה לפני FRIEND ו-TOUCH */
const K=f=>f?1:0;                      // מספר הפריט של החבר/ה של הדמות

/* בחר "רגוע/ה" (כלל של שניר, 2026-12-16): העיניים עצומות, ורק אחרי שהסימן "מקשיבים" מופיע הן נפתחות, בפנים רגועות בלי חיוך.
   בשקף "כלי מעשי" הדמות עצמה כבר בתנוחה הפקוחה (calm = sit_neutral), ומעליה תמונת העיניים העצומות (sit_ragua, אותה תנוחה ואותה תיבה), שנמוגה עם cue 'scrub'
   (לא hide: בחזרה לשקף המנוע מדלג על hide, והעיניים היו נעצמות שוב). כל דמות רואה רק את שלה, ורק כשנבחר "רגוע" (ה-css למטה). פריטים 0 (אופק) ו-1 (אלה) בשקף, לפני החבר/ה, כדי שהחבר/ה יישאר/תישאר מעל */
const EYES=['ofek','ella'].map(c=>{const n=c+'_sit_ragua',d=dims(n),k=CLOSE.px[c];return {img:IMG(n)+'#eyes',box:[CLOSE.kid-d.cx*d.w*k,CLOSE.feet-d.feet*k,d.w*k,d.h*k],pop:false,alt:''}});

/* צבע המרחב: זוהר רך בשולי המסך. אלמוגי = צפוף, טורקיז = יש מקום. מצויר בקוד, בלי קובץ. זה רק תוספת: הפנים, המרחק והקריינות מספרים את אותו הדבר */
const aura=(rgb,a)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" preserveAspectRatio="none"><defs><radialGradient id="g" cx=".5" cy=".5" r=".72"><stop offset=".55" stop-color="rgb(${rgb})" stop-opacity="0"/><stop offset=".8" stop-color="rgb(${rgb})" stop-opacity="${a*.45}"/><stop offset="1" stop-color="rgb(${rgb})" stop-opacity="${a}"/></radialGradient></defs><rect width="1280" height="720" fill="url(#g)"/></svg>`)+'#aura';
const TIGHT={img:aura('255,122,110',.55),box:[0,0,1280,720],cue:1,pop:false}, ROOMY={img:aura('64,190,190',.55),box:[0,0,1280,720],cue:1,pop:false};

const DOT='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"/>');   // תמונה ריקה, רק לסימון
const MARK=n=>({img:DOT+'#'+n,box:[0,0,1,1],cue:1,pop:false});   // פריט שלא רואים: 'show' שלו רק מדליק כלל ב-css (חפץ מופיע, כותרת יורדת)
/* שקף 6: אופק/אלה עם הספר, עד "אופס". פריט נפרד מעל הדמות, ולא pose: ב-pose המסגרת מקבלת מיד את הרוחב של התנוחה החדשה,
   והתמונה הקודמת נמתחת בתוכה עד שהחדשה נטענת (QA סבב 4, ממצא 1). כך שתי התמונות מוכנות מתחילת השקף, כל אחת במידות שלה.
   '#near' ו-'#oops' הם רק סימונים ל-css: הקריאה גלויה מתחילת השקף, וכשהסימון #oops מופיע היא נעלמת והדמות החוששת נראית */
const readBox=c=>{const d=dims(c+'_read'),k=CLOSE.px[c];return [CLOSE.kid-d.cx*d.w*k,CLOSE.feet-d.feet*k,d.w*k,d.h*k]};
const READING=[...['ofek','ella'].map(c=>({img:IMG(c+'_read')+'#near',box:readBox(c),cue:1,pop:false,alt:c==='ofek'?'אופק קורא ספר':'אלה קוראת ספר'})),MARK('oops')];

/* כפתור העצור (שקף 11 במשחק): תמונה אחת (stop_button 600x600, מסגרת לבנה וצל בתוך התמונה). באוויר, משמאל לחבר/ה, בגובה הכתפיים
   (הערה של שניר, 2026-12-15: בין שתי הדמויות זה לא נראה טוב) */
const COIN=[132,330,178,178];          // כל התמונה, כולל הצל
const ROUND=[147,341,148,148];         // העיגול = אזור הלחיצה

/* "למי לספר": שישה כרטיסים. הכרטיס של המנוע (435x261) קטן כאן ל-CARD (css למטה). התמונה נצמדת לתחתית הכרטיס, ורוחבה מחושב מהיחס של הקובץ.
   [קובץ, רוחב, גובה של הקובץ]. אמא ואבא נגזרו מ-adult_parents_v2 (_v2: תוקנו שיער ופנים של אבא), סבתא וסבא מ-adult_grand_v2 */
const CARD=[360,216];
const ADULT={grandma:['adult_grandma',373,500],grandpa:['adult_grandpa',399,500],mom:['adult_mom_v2',404,500],dad:['adult_dad_v2',355,500],gannet:['adult_gannet',431,500],teacher:['adult_teacher',431,500]};
/* שניר, 2026-12-24: כל הראשים בגודל של הגננת והמורה. HEAD = [קודקוד, סנטר] בקובץ (px, נמדד): הראש מוגדל לגובה הראש של המורה (148 על המסך; הגננת 164 עם הפקעת),
   הסנטר בגובה הסנטר שלה, ומה שמתחת לתחתית הכרטיס נחתך. מי שלא כאן (גננת, מורה) = התמונה כולה בגובה 200 */
const HEAD={grandma:[6,291],grandpa:[7,259],mom:[22,295],dad:[8,295]},HEAD_H=148.4,CHIN=164;
const adultS=k=>HEAD[k]?HEAD_H/(HEAD[k][1]-HEAD[k][0]):200/ADULT[k][2];
const adultW=k=>Math.round(ADULT[k][1]*adultS(k));
const adultX=k=>Math.round((CARD[0]-(adultW(k)+8+116))/2);   // הערה 24 (שניר): הדמות והשם יחד במרכז הכרטיס
const NAME_X=adultX('teacher')+adultW('teacher')+8;   // שניר, 2026-12-24: כל השמות על אותו מרכז, כמו אצל המורה, ולא לפי רוחב הדמות
const adultPic=k=>{const [n,,h]=ADULT[k],S=adultS(k),H=Math.round(h*S);return {src:IMG(n),img:[adultX(k),HEAD[k]?Math.round(CHIN-HEAD[k][1]*S):CARD[1]-5-H,adultW(k),H]}};

/* עיצוב קטן שהוא רק של המשחק הזה (בלי שינוי במנוע):
   1. תקריב: הרקע מוגדל, בלי הצל העגול מהצילום הרחב, והדמויות כבר במקום כשהשקף עולה (בלי "קפיצה" בכל שקף)
   2. שקף 5: בלי מסגרת. החבר/ה גדול/ה וקרוב/ה למסך (התמונה יורדת מתחת לאזור ההנחה, כדי שהאזור עצמו יישאר מעל הכתובית בטלפון), וזוהר אלמוגי סביב הדמות עצמה
   3. שקף 5: הטשטוש רק על הכוננית
   4. "למי לספר": שישה כרטיסים (3 למעלה, 3 למטה), ו"וי" בצד ימין ולא על הפנים
   5. כרטיס הבגדים
   6. שקף 6: מעבר מהקריאה לחשש בלי מתיחה (READING). שלט הכותרת בתקריב קצת גבוה יותר, רחוק מהשיער של אלה. השם בכרטיס שנבחר כהה יותר (ניגודיות 5.1)
   7. חפץ מופיע רק כשמזכירים אותו (הספר בשקף 5, כפתור העצור בשקף 11), והכותרת יורדת ברגע החשוב (שקפים 6, 7, 10, 11)
   8. כל זמן שהשקף נעול (held של המנוע, עד סוף ההוראה) הספר וכפתור העצור דהויים, וכשהנעילה נפתחת הם בהירים (בחירה של שניר, book-wait)
   9. תמונה שעוד לא הופיעה (וגם החבר/ה של הדמות השנייה) מוסתרת גם מקורא מסך */
const css=document.createElement('style');
css.textContent=`#stage .bg[src$="#close"]{transform-origin:0 0;transform:${CLOSE_BG}}
#stage .bg[src$="#close"]~.ground,#stage .bg[src$="#close"]~.who .ground{display:none}
#stage .bg[src$="#close"]~.who,#stage .bg[src$="#close"]~.char,#stage .bg[src$="#close"]~.who .char{transition-property:opacity;transition-duration:.01s!important}
#stage .bg[src$="#close"]~.char,#stage .bg[src$="#close"]~.who .char,#stage .bg[src$="#close"]~.who:not(.walk){transform:none}
#stage .scene:not(.now) .bg[src$="#close"]~.walk{transition-property:transform!important;transition-duration:1.6s!important;transition-timing-function:ease-in-out}
.calm #stage .scene:not(.now) .bg[src$="#close"]~.walk{transition-duration:.35s!important}
#stage .ghost{pointer-events:none;transition:opacity .5s ease!important}
#stage .bg[src$="#close"]~.tt{z-index:2}
#stage .bg[src$="#close"]~.tt,#stage .world~.tt{top:-9px}
#stage .scene:has(.sit[src$="#untitle"].in) .tt,#stage .scene:has(.sit[src$="#untitled"]) .tt{opacity:0!important}
#stage .scene.held .tcup{opacity:.5}
#stage .item img{transition:opacity .6s ease}
#stage .scene.held .item{background:#EDF4F7;box-shadow:none}
#stage .scene.held .item img{opacity:.5}
#stage .scene:has(.sit[src$="#blur"]:not(.in)) .item{opacity:0;visibility:hidden}
#stage .scene:has(.sit[src$="#button"]:not(.in)) .tcup{opacity:0}
#stage .sit[src$="#near"],#stage .sit[src$="#oops"]{transition:none;pointer-events:none}
#stage .sit[src$="#near"]{filter:drop-shadow(0 3px 5px rgba(16,72,98,.12))}
#stage .walk:has(~.sit[src$="#near"]) .char{transition:none!important}
#stage .walk:has(~.sit[src$="#near"]):not(:has(~.sit[src$="#oops"].in)) .char{opacity:.01}
#stage .emo.sel b{color:#B8362D}
#stage .bg[src$="#close"]~.sign,#stage .world~.sign{scale:.84}
#stage .scene:not(:has(.sit[src$="#oops"])) .sit[src*="_sit"]:not([src*="sorry"]):not([src$="#eyes"]){--d:.01s!important}   /* בשקף 6 החבר/ה נכנס/ת בפייד (--d של 1.8s למעלה). הכלל הזה עם !important דרס אותו, והחבר/ה קפצו/ה פנימה ב-0.01 שניות (הערה 28, סבב 5) */
#stage .sit[src*="_sit"]{transition:opacity var(--d),translate 1.8s ease-in-out}
#stage .sit[src*="_sit_sorry"]{transition:opacity var(--d),translate 2.4s ease-in-out}
.calm #stage .sit[src*="_sit"]{transition:opacity .35s,translate .35s}
#stage .sit[src$="#aura"]{--d:1.6s!important;pointer-events:none}
/* העיניים העצומות (ר' EYES): רק של הדמות שעל המסך, ורק כשהיא בתנוחת calm (נבחר "רגוע"). עד ה-scrub הדמות שמתחת מוסתרת, ואז העיניים העצומות נמוגות מעליה */
#stage .scene>.sit[src$="#eyes"]{display:none;--d:.01s!important;pointer-events:none}
#stage .scene:has(>.who img.char[src*="ofek_sit_neutral"])>.sit[src*="ofek_sit_ragua"][src$="#eyes"],#stage .scene:has(>.who img.char[src*="ella_sit_neutral"])>.sit[src*="ella_sit_ragua"][src$="#eyes"]{display:block}
#stage .scene>.sit.scrub[src$="#eyes"]{opacity:0!important;animation:none!important;transition:opacity .9s ease!important}
#stage .scene:has(>.sit[src*="ofek_sit_ragua"][src$="#eyes"]:not(.scrub))>.who img.char[src*="ofek_sit_neutral"]{visibility:hidden}
#stage .scene:has(>.sit[src*="ella_sit_ragua"][src$="#eyes"]:not(.scrub))>.who img.char[src*="ella_sit_neutral"]{visibility:hidden}
#stage .zone.zimg,#stage .zone.zimg.hl,#stage .zone.zimg.glow{border-color:transparent;background:none;box-shadow:none;animation:none}
#stage .zone.zimg img{left:-25%;width:150%;top:0;height:127%;object-position:50% 100%}
#stage .zone.zimg:not(.filled) .z0{filter:drop-shadow(0 0 5px rgba(255,122,110,.95)) drop-shadow(0 0 16px rgba(255,122,110,.8))}
#stage .zone.zimg.hl:not(.filled) .z0{filter:drop-shadow(0 0 7px rgb(255,112,100)) drop-shadow(0 0 26px rgb(255,112,100))}
#stage .zone.zimg.glow:not(.filled):not(.hl) .z0{animation:psglow 2.4s ease-in-out 3}
@keyframes psglow{50%{filter:drop-shadow(0 0 7px rgb(255,112,100)) drop-shadow(0 0 28px rgb(255,112,100))}}
.calm #stage .zone.zimg .z0{animation:none!important}
#stage .sit[src$="#blur"]{--d:.9s;pointer-events:none;clip-path:path('${SHELF_SHAPE}');background:rgba(255,250,243,.18);-webkit-backdrop-filter:blur(2.5px);backdrop-filter:blur(2.5px)}
#stage .zone.zimg .z0{transition:opacity .6s ease,filter .8s ease .7s}
#stage .scene:has(.sit[src$="#blur"]:not(.in)) .zone.zimg .z0{filter:none!important;animation:none!important}
#stage .emos:has([data-k=mom]) .emo{width:${CARD[0]}px;height:${CARD[1]}px}
#stage .emos:has([data-k=mom]) .emo b{left:${NAME_X}px;width:116px;top:${CARD[1]/2-38}px;height:76px;font-size:41px!important}
#stage .emos:has([data-k=mom]) .emo .ok{left:auto;right:16px;top:14px}
#stage .sit[src*="icon_private"]{box-sizing:border-box;padding:18px;object-fit:contain;background:#fff;border:2.5px solid var(--line);border-radius:var(--r-card);box-shadow:var(--press)}
#stage .sit[src$="#cardhalo"]{--d:.6s;pointer-events:none;border-radius:40px;background:rgba(255,250,243,.28);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);box-shadow:0 8px 26px rgba(16,48,79,.30)}
#stage .tcup::before{content:'';position:absolute;inset:-12px;border-radius:50%;background:rgba(255,250,243,.28);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px);box-shadow:0 6px 22px rgba(16,48,79,.32)}
/* הערה 28 (סבב 5): זום חלק בכניסה לשקף 6: כל הסצנה (רקע ודמויות ביחד) מתקרבת מ-1.06 ל-1, ease-out. הזום עצמו ב-JS למטה (element.animate על הסצנה, transform בלבד, will-change רק בזמן הזום). הכותרת נשארת בזמן "אופס" ויורדת רק כש"אולי" מתחיל. כבוי במצב רגוע ובהפחתת תנועה */
/* הצילום הרחב (שקף 5) והתקריב שונים מאוד, ופייד של שנייה בין שניהם הראה שלוש דמויות חופפות: הישן נעלם מהר (.35s) והחדש מתחיל קצת אחרי */
#stage .scene.pszin{transform-origin:0 0;transition-duration:.6s!important}
#stage .scene.pszin>:not(.bg):not(.walk):not(.who):not(.sit[src*="_sit_look"]):not(.sit[src$="#near"]){opacity:0!important}
#stage .scene:has(.sit[src$="#oops"]) .sit[src*="_sit_look"]{--d:.01s!important}   /* החבר/ה נכנס/ת בפייד איטי, opacity בלבד, אחרי שהזום נגמר, בלי תנועה ובלי חיתוך */
/* הנגיעה (שקף 6, ר' TOUCH): הכול יוצא מהסימון #oops. קודם ההתקרבות (.1–1.2 שנ'), ואז הזרוע מתחלפת במקום (1.2–1.8): הבסיס נכנס, והתמונה הישנה נמוגה רק כשהוא כמעט אטום. חזרה לשקף (.now) = ישר המצב הסופי */
#stage .scene:has(.sit[src$="#oops"].in) .sit[src*="arnon_sit_look"]{translate:${TOUCH_DX.ofek}px 0;opacity:0}
#stage .scene:has(.sit[src$="#oops"].in) .sit[src*="lihi_sit_look"]{translate:${TOUCH_DX.ella}px 0;opacity:0}
#stage .scene:not(.now):has(.sit[src$="#oops"].in) .sit[src*="_sit_look"]{transition:translate 1.1s ease-in-out .1s,opacity .4s linear 1.4s!important}
#stage .scene:not(.now):has(.sit[src$="#oops"]) .sit[src*="_sit_touch"]{transition:opacity .5s ease-in-out 1.2s!important}
#stage .scene:not(.now):has(.sit[src$="#oops"]) .sit[src*="_sit_touch_base"]{transition:opacity .3s linear 1.2s!important}
.calm #stage .scene:not(.now):has(.sit[src$="#oops"].in) .sit:is([src*="_sit_look"],[src*="_sit_touch"]){transition:none!important}
@media (prefers-reduced-motion:reduce){#stage .scene:not(.now):has(.sit[src$="#oops"].in) .sit:is([src*="_sit_look"],[src*="_sit_touch"]){transition:none!important}}
#stage .sit:not(.in){visibility:hidden}
#stage .walk:has(.char[src*="/ofek_"])~.sit[src$="ofek_read.webp#near"],#stage .walk:has(.char[src*="/ella_"])~.sit[src$="ella_read.webp#near"]{opacity:1;visibility:visible}
#stage .walk:has(~.sit[src$="#oops"].in)~.sit[src*="_read.webp"][src$="#near"]{opacity:0!important;visibility:hidden!important}`;
document.head.append(css);

/* שקף 6: זום הכניסה (1.06 אל 1) כ-Web Animation על הסצנה: transform בלבד, מקור קבוע, ו-will-change רק בזמן הזום (אחרי שהוא נגמר הסצנה חוזרת להיות רגילה, בלי שכבה מיוחדת).
   עדין וקצר (brain/snir-notes-patterns.md): 1.2 שניות + .15 השהיה = נגמר ב-1.35, והחבר/ה נכנס/ת בפייד של 1.8 שניות (cue ב-1.6) אחרי שהזום עמד, ונמצא/ת שם במלואו לפני "אופס" (4.2). לא רץ במצב רגוע, בהפחתת תנועה, ובחזרה אחורה (המנוע מסמן .now) */
if(typeof MutationObserver!=='undefined') new MutationObserver(()=>{
  const sc=[...document.querySelectorAll('#scenes .scene.on')].find(x=>!x.dataset.psZoom&&x.querySelector('.sit[src$="#oops"]'));
  if(!sc)return;sc.dataset.psZoom='1';
  if(sc.classList.contains('now')||document.documentElement.classList.contains('calm')||(matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches)||!sc.animate)return;
  /* הערה 28 (סבב 7): השקף החדש מתחיל מרוחק, בדיוק במסגרת של הצילום הרחב (ההפך של CLOSE_BG: אותו חדר, אותו מקום), והחבר/ה כבר יושב/ת ליד. אחרי רגע מתקרבים אליהם בתנועה רכה.
     כך החדר לא קופץ במעבר והחבר/ה לא נעלם/ת. הכותרת והזוהר מופיעים רק כשהזום נגמר */
  const S=CLOSE_S,OUT=`translate(${(-ZX0/S).toFixed(2)}px,${(-ZY0/S).toFixed(2)}px) scale(${(1/S).toFixed(4)})`;
  sc.classList.add('pszin');sc.style.willChange='transform';
  const a=sc.animate([{transform:OUT},{transform:OUT,offset:.2,easing:'cubic-bezier(.42,0,.25,1)'},{transform:'none'}],{duration:3400,easing:'linear',fill:'backwards'});
  setTimeout(()=>sc.classList.remove('pszin'),3400)})
  .observe(document.querySelector('#scenes'),{subtree:true,attributes:true,attributeFilter:['class']});

/* תקריב: החלפת תנוחה (למשל היד שעולה ל"עצור") עוברת בעדינות ולא בבת אחת. המנוע מחליף את הקובץ של אותה תמונה,
   ולכן שמים לרגע עותק של התנוחה הקודמת מעליה (בתוך אותו .walk, כדי שיזוז איתה) ומעמעמים אותו. כל התנוחות בישיבה באותה תיבה */
if(typeof MutationObserver!=='undefined') new MutationObserver(list=>list.forEach(m=>{const im=m.target,walk=im.parentElement,sc=im.closest('.scene');
  if(!m.oldValue||m.oldValue===im.getAttribute('src')||!im.matches('.walk .char:not(.ghost)')||!sc||sc.classList.contains('now')||!walk.parentElement.querySelector('.bg[src$="#close"]'))return;
  const g=im.cloneNode();g.src=m.oldValue;g.alt='';g.setAttribute('aria-hidden','true');g.classList.remove('char');g.classList.add('ghost');
  walk.append(g);void g.offsetWidth;requestAnimationFrame(()=>requestAnimationFrame(()=>g.style.opacity=0));setTimeout(()=>g.remove(),700)}))
  .observe(document.querySelector('#scenes'),{subtree:true,attributes:true,attributeFilter:['src'],attributeOldValue:true});


/* שקף 10: מתי בהקלטה (47 / 15) נאמר "מסמן/ת ביד", בשניות של ציר הזמן */
const STOP_AT={ofek:1.7,ella:1.9};
/* שקף 5: מתי בהקלטה (06 / 38) מתחיל "תוכלו להביא לנו ספר נוסף": 3.04 / 3.28 שניות, בשניות של ציר הזמן (המנוע מכפיל ב-1.1) */
const BOOK_AT={ofek:2.98,ella:3.21};

return {name:'שומרים על המרחב האישי', studio:false,   // מצב עריכה כבוי: שניר אישר את המשחק
  titleFade:true,   // כותרת חדשה באותו רקע: בהדרגה. ברקע אחר היא זזה (titleByBg במנוע, שניר 2026-12-17)
  figs:{ofek:FIGS('ofek'),ella:FIGS('ella')}, slides:[
  // 1 פתיחה
  {type:'opening', label:'פתיחה', title:'שומרים על המרחב האישי', titleIcon:IMG('icon_bubble'),
    narration:[{t:.4,a:V('title'),text:'שומרים על המרחב האישי'}], hoverStart:A('start_hover')},
  // 2 בחירת דמות (קבוע)
  {type:'choose', label:'בחירת דמות', title:'עם מי תרצו לשחק היום?', narration:[{t:.6,a:A('choose_title'),text:'עם מי תרצו לשחק היום?'}]},
  // 3 מה נעשה היום — אצל שתי הדמויות הקטע הקבוע נחתך אחרי "נתרגל" (cut), ומיד אחריו קטע אחד שמתחיל ב"ונצליח" (69 / 70, הערה 17). התחנה "נצליח" מופיעה יחד איתו; intro_ready אחרון: t מאוחר כמו בטמפלייט (המנוע ממיין לפי t, ו-t:0 הקפיץ אותו להתחלה)
  {type:'plan', label:'מה נעשה היום', title:'מה נעשה היום?',
    N:{ofek:[{t:0,a:A('intro_hello_ofek'),text:'איזה כיף שאתם כאן! אני אופק. נעים מאוד!'},{t:3.5,cue:'title'},{t:4.5,a:A('intro_today_ofek'),text:'היום, אנחנו נלמד, נתרגל',cut:1.75},
         {t:5.5,cue:0},{t:6.5,cue:1},{t:7.5,a:V('today','ofek'),cue:2,text:'ונצליח ביחד לשמור על המרחב האישי שלנו!',gap:.05},
         {t:10.625,a:A('intro_ready_ofek'),text:'מוכנים? בואו נצא לדרך!',gap:.6}],
       ella:[{t:0,a:A('intro_hello_ella'),text:'איזה כיף שאתם כאן! אני אלה. נעים מאוד!'},{t:3,cue:'title'},
         {t:3.958,a:A('intro_today_ella'),text:'היום, אנחנו נלמד, נתרגל',cut:1.64},
         {t:5,cue:0},{t:6,cue:1},{t:6.4,a:V('today','ella'),cue:2,text:'ונצליח ביחד לשמור על המרחב האישי שלנו!',gap:.05},
         {t:10.0,a:A('intro_ready_ella'),text:'מוכנים? בואו נצא לדרך!',gap:.6}]}},
  // 4 שגרה: קוראים ספר לבד
  {type:'say', label:'זמן קריאה', title:'זמן קריאה', icon:'icon_calendar', iconBox:[1157,65,79,75], bg:BG, auto:1.2,   // הערה 25: עובר לבד לשקף 5 אחרי שהקריינות נגמרת, וגאיה/ארנון מופיעים רק בו
    fig:{pose:'read',x:KID},
    N:both((c,f)=>[{t:.6,a:V('reading',c),text:f?'אני קוראת עכשיו את הספר האהוב עליי. נעים לי כשיש לי מספיק מקום מסביבי, והגוף שלי מרגיש רגוע וחופשי.':'אני קורא עכשיו את הספר האהוב עליי. נעים לי כשיש לי מספיק מקום מסביבי, והגוף שלי מרגיש רגוע וחופשי.'}])},
  // 5 שגרה: החבר/ה מגיע/ה, מביאים לו/ה ספר מהספרייה (גרירה + חלופת לחיצה)
  {type:'routine', label:'מביאים ספר', title:'זמן קריאה', icon:'icon_calendar', iconBox:[1157,65,79,75], bg:BG, pose:'look', figX:KID, auto:1.2,   // אחרי "תודה" עוברים לבד לשקף הבא (כשחוזרים אחורה מופיע "הבא")
    items:[{img:DOT+'#blur',box:SHELF,cue:1,pop:false}],   // הטשטוש על הכוננית, מאחורי הספר
    N:both((c,f)=>[{t:.3,cue:'items'},{t:BOOK_AT[c],cue:'show:0'},   // החבר/ה כאן מההתחלה. הספר, הכרטיס שלו והטשטוש: רק כשמבקשים אותו
      {t:.3,a:V('friendHi',c),text:f?'שלום אלה, מה נשמע?':'היי אופק!',gap:.6},
      {t:.3,a:V('hiBack',c),text:`היי ${FR[c]}!`,gap:.4},
      {t:.3,a:V('joined',c),text:f?'הצטרפה אליי גאיה, חברה טובה שלי. תוכלו להביא לנו ספר נוסף כדי שנוכל לקרוא ביחד?':'הצטרף אליי ארנון, חבר טוב שלי. תוכלו להביא לנו ספר נוסף כדי שנוכל לקרוא ביחד?',gap:.5},
      // ההוראה איך להביא את הספר (67 / 68). t מאוחר מהופעת הספר, כדי שהסדר יישמר
      {t:4,a:V('dragBook',c),text:`גררו את הספר אל ${FR[c]}, או לחצו על הספר ואז על ${FR[c]}`,gap:.3}]),
    after:both((c,f)=>[{t:0,a:A('sfx_success'),fx:1},{t:.6,a:V('thanks',c),text:f?'תודה!':'תודה רבה!'}]),
    // הספר הטורקיז (367x440; המנוע מציג אותו ברוחב 130 ובגובה 156, היחס נשמר) עומד על המדף האמצעי של הכוננית, במרכז הכוננית (249).
    // box = הכרטיס הלבן שמאחורי הספר: הוגדל מ-140x170 ל-168x198 סביב אותו מרכז (בקשת שניר 2026-12-12), והספר נשאר באותו גודל ובאותו מקום
    item:{box:[165,247,168,198],img:IMG('book'),label:'ספר מהספרייה'},
    // החבר/ה קרוב/ה למסך: התמונה מ-110 עד 692 (css למעלה), כ-40% יותר גדול/ה מקודם. אזור ההנחה נגמר ב-564 (QA סבב 2), כדי שבטלפון הכתובית לא תכסה אותו
    zone:{box:[ZONE_X,106,210,458],img:FRI('stand'),doneImg:FRI('book'),label:{ofek:'ארנון',ella:'גאיה'}}},
  // 6 טריגר: תקריב. אופק/אלה קורא/ת, ומתחילת "אופס" חושש/ת ובלי ספר ביד (worried = sit_hosesh, הספר מונח ליד). כך נשאר/ת עד שקף 11. החבר/ה יושב/ת צמוד כבר מתחילת השקף, ידיים על הברכיים.
  // מ"אופס" החבר/ה מתקרב/ת ונוגע/ת בבטן, מעל החולצה (שניר, 2026-12-24). הנגיעה מוצגת רק כאן וב"עוצרים". יד מתחת לחולצה או עור חשוף: אף פעם לא.
  // התזמון ב-css (TOUCH): התקרבות 1.1 שנ', ואז הזרוע מתחלפת ב-0.6 שנ'
  {type:'say', label:'צפוף לי', title:'צפוף לי', icon:'icon_exclaim', iconBox:[1181,63,31,76], bg:BGC,
    fig:{pose:'worried',x:CLOSE.kid},   // מתחת לתמונת הקריאה, עד "אופס"
    items:[...READING,...FRIEND('sit_look',{ofek:'ארנון יושב צמוד',ella:'גאיה יושבת צמוד'}),...TOUCH('_base'),...TOUCH(),TIGHT,MARK('untitle')],   // 0–1 קריאה, 2 #oops, 3–4 יושב/ת, 5–6 בסיס, 7–8 נגיעה, 9 זוהר, 10 #untitle
    N:both((c,f)=>[{t:0,cue:'show:'+(3+K(f))},{t:3.1,a:A('sfx_alert'),fx:1},   // צליל הטריגר כשהכותרת 'צפוף לי' יורדת בסוף הזום, כמו בצחצוח שיניים (שניר, 2026-12-17)
      {t:4.1,cue:'show:'+(5+K(f))},{t:4.1,cue:'show:'+(7+K(f))},{t:4.1,cue:'show:2'},{t:4.1,cue:'show:9'},   // #oops: התנוחה מתחלפת, והכותרת נשארת בזמן "אופס"
      {t:4.2,a:V('oops',c),text:f?'אופס, גאיה התיישבה ממש צמוד אליי, והיא נוגעת לי בבטן.':'אופס, ארנון התיישב ממש צמוד אליי, והוא נוגע לי בבטן.'},
      {t:4.3,seq:1,gap:.1,cue:'show:10'},   // #untitle: הכותרת יורדת רק כשמתחיל "אולי"
      {t:4.3,a:V('maybe',c),text:f?'אולי היא רק סקרנית, אבל זה מרגיש לי צפוף, והיא נכנסת למרחב האישי שלי.':'אולי הוא רק סקרן, אבל זה מרגיש לי צפוף, והוא נכנס למרחב האישי שלי.',gap:.5},
      {t:4.3,a:V('heart',c),text:'מתחיל להיות לי קצת חם, והבטן שלי מתכווצת.',gap:.5}])},
  // 7 טריגר: סימן היד (קבוע)
  {type:'trigger', label:'עוצרים', title:'צפוף לי', icon:'icon_exclaim', iconBox:[1181,63,31,76], bg:BGC, pose:'worried', figX:CLOSE.kid,
    items:[...TOUCH(),TIGHT,MARK('untitled')],   // היד נשארת, אותה תמונה ואותו מקום כמו בסוף שקף 6. מ"מקשיבים" היא שוב על הברך
      // הכותרת "צפוף לי" כבר ירדה בשקף 6, ולא חוזרת
    sign:{img:'sign_stop',label:'עוצרים'},
    N:both((c,f)=>[{t:0,cue:'show:'+K(f)},{t:0,cue:'show:2'},{t:.3,a:A('sfx_sign'),fx:1,cue:'sign'},
      {t:.8,a:F(c,'trig_sign'),text:'הנה הסימן שלנו! מופיעה כאן היד. אתם רואים אותה?'},
      {t:.8,a:F(c,'trig_stop'),text:'הסימן הזה אומר, שקודם כל אנחנו עוצרים. כשיש תחושה כזו בגוף, אנחנו לא ממשיכים כרגיל – אנחנו עוצרים רגע כדי להבין מה קורה לנו',gap:1.2}])},
  // 8+9 בדיקה רגשית (רגשות ברירת המחדל; התשובות קבועות במנוע)
  {type:'emotions', label:'איך אני מרגיש',
    N:{ofek:[{t:0,a:V('emoQ','ofek'),text:'איך לדעתכם אני מרגיש, כשמישהו נכנס לי למרחב האישי?'},{t:0,a:A('emo_lookme_ofek'),text:'הסתכלו עליי, ובחרו את הרגש המתאים לדעתכם',gap:.8},
        {t:0,a:A('emo_name_ragua'),text:'רגוע',cue:'ragua',gap:1.1},{t:0,a:A('emo_name_mevulbal'),text:'מבולבל',cue:'mevulbal',gap:1.4},
        {t:0,a:A('emo_name_hosesh'),text:'חושש',cue:'hosesh',gap:1.4},{t:0,a:A('emo_name_atzuv'),text:'עצוב',cue:'atzuv',gap:1.4}],
       ella:[{t:0,a:V('emoQ','ella'),text:'איך לדעתכם אני מרגישה, כשמישהו נכנס למרחב האישי שלי?'},{t:0,a:E_('emo_lookme'),text:'הסתכלו עליי, ובחרו את הרגש המתאים לדעתכם',gap:.8},
        {t:0,a:E_('emo_name_ragua'),text:'רגועה',cue:'ragua',gap:1.1},{t:0,a:E_('emo_name_mevulbal'),text:'מבולבלת',cue:'mevulbal',gap:1.4},
        {t:0,a:E_('emo_name_hosesh'),text:'חוששת',cue:'hosesh',gap:1.4},{t:0,a:E_('emo_name_atzuv'),text:'עצובה',cue:'atzuv',gap:1.4}]},
    emotions:[
      {k:'ragua',    card:[684,64],
        ofek:{label:'רגוע', img:[24,15,193,243], src:'emo_ragua', name:A('emo_name_ragua'), answer:{t:0,a:A('emo_ans_ragua'),text:'זה נכון, אני רגוע, אבל אני מרגיש שמשהו קורה'}},
        ella:{label:'רגועה', img:[20,14,212,246], src:'emo_ella_ragua', name:E_('emo_hover_ragua'), answer:{t:.25,a:E_('emo_ans_ragua'),text:'זה נכון, אני רגועה, אבל אני מרגישה שמשהו קורה'}}},
      {k:'mevulbal', card:[165,64],
        ofek:{label:'מבולבל', img:[17,15,220,243], src:'emo_mevulbal', name:A('emo_name_mevulbal'), answer:{t:0,a:A('emo_ans_mevulbal'),text:'זה נכון, אני מבולבל, מה הגוף שלי אומר לי?'}},
        ella:{label:'מבולבלת', img:[20,14,212,246], src:'emo_ella_mevulbal', name:E_('emo_hover_mevulbal'), answer:{t:.25,a:E_('emo_ans_mevulbal'),text:'זה נכון, אני מבולבלת, מה הגוף שלי אומר לי?'}}},
      {k:'hosesh',   card:[683,401],
        ofek:{label:'חושש', img:[31,23,202,235], src:'emo_hosesh', name:A('emo_name_hosesh'), answer:{t:0,a:A('emo_ans_hosesh'),text:'נכון, אני חושש ומרגיש קצת לחץ בבטן'}},
        ella:{label:'חוששת', img:[20,14,212,246], src:'emo_ella_hosesh', name:E_('emo_hover_hosesh'), answer:{t:.5,a:E_('emo_ans_hosesh'),text:'נכון, אני חוששת ומרגישה קצת לחץ בבטן'}}},
      {k:'atzuv',    card:[165,406],
        ofek:{label:'עצוב', img:[26,12,216,246], src:'emo_atzuv', name:A('emo_name_atzuv'), answer:{t:0,a:A('emo_ans_atzuv'),text:'נכון, אני עצוב, לא נעים לי במצב הזה'}},
        ella:{label:'עצובה', img:[20,14,212,246], src:'emo_ella_atzuv', name:E_('emo_hover_atzuv'), answer:{t:.25,a:E_('emo_ans_atzuv'),text:'נכון, אני עצובה, לא נעים לי במצב הזה'}}}]},
  // 10+11 כלי מעשי (סימן האוזן)
  {type:'practical', label:'כלי מעשי', bg:BGC, figX:CLOSE.kid,
    items:[...EYES,...FRIEND('sit_look',{ofek:'ארנון יושב צמוד',ella:'גאיה יושבת צמוד'},null,1),TIGHT], title:{ofek:'אני מקשיב לעצמי',ella:'אני מקשיבה לעצמי'}, icon:'icon_bulb', iconBox:[1175,63,49,76], sign:{img:'sign_listen',label:'מקשיבים'},
    N:both((c,f)=>[{t:0,cue:'show:'+(2+K(f))},{t:0,cue:'show:4'},{t:f?.25:.75,a:F(c,'prac_ok'),text:'זה בסדר גמור להרגיש ככה!'},{t:3.75,a:F(c,'prac_listen'),text:f?'כשאני מרגישה ככה, אני מקשיבה לגוף שלי':'כשאני מרגיש ככה, אני מקשיב לגוף שלי'},
      {t:f?6.75:8.0,a:A('sfx_sign'),fx:1,cue:'sign'},{t:f?7.35:8.6,cue:'scrub:'+K(f)},   // "רגוע": העיניים נפתחות אחרי שהסימן "מקשיבים" כבר על המסך
      {t:f?8.75:8.5,a:F(c,'prac_ear'),text:'הנה הסימן שלנו, מופיעה כאן האוזן – היא מזכירה לנו להקשיב לעצמנו'},
      {t:8.9,cue:'unsign',seq:1,gap:.5},
      {t:9,a:V('body1',c),text:f?'הגוף שלי אומר לי שהוא צריך יותר מקום, כדי שאוכל להיות יותר רגועה וחופשייה.':'הגוף שלי אומר לי שהוא צריך יותר מקום, כדי שאוכל להיות יותר רגוע וחופשי.',gap:.8},
      {t:9,a:V('body2',c),text:'הוא מסמן לי שמישהו נכנס למרחב האישי שלי!',gap:.5}])},
  // 12 כלי מעשי: מה שמכוסה בבגדים הוא פרטי. אופק/אלה ניטרלי/ת, ובמילים "מסמן/ת ביד" עובר/ת ליד "עצור" לכיוון המסך
  {type:'say', label:'מה פרטי', title:'מה שמכוסה בבגדים הוא פרטי', icon:'icon_bulb', iconBox:[1175,63,49,76], bg:BGC,
    fig:{pose:'sitneutral',x:CLOSE.kid,to:CLOSE.kid+STEP},
    // פריט 4: כרטיס "פרטי" (ופריט 3, ההילה שלו), משמאל לחבר/ה. זזו יחד 90 ימינה, קרוב יותר לדמויות (שניר, 2026-12-24): 74 מהשיער של גאיה, 100 משל ארנון. מתחת ללוח המדבקות, בלי לכסות אף אחד (עיצוב הכרטיס ב-css למעלה)
    items:[...FRIEND('sit_look',{ofek:'ארנון יושב צמוד',ella:'גאיה יושבת צמוד'},null,1),TIGHT,
      {img:DOT+'#cardhalo',box:[114,120,216,254],cue:1,pop:false},   // הערה 29: טשטוש קל של הרקע סביב הכרטיס, כדי שיופרד מהכוננית (css למטה)
      {img:IMG('icon_private'),box:[134,140,176,214],cue:1,alt:'חולצה ומכנסיים: מה שמכוסה בבגדים הוא פרטי'},MARK('untitle')],
    N:both((c,f)=>[{t:0,cue:'show:'+K(f)},{t:0,cue:'show:2'},{t:.5,a:V('calm',c),text:f?'אבל אפשר להירגע. אני זוכרת: מה שמכוסה בבגדים הוא פרטי.':'אבל אפשר להירגע. אני זוכר: מה שמכוסה בבגדים הוא פרטי.'},
      {t:f?3.35:2.95,cue:'show:3'},{t:f?3.35:2.95,cue:'show:4'},   // 2.45 / 2.85 שניות מתחילת ההקלטה (14 / 46): תחילת "מה שמכוסה"
      {t:3.45,cue:'show:5',seq:1,gap:.1},   // המשפט נגמר: הכותרת יורדת
      {t:3.5,a:V('step',c),cue:'move',text:f?"אני לוקחת צעד אחורה, מסמנת ביד 'עצרי' ואומרת בבירור: 'זה הגוף הפרטי שלי, בבקשה תתרחקי'.":"אני לוקח צעד אחורה, מסמן ביד 'עצור' ואומר בבירור: 'זה הגוף הפרטי שלי, בבקשה תתרחק'.",gap:.6},
      {t:3.5+STOP_AT[c],cue:'pose:sitstop'}])},
  // 13–15 פעולה (ממשיכים ביד "עצור" משקף 10): לוחצים על כפתור העצור → הבקשה → החבר/ה מתנצל/ת וזז/ה מעט → מודים → סימן לחיצת היד → השלט יורד, ונשאר מקום רגוע
  {type:'tapAction', label:'פעולה', title:'מבקשים לשמור על המרחב האישי', icon:'icon_bulb', iconBox:[1175,63,49,76], bg:BGC,
    fig:{pose:'sitstop',x:CLOSE.kid+STEP},   // ממשיך בדיוק מאיפה ששקף 10 נגמר (אותו מקום, יד "עצור"), בלי חזרה אחורה (הערה של שניר, 2026-12-15)
    // 0–1 החבר/ה צמוד/ה (near), 2–3 החבר/ה מתנצל/ת, 4 צפוף, 5 יש מקום
    items:[...FRIEND('sit_look',{ofek:'ארנון',ella:'גאיה'},CLOSE.friend-AWAY,1),...FRIEND('sit_sorry',{ofek:'ארנון מתנצל',ella:'גאיה מתנצלת'},CLOSE.friend-AWAY,1),TIGHT,ROOMY,MARK('button')],   // 6 = כפתור העצור
    tap:{box:ROUND,label:'כפתור העצור',veil:false},   // veil:false = בלי שכבה לבנה, הכפתור נשאר צבעוני כשמחכים ללחיצה
    cup:{img:IMG('stop_button'),full:IMG('stop_button'),box:COIN,fill:.1,reveal:'fade'},
    sign:{img:'sign_act',label:'פועלים'},
    N:both((c,f)=>[{t:0,cue:'show:'+K(f)},{t:0,cue:'show:4'},{t:.3,a:V('askHelp',c),text:f?'תוכלו לעזור לי לבקש מגאיה לשמור על המרחב האישי שלי?':'תוכלו לעזור לי לבקש מארנון לשמור על המרחב האישי שלי?'},
      {t:.3,a:V('pressStop',c),cue:'show:6',text:'לחצו על כפתור העצור!',gap:.5}]),
    afterTap:both((c,f)=>[{t:0,a:A('sfx_sign'),fx:1},{t:.3,cue:'back'},{t:.3,cue:'untitle'},   // כפתור העצור ממלא את תפקידו ונעלם; היד של הדמות כבר ב"עצור"
      ...(f?[{t:.8,a:GA('trimmed/50.mp3'),text:'גאיה –'},{t:.8,a:V('private',c),text:"'זה הגוף הפרטי שלי, בבקשה תתרחקי'.",gap:.2}]
           :[{t:.8,a:V('private',c),text:"ארנון – 'זה הגוף הפרטי שלי, בבקשה תתרחק'."}]),
      {t:.8,cue:'show:'+(2+K(f)),seq:1,gap:.5},                                                        // הפרצוף המתנצל עולה מעל הקודם
      {t:.8,a:V('sorry',c),text:f?'מצטערת. לא התכוונתי להיכנס למרחב האישי שלך':'מצטער. לא התכוונתי להיכנס למרחב האישי שלך',gap:.9},
      {t:.8,cue:'hide:'+K(f),seq:1,gap:.1},{t:.8,cue:'go:'+(2+K(f)),seq:1,gap:.2},                     // ואז מתרחק/ת, ורואים שהבקשה פינתה מקום (2.4 שנ', ה-css למעלה). הדמות נרגעת רק כשהתנועה נגמרת
      {t:.8,cue:'hide:4',seq:1,gap:.5},{t:.8,cue:'show:5',seq:1,gap:.5},{t:.8,cue:'pose:sitcalm',seq:1,gap:2.2},
      {t:.8,a:V('forgive',c),text:'תודה שהקשבת לי.',gap:2.6}]),
    layer:both(c=>[{t:.5,a:A('sfx_sign'),fx:1,cue:'sign'},
      {t:1.0,a:F(c,'act_handshake'),text:'הנה הסימן שלנו! מופיעה כאן לחיצת יד. היא מסמנת לנו שפעלנו – ועשינו בדיוק את מה שהגוף שלנו ביקש מאיתנו'},
      {t:1.0,cue:'unsign',seq:1,gap:.5},
      {t:1.0,a:V('nice',c),text:'יופי! עכשיו יש לי מספיק מקום מסביבי, והגוף שלי נרגע.',gap:1}])},
  // 16 הצלחה
  {type:'success', label:'הצלחנו',
    N:both((c,f)=>[{t:0,a:A('suc_sfx'),fx:1},{t:.3,a:F(c,'suc_we'),text:f?'הצלחנו! איזה כיף!':'הצלחנו! איזה יופי!'},
      {t:2.8,a:V('success',c),text:f?'שמרתי על המרחב האישי שלי, ועכשיו אני מרגישה בטוחה. אפשר להמשיך לקרוא בכיף!':'שמרתי על המרחב האישי שלי, ועכשיו אני מרגיש בטוח וטוב. אפשר להמשיך לקרוא בכיף!'}])},
  // 17 למי לספר — כמו שקף הרגשות, בלי הגבלת בחירה (אפשר לבחור שוב ולשמוע תשובה אחרת)
  {type:'emotions', label:'למי לספר', title:'למי לספר', multi:true,   // אפשר לבחור כמה כרטיסים, ולחיצה שנייה מבטלת
      // אייקון הכותרת: הקבוע של שקף הרגשות (icon_emotion)
    N:both((c,f)=>[{t:0,a:V('tellAdult',c),text:'אספר היום למבוגר אחראי על המקרה שקרה לי.'},
      {t:0,a:V('whoTell',c),text:'למי כדאי לספר שנכנסו למרחב האישי שלי היום?',gap:.6},
      {t:0,a:V('nGrandma',c),text:'סבתא',cue:'grandma',gap:1.1},{t:0,a:V('nGrandpa',c),text:'סבא',cue:'grandpa',gap:1.2},
      {t:0,a:V('nMom',c),text:'אמא',cue:'mom',gap:1.2},{t:0,a:V('nDad',c),text:'אבא',cue:'dad',gap:1.2},
      {t:0,a:V('nGannet',c),text:'גננת',cue:'gannet',gap:1.2},{t:0,a:V('nTeacher',c),text:'מורה',cue:'teacher',gap:1.2}]),
    emotions:[
      // שורה עליונה (מימין): סבתא, סבא, אמא. שורה תחתונה (מימין): אבא, גננת, מורה. הסדר כמו בקריינות
      ['grandma',[880,136], 'סבתא', 'nGrandma','aGrandma',
        {ofek:'נכון, לסבתא, כי היא דואגת לי ואני מרגיש איתה בטוח',ella:'נכון, לסבתא, כי היא דואגת לי ואני מרגישה איתה בטוחה'}],
      ['grandpa',[460,136], 'סבא',  'nGrandpa','aGrandpa',
        {ofek:'נכון, לסבא, כי הוא דואג לי ואני מרגיש איתו בטוח',ella:'נכון, לסבא, כי הוא דואג לי ואני מרגישה איתו בטוחה'}],
      ['mom',    [40,136],  'אמא',  'nMom',   'aMom',   'נכון, כדאי שאספר לאמא, כי היא אוהבת אותי ודואגת לי'],
      ['dad',    [880,386], 'אבא',  'nDad',   'aDad',   'נכון, כדאי שאספר לאבא, כי הוא אוהב אותי ודואג לי'],
      ['gannet', [460,386], 'גננת', 'nGannet','aGannet','נכון, כדאי שאספר לגננת, כדי שתסביר על מרחב אישי לכל החברים בגן'],
      ['teacher',[40,386],  'מורה', 'nTeacher','aTeacher','נכון, כדאי שאספר למורה, כדי שתסביר על מרחב אישי לכל החברים בכיתה']
    ].map(([k,card,label,n,a,text])=>({k,card,...both(c=>({label,...adultPic(k),name:V(n,c),answer:{t:0,a:V(a,c),text:text[c]||text}}))}))},
  // 18 הדרך שלנו
  {type:'anchor', label:'הדרך שלנו', title:'הדרך שלנו',
    N:both(c=>[{t:0,a:F(c,'anc_champs'),text:'איזה אלופים אתם! בואו נסתכל על הדרך שלנו'},{t:0,a:F(c,'anc_stopped'),text:'קודם כל, עצרנו להבין מה קורה לנו',cue:'b0',gap:.9},
      {t:0,a:F(c,'anc_listened'),text:'לאחר מכן, הקשבנו לעצמנו ולגוף שלנו',cue:'b1',gap:.9},{t:0,a:F(c,'anc_acted'),text:'ובסוף, פעלנו בצורה הכי טובה שיש',cue:'b2',gap:.9},
      {t:0,a:V('everytime',c),text:'ומעכשיו, בכל פעם שתרגישו שמישהו קרוב מדי ונכנס למרחב האישי שלכם, תזכרו שיש לכם את הדרך הזו!',gap:1},
      {t:0,a:A('sfx_sign'),fx:1,cue:'pink',seq:1,gap:.5},
      {t:0,a:F(c,'anc_thanks'),text:'תודה שעזרתם לי היום, אתם יכולים ללחוץ על כפתור הסיום. נתראה בפעם הבאה!',gap:1.4}])},
  {type:'end', label:'להתראות'}
]}};
