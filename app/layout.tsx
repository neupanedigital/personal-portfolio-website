import type {Metadata} from 'next';
import './globals.css';
import {Header,Footer} from '@/components/site';
import {brand} from '@/lib/content';
import {Suspense} from 'react';
import Analytics from '@/components/analytics';
export const metadata:Metadata={title:{default:`AI Marketing for Small Businesses | ${brand.name}`,template:`%s | ${brand.name}`},description:'Practical AI-powered marketing to help small and medium businesses attract relevant customers, strengthen their online presence, and turn enquiries into opportunities.',icons:{icon:'/favicon.svg'},openGraph:{type:'website',title:brand.name,description:'Human insight. AI advantage. Practical marketing for your next stage of growth.'},twitter:{card:'summary',title:brand.name,description:'Practical AI marketing for small and medium businesses.'},...(brand.siteUrl?{metadataBase:new URL(brand.siteUrl)}:{})};
const siteData={'@context':'https://schema.org','@graph':[
 {'@type':'Organization','@id':`${brand.siteUrl}/#organization`,name:brand.name,url:brand.siteUrl,logo:new URL('/neupane-digital-solution-logo.webp',brand.siteUrl).href,email:brand.email,sameAs:brand.socials.map(s=>s.url)},
 {'@type':'WebSite','@id':`${brand.siteUrl}/#website`,name:brand.name,url:brand.siteUrl,publisher:{'@id':`${brand.siteUrl}/#organization`}}
]};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><Header/>{children}<Footer/><Suspense fallback={null}><Analytics/></Suspense><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(siteData).replace(/</g,'\\u003c')}}/></body></html>}
