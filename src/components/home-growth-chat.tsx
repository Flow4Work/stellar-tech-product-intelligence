'use client';
import {useEffect,useRef,useState,type FormEvent} from 'react';
import {ArrowUp,Check,LoaderCircle} from 'lucide-react';
import {useApp} from './context';
import s from './home-growth-chat.module.css';
type Turn={question:string;displayQuestion?:string;answer?:string;error?:boolean};
export function HomeGrowthChat({playRating,iosRating}:{playRating:number;iosRating:number}){
 const {lang}=useApp(),t=(en:string,kr:string)=>lang==='ko'?kr:en;
 const [draft,setDraft]=useState(''),[turns,setTurns]=useState<Turn[]>([]),[busy,setBusy]=useState(false),[selected,setSelected]=useState<string|null>(null),[daily,setDaily]=useState<{en:string;kr:string}|null>(null);
 const scroll=useRef<HTMLDivElement>(null),input=useRef<HTMLInputElement>(null),lock=useRef(false);
 const summaryTitle=t("Leo, here's today's summary.",'Leo, 이건 오늘의 요약입니다.');
 const summaryFallback=t("Leo, I see two growth opportunities today.\nGoogle Play installs are up about 60K in the last week to 3.47M, and the Google Play rating sits at 4.3 from 81.9K reviews.\nRecent reviews, though, keep pointing at billing and the paywall.\nWhich one should we start with today?","Leo, 오늘은 두 가지 성장 기회가 보여요.\n구글 플레이 설치는 지난주에 6만 건 늘어 347만 건이 됐고, 구글 플레이 평점은 리뷰 8.19만 건에 4.3이에요.\n반면 최근 리뷰에서는 결제와 페이월 관련 불만이 반복되고 있어요.\n오늘은 어떤 부분부터 개선해 볼까요?");
const summary=daily?t(daily.en,daily.kr):summaryFallback;
 const choices=[{id:'A',title:t('A. Show the price before the trial ends','A. 체험 종료 전에 가격 먼저 보여주기'),body:t('Put the plan price and renewal date on the paywall.','요금제 가격과 갱신일을 페이월에 표시')},{id:'B',title:t('B. Make the interactive novel the first session','B. 첫 세션을 인터랙티브 스토리로'),body:t('Open with a small-talk story and its feedback.','스몰토크 스토리와 피드백으로 시작')}];
async function send(q:string,pick?:string,displayQuestion?:string){q=q.trim();if(!q||lock.current)return;lock.current=true;setBusy(true);if(pick)setSelected(pick);setDraft('');
 const seed={question:t('What should we work on today?','오늘 무엇을 해야 할까요?'),answer:['Google Play rating: '+playRating.toFixed(1),'App Store rating: '+iosRating.toFixed(1),summaryTitle,...choices.map(v=>v.title+' '+v.body)].join('\n')};
 const history=[seed,...turns.filter(v=>v.answer).map(v=>({question:v.question,answer:v.answer!}))].slice(-3);
 setTurns(v=>[...v,{question:q,displayQuestion}]);try{const r=await fetch('/api/growth-agent-chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:q,lang,history}),signal:AbortSignal.timeout(35000)});const j=await r.json();if(!r.ok||typeof j.answer!=='string'||!j.answer.trim())throw Error();setTurns(v=>v.map((x,i)=>i===v.length-1?{...x,answer:j.answer}:x));}catch{setTurns(v=>v.map((x,i)=>i===v.length-1?{...x,error:true}:x));}finally{lock.current=false;setBusy(false);}}
 function submit(e:FormEvent){e.preventDefault();void send(draft);}
 useEffect(()=>{if(turns.length&&scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight;},[turns,busy]);
 useEffect(()=>{let on=true;fetch('/api/growth-daily-summary',{signal:AbortSignal.timeout(30000)}).then(r=>r.ok?r.json():null).then(j=>{if(on&&j&&typeof j.en==='string'&&typeof j.kr==='string'&&j.en.trim()&&j.kr.trim())setDaily({en:j.en,kr:j.kr})}).catch(()=>{});return()=>{on=false}},[]);
 return <section className={s.panel} data-home-growth-chat aria-label="Growth Agent">
 <header className={s.header}><img className={s.avatar} src="/brand/agent-mochi.webp" alt=""/><div className={s.identity}><h2>Leo</h2><span>{t("Here's today's summary.",'이건 오늘의 요약입니다.')}</span></div></header>
 <div className={s.thread} ref={scroll} role="log" aria-live="polite" aria-label={t('Conversation','대화')}>
 
 <div className={s.agent+' '+s.greeting}><div>{summary}</div>
 <div className={s.choices} role="group" aria-label={t('Choose a starting point','시작할 항목 선택')}>{choices.map(v=><button key={v.id} type="button" aria-pressed={selected===v.id} disabled={busy} onClick={()=>void send('I choose '+v.title+'. What should I do first, and why? Answer briefly.',v.id,v.title)}><span className={s.choiceLetter}>{v.id}</span><span className={s.choiceCopy}>{v.title.slice(3)}<small>{v.body}</small></span>{selected===v.id&&<Check aria-hidden="true" size={14} className={s.choiceCheck}/>}</button>)}</div></div>
 {turns.map((v,i)=><div key={i} className={s.turn}><div className={s.user}>{v.displayQuestion??v.question}</div>{v.answer?<div className={s.agent}>{v.answer}</div>:v.error?<div className={s.failure} role="alert">{t('AI connection unavailable.','AI 연결이 원활하지 않습니다.')} <button type="button" disabled={busy} onClick={()=>void send(v.question,undefined,v.displayQuestion)}>{t('Retry','다시 시도')}</button></div>:<div className={s.agent}><LoaderCircle size={13} className={s.spin}/> {t('Preparing reply…','답변 작성 중…')}</div>}</div>)}
 </div><form className={s.composer} onSubmit={submit}><input ref={input} aria-label={t('Message Growth Agent','Growth Agent에게 메시지')} placeholder={t('Message Growth Agent…','메시지 입력…')} value={draft} maxLength={1500} onChange={e=>setDraft(e.target.value)}/><button type="submit" disabled={!draft.trim()||busy} aria-label={t('Send message','메시지 보내기')}><ArrowUp size={17}/></button></form></section>;
}