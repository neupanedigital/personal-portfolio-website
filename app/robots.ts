import type {MetadataRoute} from 'next';
import {brand} from '@/lib/content';

export default function robots():MetadataRoute.Robots {
 return {
  rules:{userAgent:'*',allow:'/',disallow:['/api/','/admin/','/internal/']},
  sitemap:new URL('/sitemap.xml',brand.siteUrl || 'https://www.neupaneb.com.np/').href,
 };
}
