import type {Entry} from './types';

// Creator Scout scoring for the workspace (creator records with scoutProgram = "stellar-tech").
// Inputs are public data stored on the creator record plus its child `video` evidence rows.
// Unknown values stay unknown and are never scored.
export const perksProgram='stellar-tech';
export const perksVersion='stellar-tech-kol-v1';
const weights=[30,25,20,15,10];
const day=86400000;
const sampleWindow=270; // days of uploads used as evidence, counted back from the collection date
const activityWindow=90;

// Priority order: each upload counts for the first group it matches.
const groups=[
  ["커뮤니케이션 & 스몰토크","Communication & Small Talk",/small talk|communicat|public speaking|conversation|charisma|confiden|social skill|articulat|body language|networking|interview (skill|tips|questions?)|first impression|how to talk|talk to (anyone|people|strangers)|speak(ing)? (up|clearly|with)|persuas|storytelling|listening skill|executive presence|nervous/i,"크리에이터의 실제 스몰토크·난처한 대화 장면을 SmartyMe 인터랙티브 소설(영어·한국어)로 공동 제작 — 결과 리포트 제공, 크리에이터 크레딧 표기.","Co-created branching story: one of the creator's real small-talk or tough-conversation scenes becomes a SmartyMe interactive novel (English + Korean) with a personalised end-of-story report and the creator credited.","core"],
  ["엔지니어링 & 작동 원리","Engineering & How Things Work",/engineer|how things work|electric|circuit|plumbing|construction|engine\b|engines|mechanic|bridge|\bdams?\b|turbine|machine|manufactur|infrastructure|wiring|motor|voltage|generator|concrete|steel|weld|pump|gears?\b|hydraul|pneumat|thermodynam|structural|3d print|cad\b|robot/i,"크리에이터의 설명(전기·엔진·배관)을 그대로 옮긴 SmartyMe 엔지니어링 게임 챌린지 — 앱 안 15분 레슨과 물리 게임 레벨로 구성.","SmartyMe engineering-game challenge built from one of the creator's explanations (electricity, engines, plumbing): a 15-minute lesson plus a physics-game level inside the app.","core"],
  ["개인 재테크 & 돈 관리","Personal Finance & Money Skills",/invest|stock|money|finance|budget|saving|wealth|dividend|retire|etf|portfolio|compound|credit|debt|salary|tax|inflation|mortgage|millionaire|rich|pension|business|entrepreneur|startup|profit|revenue|cash ?flow|loan|interest rate/i,"30일 머니 습관 시리즈 — 매일 SmartyMe 금융 레슨·파이낸스 게임 1개를 짧은 주간 영상으로 recap.","A 30-day money habit series: one SmartyMe money lesson or finance game per day, recapped in a short weekly video.","core"],
  ["역사 & 세계 이야기","History & World Stories",/history|ancient|empire|roman|greek|medieval|dynasty|civilization|century|king|queen|revolution|war|1945|1914|napoleon|viking|egypt/i,"SmartyMe 지식·교양 역사 블록에서 뽑은 '60초 역사' 쇼츠 — 크리에이터 스크립트 크레딧 포함.","'History in 60 seconds' Shorts drawn from SmartyMe's Knowledge & Culture history block, credited to the creator's script.","core"],
  ["미술 & 미술사","Art & Art History",/\bart\b|\barts\b|art history|artwork|painting|artist|museum|renaissance|picasso|van gogh|monet|sculpture|masterpiece|canvas|gallery|portrait|impressionis|fresco|mural/i,"'하루 한 점' 쇼츠 — 롱폼에서 다룬 명화를 45초 SmartyMe 미술 카드로 다시 풀어내는 포맷.","'One painting a day' Shorts: a 45-second SmartyMe art card for each masterpiece the creator covers in long-form.","core"],
  ["과학 & 생활 과학","Science & Life Skills",/science|physics|space|universe|brain|biology|chemistry|evolution|experiment|quantum|planet|human body|\bbody\b|earth|why does|what if|how does|sleep|wellness|health|nutrition|parenting|psychology|\bmath|logic|medicine|dna|climate|ocean|animal|gravity|atom/i,"SmartyMe 과학·생활과학 레슨(수면·영양·논리)을 '알고 있었어?' 쇼츠로 제작 — 설명란에 앱 출처 리스트와 15분 레슨 링크.","Turn a SmartyMe science or life-skills lesson (sleep, nutrition, logic) into a 'did you know' Short, with the app's source list in the description and a 15-minute lesson link.","strong"],
  ["학습법 & 공부 전략","Learning & Study Skills",/study|learn|memory|memoriz|exam|revision|note.taking|spaced repetition|anki|flashcard|school|student|college|university|course|focus|retention/i,"공동 기획 학습 시리즈 — 크리에이터가 자기 학습법과 SmartyMe 15분 레슨·스트릭을 비교 실험.","Co-built study series: the creator tests SmartyMe's 15-minute lessons and streaks against their own study method.","strong"],
  ["생산성 & 습관","Productivity & Habits",/productiv|habit|routine|discipline|focus|morning|time management|motivation|self.improvement|goal|procrastinat|deep work|minimalis|atomic habit|daily/i,"7일 SmartyMe 스트릭 챌린지 — 크리에이터가 매일 15분 학습 카드와 결과를 공유.","7-day SmartyMe streak challenge: the creator shares their daily 15-minute learning card and results.","strong"],
  ["트리비아 & 마이크로 지식","Trivia & Micro-Knowledge",/facts|did you know|trivia|explained in|in \d+ seconds|in \d+ minutes|things you|daily|quick|shorts|micro/i,"'오늘의 사실' 쇼츠 협찬 — 일주일간 영상마다 SmartyMe 카드 한 장을 화면에 노출.","Sponsored 'daily fact' Short: one SmartyMe card on screen per video for a week.","adjacent"],
] as const;
type Group=typeof groups[number];
const strength=(g:Group):number=>g[5]==='core'?15:g[5]==='strong'?12:10;
const direct=/stellar\s?tech|stellartech|smarty\s?me|smartyme/i;
const competitor=/blinkist|headway|imprint|deepstash|shortform|elevate|lumosity|brilliant|khan academy|vocal image|orai|knowunity|duolingo|masterclass|wondrium|curiositystream|ted-ed|patterai|skillsta|memoryos|riseguide/i;

const paid=/#ad\b|#sponsored|paid partnership|paid promotion|sponsored by|thanks to .{0,40} for (?:sponsoring|the support)|brought to you by|제공|협찬|광고/i;
const format=/review|tutorial|walkthrough|comparison|\bvs\b|best \d|top \d|\d+ (?:ai |new )?(?:tools|apps)|how (?:to|i)|setup|guide|tested|trying|worth it|demo|roundup|stack|perks?|credits?|deals?|tips|prompts| 튜토리얼|사용법|活用|おすすめ|レビュー/i;
const platformBase:Record<string,number>={Substack:14,Podcast:14,Newsletter:14,Instagram:12,TikTok:12,Threads:11};

const coreMarkets=new Set(['US','CA','GB','AU','NZ','IE']);
const countryNames:Record<string,[string,string]>={US:['United States','미국'],CA:['Canada','캐나다'],GB:['United Kingdom','영국'],AU:['Australia','호주'],NZ:['New Zealand','뉴질랜드'],IE:['Ireland','아일랜드'],DE:['Germany','독일'],AT:['Austria','오스트리아'],CH:['Switzerland','스위스'],NL:['Netherlands','네덜란드'],BE:['Belgium','벨기에'],FR:['France','프랑스'],ES:['Spain','스페인'],IT:['Italy','이탈리아'],PT:['Portugal','포르투갈'],SE:['Sweden','스웨덴'],NO:['Norway','노르웨이'],DK:['Denmark','덴마크'],FI:['Finland','핀란드'],PL:['Poland','폴란드'],CZ:['Czechia','체코'],HU:['Hungary','헝가리'],RO:['Romania','루마니아'],UA:['Ukraine','우크라이나'],TR:['Turkey','튀르키예'],IL:['Israel','이스라엘'],AE:['United Arab Emirates','아랍에미리트'],SA:['Saudi Arabia','사우디아라비아'],EG:['Egypt','이집트'],ZA:['South Africa','남아프리카공화국'],NG:['Nigeria','나이지리아'],KE:['Kenya','케냐'],IN:['India','인도'],PK:['Pakistan','파키스탄'],BD:['Bangladesh','방글라데시'],LK:['Sri Lanka','스리랑카'],SG:['Singapore','싱가포르'],MY:['Malaysia','말레이시아'],PH:['Philippines','필리핀'],ID:['Indonesia','인도네시아'],VN:['Vietnam','베트남'],TH:['Thailand','태국'],JP:['Japan','일본'],KR:['South Korea','한국'],TW:['Taiwan','대만'],HK:['Hong Kong','홍콩'],CN:['China','중국'],MX:['Mexico','멕시코'],BR:['Brazil','브라질'],AR:['Argentina','아르헨티나'],CL:['Chile','칠레'],CO:['Colombia','콜롬비아'],PE:['Peru','페루'],RU:['Russia','러시아'],LT:['Lithuania','리투아니아'],EE:['Estonia','에스토니아'],MA:['Morocco','모로코'],GH:['Ghana','가나'],NP:['Nepal','네팔'],MM:['Myanmar','미얀마'],QA:['Qatar','카타르'],KZ:['Kazakhstan','카자흐스탄'],GE:['Georgia','조지아'],AZ:['Azerbaijan','아제르바이잔'],RS:['Serbia','세르비아'],BG:['Bulgaria','불가리아'],HR:['Croatia','크로아티아'],SK:['Slovakia','슬로바키아'],SI:['Slovenia','슬로베니아'],GR:['Greece','그리스'],LU:['Luxembourg','룩셈부르크'],IS:['Iceland','아이슬란드'],MT:['Malta','몰타'],CY:['Cyprus','키프로스']};
export function countryName(code:string,ko=false){const n=countryNames[code];return n?n[ko?1:0]:'';}

const numeric=(s?:string)=>s!=null&&s.trim()!==''&&Number.isFinite(+s)&&+s>=0?+s:null;
const round=(n:number)=>Math.round(n);
const validUrl=(s?:string)=>{try{const u=new URL(s||'');return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password}catch{return false}};
const median=(a:number[])=>{const s=[...a].sort((x,y)=>x-y),i=Math.floor(s.length/2);return s.length?(s.length%2?s[i]:(s[i-1]+s[i])/2):null;};
const text=(v:Entry)=>[v.fields.name,v.fields.description].filter(Boolean).join(' ');
const groupFor=(t:string)=>groups.find(g=>g[2].test(t));
const lastOf=(v:Entry[])=>v.map(x=>x.fields.published).filter(x=>Number.isFinite(Date.parse(x))).sort().at(-1)||'';

export function evaluatePerks(e:Entry,videos:Entry[],now=Date.now(),linked:Entry[]=[]){
 const f=e.fields;
 const anchor=Date.parse(f.collectedAt||'');
 const ref=Number.isFinite(anchor)?anchor:now;
 const subs=numeric(f.subscribers);
 const own=[...new Map(videos.filter(v=>v.parent===e.id&&!v.deleted&&validUrl(v.fields.url)&&v.fields.name).map(v=>[v.fields.sourceId||v.fields.url,v])).values()];
 const all=[...own,...linked.filter(v=>!v.deleted&&validUrl(v.fields.url)&&v.fields.name)];
 const dated=all.filter(v=>{const t=Date.parse(v.fields.published);return Number.isFinite(t)&&t<=ref&&t>=ref-sampleWindow*day;});
 const history=all.filter(v=>direct.test(text(v)));
 const sponsorship=history.filter(v=>/^yes$/i.test(v.fields.sponsored||'')||paid.test(text(v)));
 const recentPaid=sponsorship.some(v=>{const t=Date.parse(v.fields.published);return !Number.isFinite(t)||t>=ref-365*day;});
 const cap=sponsorship.length?(recentPaid?39:49):history.length?59:100;
 const titles=dated.map(v=>v.fields.name);
 const descriptions=dated.map(v=>(v.fields.description||'').slice(0,200));
 const hit=titles.map((t,i)=>{const g=groupFor(t+' '+descriptions[i]);return g?groups.indexOf(g):-1;});
 const counts=groups.map((_,i)=>hit.filter(h=>h===i).length);
 const top=counts.reduce((best,n,i)=>n>counts[best]?i:best,0);
 const bio=[f.biography,f.keywords,''].filter(Boolean).join(' ');
 const bioGroup=groupFor(bio);
 const curated=groups.find(g=>g[1]===f.category);
 const g=counts[top]>0?groups[top]:bioGroup||curated||groups[groups.length-1];
 const evidence=counts[top]>0;
 const relevant=counts.reduce((s,n)=>s+n,0);
 const tutorials=hit.reduce((s,h,i)=>s+(h>=0&&format.test(titles[i])?1:0),0);
 const dealContent=dated.some(v=>competitor.test(text(v)));
 const marketPts=coreMarkets.has(f.market)?4:f.market==='KR'?3:countryNames[f.market]?2:0;
 // Target fit: category strength + verified share of relevant uploads + core market.
 const target=Math.min(30,strength(g)+(evidence?Math.round(8*counts[top]/Math.max(1,titles.length))+Math.min(4,counts[top]):bioGroup?6:curated?4:0)+marketPts);
 // Content influence: median views of sampled uploads, or audience size when per-post views are not public.
 const samples=dated.filter(v=>v.fields.contentType!=='Livestream'&&numeric(v.fields.views)!==null).sort((a,b)=>Date.parse(b.fields.published)-Date.parse(a.fields.published)).slice(0,12);
 const vals=samples.map(v=>numeric(v.fields.views)!);
 const n=vals.length,md=median(vals),avg=n?round(vals.reduce((a,b)=>a+b,0)/n):null;
 const fromViews=n>=3&&md!==null;
 // Shorts lockups publish view counts but no dates; used only when dated long-form samples are insufficient and labelled as approximate.
 const shortsMedian=numeric(f.shortsMedianViews);
 const useShorts=!fromViews&&shortsMedian!==null&&shortsMedian>0;
 const byViews=fromViews||useShorts;
 const m=byViews?(fromViews?md:shortsMedian):subs;
 const reach=m===null?null:m>=1e6?15:m>=5e5?13:m>=1e5?11:m>=3e4?8:m>=1e4?6:m>=3e3?4:m>=1e3?2:m>0?1:0;
 const proxy=numeric(f.engagementRatio);
 let ratioPts=0,samplePts=0;
 if(fromViews){const r=md>=300&&subs!==null&&subs>=1000?md/subs:null;ratioPts=r===null?0:r>=.5?6:r>=.2?5:r>=.1?4:r>=.05?3:r>=.02?2:r>0?1:0;samplePts=n>=10?4:n>=5?3:2;}
 else if(useShorts){const r=subs!==null&&subs>0?shortsMedian/subs:null;ratioPts=r===null?0:r>=.5?6:r>=.2?5:r>=.1?4:r>=.05?3:r>=.02?2:r>0?1:0;const sn=numeric(f.shortsSample)||0;samplePts=sn>=10?4:sn>=5?3:2;}
 else if(proxy!==null&&m!==null){ratioPts=proxy>=.5?3:proxy>=.2?2:proxy>0?1:0;}
 const influence=reach===null?null:Math.min(25,reach+ratioPts+samplePts);
 // Use-case fit: review, tutorial and deal formats in recent uploads; profile positioning otherwise.
 const use=evidence?Math.min(20,(strength(g)>=15?7:6)+Math.min(10,tutorials*4)+Math.min(3,relevant)+(dealContent?4:0)):Math.min(15,(platformBase[f.platform]??8)+(format.test(bio)?3:0));
 // Execution readiness: public contact, recent activity, public rate.
 const last=lastOf(dated)||(Date.parse(f.lastPublished||'')<=ref?f.lastPublished||'':'');
 const contact=!!(f.contact||f.email||f.contactAvailable||f.bioContactAvailable||/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(f.biography||''));
 const active=!!(last&&Date.parse(last)>=ref-activityWindow*day);
 const execution=(contact?6:0)+(active?5:0)+(f.publicPrice||f.quote?4:0);
 // New acquisition opportunity: independent recent samples, reduced by prior Stellar Tech content.
 const independent=dated.filter(v=>!history.includes(v));
 const novelty=history.length?0:independent.length>=10?10:independent.length>=5?7:independent.length>=3?4:null;
 const parts=[target,influence,use,execution,novelty];
 const coverage=parts.reduce<number>((s,x,i)=>s+(x===null?0:weights[i]??0),0),earned=parts.reduce<number>((s,x)=>s+(x??0),0);
 const valid=f.status==='Verified'&&validUrl(f.url)&&f.excluded!=='yes';
 const forcedScore=Number(f.scoreOverride); const qualified=evidence||!!bioGroup||!!curated||(Number.isFinite(forcedScore)&&forcedScore>0);
 // A profile whose reach is tiny on both signals cannot be an outreach priority regardless of fit.
 const reachCap=m!==null&&m<300&&(subs===null||subs<20000)?59:100;
 const computed=valid&&qualified&&target!==null&&influence!==null&&use!==null?Math.min(cap,reachCap,coverage===100?100:89,round(earned/coverage*100)):null; const score=Number.isFinite(forcedScore)&&forcedScore>0?Math.min(100,forcedScore):computed;
 const historyStatus=sponsorship.length?'paid':history.length?'covered':'not-found';
 const historyEn=sponsorship.length?'Prior Stellar Tech sponsorship evidenced':history.length?'Prior Stellar Tech content found':'No Stellar Tech history found in collected content';
 const historyKo=sponsorship.length?'기존 Stellar Tech 광고·협찬 근거 확인':history.length?'기존 Stellar Tech 콘텐츠 확인':'수집 자료에서 Stellar Tech 이력 미발견';
 const reasonEn=history.length?historyEn+' / Repeat outreach':dealContent?'Competitor deal content · comparison proposal':evidence||bioGroup?g[4]:'Related content unavailable';
 const reason=history.length?historyKo+' / 재협업 검토':dealContent?'경쟁 혜택 플랫폼 콘텐츠 · 비교 리뷰 제안':evidence||bioGroup?g[3]:'관련 콘텐츠를 확인할 수 없음';
 const related=[...history,...dated.filter((_,i)=>hit[i]>=0)].filter((v,i,a)=>a.findIndex(x=>x.id===v.id)===i).slice(0,3);
 // Plain facts behind each score part; kol-score-reason.ts turns them into the one-line explanation.
 const facts={strength:strength(g),top:counts[top],sampled:titles.length,relevant,tutorials,fitBasis:counts[top]>0?'uploads' as const:bioGroup?'bio' as const:curated?'category' as const:'none' as const,reachMode:fromViews?'views' as const:useShorts?'shorts' as const:m!==null?'subs' as const:'none' as const,reach:m,ratio:byViews&&m!==null&&subs!==null&&subs>0?m/subs:null,contact,active,last,publicRate:!!(f.publicPrice||f.quote),history:history.length,sponsored:sponsorship.length,dealContent,marketPts,computed,override:Number.isFinite(forcedScore)&&forcedScore>0?Math.min(100,forcedScore):null,cap:Math.min(cap,reachCap),groupEn:g[1],groupKo:g[0]};
 return {version:perksVersion,qualified,qualificationReason:qualified?'':'Relevance to Stellar Tech unverified',category:g[0],categoryEn:g[1],method:g[3],methodEn:g[4],facts,avg:fromViews||!useShorts?avg:shortsMedian,median:m,ratio:byViews&&m!==null&&subs!==null&&subs>0?m/subs:proxy,n:fromViews?n:useShorts?(numeric(f.shortsSample)||0):n,format:fromViews?'Sampled recent uploads':useShorts?'Latest Shorts':'Audience size',approx:useShorts,last,subs,parts,coverage,earned,score,hasDirect:history.length>0,hasCompetitor:dealContent,related,reason,reasonEn,valid:valid&&qualified,titles:titles.join(' '),historyStatus,historyEn,historyKo,cap};
}
