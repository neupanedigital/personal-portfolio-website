import type {MetadataRoute} from 'next';
import {brand} from '@/lib/content';
import {posts} from '@/content/posts';

export default function sitemap():MetadataRoute.Sitemap {
 const publicPages=['/','/about','/services','/blog','/contact'];
 const articlePages=posts.filter(post=>!('noindex' in post && post.noindex)).map(post=>`/blog/${post.slug}`);
 const origin=brand.siteUrl || 'https://www.neupaneb.com.np/';
 return [...new Set([...publicPages,...articlePages])].map(path=>({url:new URL(path,origin).href}));
}
