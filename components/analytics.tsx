'use client';
import {useEffect,useState} from 'react';
import {usePathname,useSearchParams} from 'next/navigation';
import Script from 'next/script';

const measurementId='G-GPYZ83FDFR';
const consentKey='analytics-consent';
declare global { interface Window { dataLayer: unknown[]; gtag: (...args: unknown[]) => void } }

export default function Analytics(){
 const pathname=usePathname();
 const searchParams=useSearchParams();
 const [consent,setConsent]=useState<'yes'|'no'|null>(null);
 const [loaded,setLoaded]=useState(false);
 useEffect(()=>{setConsent(localStorage.getItem(consentKey) as 'yes'|'no'|null)},[]);
 useEffect(()=>{
  if(consent!=='yes'||!loaded||!window.gtag)return;
  window.gtag('event','page_view',{page_path:pathname+(searchParams?.toString()?`?${searchParams}`:'')});
 },[pathname,searchParams,consent,loaded]);
 function choose(value:'yes'|'no'){localStorage.setItem(consentKey,value);setConsent(value)}
 return <>
  {consent==='yes'&&<>
   <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" onLoad={()=>setLoaded(true)}/>
   <Script id="ga4-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${measurementId}',{send_page_view:false});`}</Script>
  </>}
  {consent===null&&<div role="dialog" aria-label="Analytics preference" style={{position:'fixed',bottom:16,left:16,right:16,maxWidth:520,zIndex:1000,background:'#fff',boxShadow:'0 4px 24px #0003',padding:20,borderRadius:8}}>
   <p style={{marginBottom:12}}>May we use Google Analytics to understand visits and improve this website?</p>
   <div style={{display:'flex',gap:12}}><button type="button" onClick={()=>choose('yes')}>Accept analytics</button><button type="button" onClick={()=>choose('no')}>Decline</button></div>
  </div>}
 </>;
}
