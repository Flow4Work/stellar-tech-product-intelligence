import data from '../../public/data/growth-competitor-benchmark.json';
import s from './home-competitor-benchmark.module.css';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

const compact=(n:number)=>Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:1}).format(n);
const D:any=data;

/* SmartyMe competitor apps: the store benchmark (Google Play installs, rating) replaces the web-traffic table. Same card, same classes. */
export function HomeCompetitorBenchmark({ko}:{ko:boolean}){
 const t=(en:string,kr:string)=>ko?kr:en;
 const rowsAll:any[]=D.rows||[];
 const base=rowsAll.find(r=>r.group==='base'&&r.store==='Google Play')||rowsAll.find(r=>r.group==='base')||rowsAll[0];
 const rows=rowsAll.filter(r=>r.group!=='base'&&r.store==='Google Play'&&Number.isFinite(r.installs)).sort((a,b)=>b.installs-a.installs).slice(0,11);
 const scale=Math.max(...rows.map(r=>Math.abs(Math.log2(r.installs/base.installs))),1);
 const period=String(D.period||'').replace('-','.');
 return <section className={s.card} data-competitor-benchmark>
  <div className={s.header}><h2>{t('Competitor apps','경쟁사 앱')}</h2><a className={s.source} href={base.url} target="_blank" rel="noreferrer">Google Play <span title={t('Store listing data','스토어 표시값')}>{period}</span></a></div>
  <div className={s.content}>
   <div className={s.summary}><span className={s.summaryLabel}>{t('SmartyMe Google Play installs','SmartyMe 구글 플레이 설치')}</span><strong>{base.installsLabel}</strong></div>
   <div className={s.chartWrap}>
    <div className={s.chart} aria-label={t('Logarithmic install ratio versus SmartyMe','SmartyMe 대비 설치 배수 로그 척도')}>
     <div className={s.tableHead}><div className={s.colName}>{t('App','앱')}</div>
     <div className={s.axis}><span title={t('SmartyMe is the baseline; bars show logarithmic install ratios.','SmartyMe 기준 설치 배수의 로그 척도입니다.')}>{t('Baseline','자사 기준')}</span></div>
     <div className={s.colVisits}>{t('Installs','설치')}</div>
     <div className={s.colDelta}>{t('Gap','차이')}</div>
     <div className={s.colSearch}><TooltipProvider delayDuration={150}><Tooltip><TooltipTrigger type="button" className={s.searchTrigger} aria-label={t('About store rating','스토어 평점 설명')}>{t('Rating','평점')}<svg aria-hidden="true" width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1"><circle cx="6" cy="6" r="5"/><path d="M6 5.3v3M6 3.3v.7" strokeLinecap="round"/></svg></TooltipTrigger><TooltipContent side="top" align="end" sideOffset={8} collisionPadding={12} className={s.searchTooltip}>
      <div className={s.tooltipTitle}>{t('Google Play rating','구글 플레이 평점')}</div>
      <div className={s.tooltipDescription}>{t('Listing rating shown on Google Play at collection time.','수집 시점에 구글 플레이에 표시된 평점입니다.')}</div>
      <div className={s.tooltipExample}>{t('4.4 = 4.4 out of 5.','4.4 = 5점 만점에 4.4.')}</div>
      <div className={s.tooltipSource}>{'Google Play · '+period}</div>
     </TooltipContent></Tooltip></TooltipProvider></div></div>
     <div className={s.rows}>
      {rows.map(r=>{
       const change=r.installs-base.installs,width=Math.abs(Math.log2(r.installs/base.installs))/scale*48;
       return <div className={s.row} key={String(r.appId||r.name)}>
        <a className={s.name} href={r.url} target="_blank" rel="noreferrer" title={r.name+(r.note?' · '+r.note:'')+' · Google Play · '+period}>{r.shortName||r.name}</a>
        <div className={s.track} aria-hidden="true"><i style={{width:width+'%',left:change>=0?'50%':undefined,right:change<0?'50%':undefined}} data-positive={change>=0}/></div>
        <strong>{r.installsLabel}</strong>
        <span className={s.difference} data-negative={change<0}>{change>0?'+':change<0?'−':''}{compact(Math.abs(change))}</span>
        <span className={s.secondary}>{typeof r.rating==='number'?r.rating.toFixed(1):'—'}</span>
       </div>;
      })}
     </div>
    </div>
   </div>
  </div>
 </section>;
}
