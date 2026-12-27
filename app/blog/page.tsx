import {BlogBrowser} from '@/components/blog-browser';
import {CTA} from '@/components/site';
import {seo} from '@/lib/seo';
import Link from '@/components/link';
const title='Digital Marketing Guides for Nepal | Neupane Digital Solution';
const description='Read practical guides on AI-powered digital marketing, strategy and customer growth for small businesses and Daraz sellers in Nepal.';
export const metadata={...seo(title,description,'/blog'),title:{absolute:title}};
export default function Blog(){return <main id="main"><section className="page-hero"><div className="container"><p className="eyebrow">THE MARKETING NOTEBOOK</p><h1>Fresh thinking.<br/><em>Practical next steps.</em></h1><p className="lead">Ideas to help you make sense of marketing, use AI thoughtfully, and move your business forward.</p><p>Looking for a top digital marketing expert in Nepal? Start with our <Link className="text-link" href="/blog/choose-top-digital-marketing-expert-nepal">guide to choosing marketing support</Link>.</p></div></section><section className="section container"><h2>Explore the articles</h2><BlogBrowser/></section><CTA/></main>}
