'use client';
import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,X} from 'lucide-react';
import {useApp} from './context';
import shared from './home-dashboard.module.css';
import s from './home-profit-style.module.css';
import {GrowthGoalChart} from './home-growth-goal-chart';
import {HomeSearchInterest} from './home-search-interest';
import {HomeReviewList} from './reviews';
import {HomeCompetitorBenchmark} from './home-competitor-benchmark';
import {HomeGrowthChat} from './home-growth-chat';
import snapshot from '../../public/data/growth-performance.json';
import trend from '../../public/data/growth-store-trend.json';
import bench from '../../public/data/growth-competitor-benchmark.json';
import revSnap from '../../public/data/growth-review-snapshot.json';
export {Activity} from './home-activity';
const fmt=(n:number)=>Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(n);
/* SmartyMe overview: reads the app's store listings (Google Play + App Store) and the Chrome-Stats install estimate instead of website traffic. Same cards, same classes as the Master Template. */
export function Home(){
 const {lang,records}=useApp();const ko=lang==='ko',t=(en:string,kr:string)=>ko?kr:en;
 const [d,setD]=useState(snapshot),[active,setActive]=useState(0),[store,setStore]=useState<'ios'|'android'>('ios');
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{let live=true;fetch('/data/growth-performance.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(v=>{if(live&&v?.months?.length)setD(v)}).catch(()=>{});return()=>{live=false}},[]);
 const months=[...d.months].sort((a,b)=>a.period.localeCompare(b.period)),latest=months.at(-1)!,prev=months.at(-2);
 const T:any=trend;
 const rows:any[]=(bench as any).rows||[];
 const playRow:any=rows.find(r=>r.group==='base'&&r.store==='Google Play')||{};
 const iosRow:any=rows.find(r=>r.group==='base'&&r.store==='App Store')||{};
 const installs=Number(T.installs)||0;
 const floor=Number(T.tierFloor)||0;
 const installsLabel=String(T.tierLabel||'1M+');
 const weekChange=Number(T.weekChange)||0;
 const weekShare=installs-weekChange>0?weekChange/(installs-weekChange)*100:0;
 const playRating=Number(playRow.rating)||0, iosRating=Number(iosRow.rating)||0;
 const playReviews=Number(playRow.reviews)||0, iosReviews=Number(iosRow.reviews)||0;
 const ratings:any[]=(revSnap as any).ratings||[];
 const distFor=(p:string)=>{const row=ratings.find(x=>x.platform===p);return row&&row.distribution?row.distribution:null};
 const iosDist:Record<string,number>=distFor('App Store (US)')||{};
 const playDist:Record<string,number>=distFor('Google Play')||{};
 const stars=['5','4','3','2','1'];
 const dist=store==='ios'?iosDist:playDist;
 const starRows=stars.map(k=>({key:k,label:t(k+' stars',k+'점'),value:Number(dist[k]||0)})).filter(r=>r.value>0);
 const starTotal=starRows.reduce((a,b)=>a+b.value,0);
 const fiveShare=Number(playDist['5']||0), oneShare=Number(playDist['1']||0);
 /* The scale ends exactly at the proposed target, so this card's end label and the KPI chart always read the same Target number. */
 const visitBaseline=Number((d as any).baselineVisits??months.at(-2)?.visits??latest.visits);
 const visitTarget=Number((d as any).targets?.visits??Math.round(visitBaseline*1.3));
 const visitGoal=((visitTarget/visitBaseline-1)*100).toFixed(1);
 const axisMax=visitTarget>0?visitTarget:Math.max(latest.visits,prev?.visits??0,1);
 const span=Math.max(1,axisMax-floor);
 const curPct=Math.max(0,Math.min(100,(installs-floor)/span*100));
 const prevPct=prev?Math.max(0,Math.min(100,(prev.visits-floor)/span*100)):0;
 const checked=String(T.checkedAt||'2026-12-23');
 const periodLabel=checked.slice(0,7).replace('-','.');
 const slideTitles=[t('Google Play installs','구글 플레이 설치'),t('Store rating','스토어 평점'),t('Rating distribution','평점 분포')];
 const slide=slideTitles[active];
 const tabStyle=(on:boolean)=>({fontSize:10,lineHeight:'14px',height:18,padding:'0 7px',border:0,borderRadius:4,cursor:'pointer',fontFamily:'inherit',fontWeight:on?600:500,color:on?'var(--db-text)':'var(--db-muted)',background:on?'var(--db-card)':'transparent'});
 return <div className={shared.home+' '+s.home} data-overview-shell>
 <header className={s.heading}><h1>{t('Growth overview','성장 개요')}</h1></header>
 <div className={s.top} data-overview-grid>
  <section className={s.card} data-growth-summary><div className={s.head}><h2>{t('Google Play installs','구글 플레이 설치')}</h2><div className={s.summaryMeta}><a className={s.summarySource} href={String(T.sourceUrl)} target="_blank" rel="noreferrer" title={t('Chrome-Stats estimate for the Google Play listing; Google Play itself shows the 1M+ bracket','구글 플레이 목록의 설치 추정치(크롬스탯). 구글 플레이 자체는 1M+ 구간만 표시')}>{t('Chrome-Stats','크롬스탯')}</a><a className={s.period} href={String(T.sourceUrl)} target="_blank" rel="noreferrer" title={t('Install estimate and rank read '+checked,'설치 추정치·순위 수집일 '+checked)}>{periodLabel}</a></div></div>
   <div className={s.hero}>{fmt(installs)}</div>
   <p className={s.delta} data-down={weekChange<0}>{weekChange>=0?'↑':'↓'} {weekShare.toFixed(1)}% <span>{t('vs last week','전주 대비')} · +{fmt(weekChange)} {t('downloads','다운로드')}</span></p>
   <div className={s.visitComparison}>{prev&&<div className={s.prevMark} data-side={prevPct>50?'end':'start'}><span style={prevPct>50?{right:'calc(100% - '+prevPct+'%)'}:{left:prevPct+'%'}}>{t('Prev.','전월')} {fmt(prev.visits)}</span></div>}<div className={s.progress}><i style={{width:curPct+'%'}}/>{prev&&<b style={{left:prevPct+'%'}}/>}</div><div className={s.visitScale}><span>{installsLabel}</span><span>{t('Target ','목표 ')+fmt(axisMax)}</span></div></div>
   <div className={s.metrics}><div title={t('Google Play rating on the listing','구글 플레이 목록 평점')+' | '+t('reviews','리뷰')+' '+fmt(playReviews)}><span>{t('Google Play rating','구글 플레이 평점')}</span><strong>{playRating.toFixed(1)}</strong></div><div title={t('US App Store rating on the listing','미국 앱스토어 목록 평점')+' | '+t('ratings','평가')+' '+fmt(iosReviews)}><span>{t('App Store rating','앱스토어 평점')}</span><strong>{iosRating.toFixed(1)}</strong></div></div>
  </section>
  <section className={s.card} data-acquisition-mix>
   <div className={s.head}><h2>{t('Ratings by store','스토어별 평가')}</h2><div className={s.summaryMeta}><span role="tablist" aria-label={t('Choose store','스토어 선택')} style={{display:'inline-flex',gap:2,padding:2,borderRadius:6,background:'var(--db-track)'}}>{(['ios','android'] as const).map(k=><button key={k} type="button" role="tab" aria-selected={store===k} onClick={()=>setStore(k)} style={tabStyle(store===k)}>{k==='ios'?'iOS':'Android'}</button>)}</span><a className={s.summarySource} href={store==='ios'?String(iosRow.url||'#'):String(playRow.url||'#')} target="_blank" rel="noreferrer" title={checked}>{store==='ios'?'App Store':'Google Play'}</a></div></div>
   <div className={s.channelHero}><strong>{(store==='ios'?iosRating:playRating).toFixed(1)}</strong><span>{store==='ios'?t('App Store rating · '+fmt(iosReviews)+' ratings','앱스토어 평점 · 평가 '+fmt(iosReviews)+'건'):t('Google Play rating · '+fmt(playReviews)+' reviews','구글 플레이 평점 · 리뷰 '+fmt(playReviews)+'건')}</span></div>
   <div className={s.channelList}>{starRows.map(r=><div className={s.channelRow} key={r.key}><span>{r.label}</span><div className={s.channelTrack} aria-hidden="true"><i style={{width:Math.min(100,r.value)+'%'}}/></div><strong>{r.value.toFixed(1)}%</strong></div>)}</div>
   <div className={s.channelTotal}><span>{t('Total','전체')}</span><strong>{starTotal.toFixed(1)}%</strong></div>
  </section>
  <section className={s.pattern+' '+s.kpiGoal} data-growth-pattern aria-label={t('Store metrics','스토어 지표')}>
   <div className={s.patternHead}><span className={s.kpiTitleGroup}><h2>{slide}</h2>{active===0&&<a className={s.kpiSourceTiny} href={String(T.sourceUrl)} target="_blank" rel="noreferrer" title={t('Chrome-Stats install estimate; Google Play shows the 1M+ bracket','크롬스탯 설치 추정치. 구글 플레이는 1M+ 구간만 표시')}>{t('Chrome-Stats','크롬스탯')}</a>}</span><div><button aria-label={t('Previous insight','이전 지표')} onClick={()=>setActive(v=>(v+2)%3)}><ChevronLeft size={14}/></button><span>{active+1} / 3</span><button aria-label={t('Next insight','다음 지표')} onClick={()=>setActive(v=>(v+1)%3)}><ChevronRight size={14}/></button></div></div>
   {active===0?<><div className={s.kpiHeadline}><div className={s.kpiValue} aria-live="polite">{fmt(installs)}</div></div><GrowthGoalChart months={months} target={visitTarget} targetLabel={fmt(visitTarget)} goal={'+'+visitGoal+'%'} ko={ko}/></>:active===1?
    <div className={s.bounceCompare} data-bounce-target>
     <div className={s.compareRing}>
      <a className={s.compareCaption} href={String(playRow.url||'#')} target="_blank" rel="noreferrer">Google Play</a>
      <svg viewBox="0 0 124 124" role="img" aria-label={t('Google Play rating '+playRating.toFixed(1),'구글 플레이 평점 '+playRating.toFixed(1))}>
       <circle cx="62" cy="62" r="53" fill="none" stroke="#363636" strokeWidth="9"/>
       <circle cx="62" cy="62" r="53" pathLength="100" fill="none" stroke="#ff4545" strokeWidth="9" strokeDasharray={Math.min(100,playRating/5*100)+' 100'} transform="rotate(-90 62 62)" strokeLinecap="round"/>
       <text x="62" y="62" dy=".35em" textAnchor="middle" className={s.ringNumber} style={{fill:'#ff4545'}}>{playRating.toFixed(1)}</text>
      </svg>
     </div>
     <div className={s.compareChange}><span aria-hidden="true">→</span><strong>+{Math.max(0,iosRating-playRating).toFixed(1)}</strong></div>
     <div className={s.compareRing}>
      <a className={s.compareCaption} href={String(iosRow.url||'#')} target="_blank" rel="noreferrer">{t('App Store (US)','앱스토어 (미국)')}</a>
      <svg viewBox="0 0 124 124" role="img" aria-label={t('App Store rating '+iosRating.toFixed(1),'앱스토어 평점 '+iosRating.toFixed(1))}>
       <circle cx="62" cy="62" r="53" fill="none" stroke="#363636" strokeWidth="9"/>
       <circle cx="62" cy="62" r="53" pathLength="100" fill="none" stroke="#4ade80" strokeWidth="9" strokeDasharray={Math.min(100,iosRating/5*100)+' 100'} transform="rotate(-90 62 62)" strokeLinecap="round"/>
       <text x="62" y="62" dy=".35em" textAnchor="middle" className={s.ringNumber} style={{fill:'#4ade80'}}>{iosRating.toFixed(1)}</text>
      </svg>
     </div>
    </div>:
    <div className={s.referralMix} data-referral-ai-mix>
     <div className={s.referralHero}>
      <div><a className={s.referralSource} href={String(playRow.url||'#')} target="_blank" rel="noreferrer">Google Play</a><strong>{fiveShare.toFixed(1)}%</strong></div>
      <div className={s.referralGoal}><span>{t('1-star share','1점 비중')}</span><strong>{oneShare.toFixed(1)}%</strong></div>
     </div>
     <div className={s.referralProgress} role="img" aria-label={t('5-star share '+fiveShare.toFixed(1)+'%, 1-star share '+oneShare.toFixed(1)+'%','5점 비중 '+fiveShare.toFixed(1)+'%, 1점 비중 '+oneShare.toFixed(1)+'%')}>
      <div className={s.referralGoalTrack}><i style={{width:Math.min(100,fiveShare)+'%'}}/></div>
      <div className={s.referralGoalDelta}>{t('5-star share','5점 비중')}</div>
     </div>
     <div className={s.referralMetrics} style={{display:'flex',flexDirection:'column',gap:8}}>
      <span style={{fontSize:11,color:'#647084'}}>{t('Star breakdown','별점 분포')}</span>
      <div style={{display:'flex',flexDirection:'row',justifyContent:'space-between',alignItems:'center',gap:8}}>
       <span style={{display:'flex',alignItems:'center',gap:6}}><i style={{width:8,height:8,borderRadius:2,background:'#2563eb'}}/>{t('5-star','5점')} <strong style={{fontSize:16}}>{fiveShare.toFixed(1)}%</strong></span>
       <span style={{display:'flex',alignItems:'center',gap:6}}><i style={{width:8,height:8,borderRadius:2,background:'#9333ea'}}/>{t('1-star','1점')} <strong style={{fontSize:16}}>{oneShare.toFixed(1)}%</strong></span>
      </div>
     </div>
    </div>}
  </section>
 </div>
 <div className={s.bottom}><HomeReviewList/><section className={s.roadmapSlot}><HomeCompetitorBenchmark ko={ko}/></section><HomeGrowthChat playRating={playRating} iosRating={iosRating}/></div>
 <dialog ref={dialog} className={s.dialog} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}><div className={s.dialogHead}><strong>{t('Performance details','성장 실적 상세')}</strong><button aria-label={t('Close','닫기')} onClick={()=>dialog.current?.close()}><X size={19}/></button></div><HomeSearchInterest records={records} lang={lang}/></dialog>
 </div>;
}
