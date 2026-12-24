import { useEffect } from 'react';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FounderSchemaConfig {
  name: string;
  jobTitle: string;
  education: string;
  description: string;
  imagePath: string;
  email: string;
  parentOrgName: string;
  parentOrgUrl: string;
  sameAs: string[];
}

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'profile' | 'article';
  ogImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  toolSchema?: {
    name: string;
    description: string;
    category: string;
  };
  founderSchema?: FounderSchemaConfig;
  faqs?: Array<{ question: string; answer: string }>;
}

export const SITE_ORIGIN = 'https://www.rajresumebox.online';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function useSeo(config: SeoConfig) {
  useEffect(() => {
    const normalizedPath = config.canonicalPath === '/' ? '/' : config.canonicalPath;
    const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
    document.title = config.title;

    upsertMeta('name', 'description', config.description);
    upsertMeta('name', 'robots', 'index, follow');
    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', config.ogType || 'website');
    upsertMeta('property', 'og:site_name', 'RajResumeBox');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);
    if (config.ogImage) {
      const fullImg = config.ogImage.startsWith('http')
        ? config.ogImage
        : `${SITE_ORIGIN}${config.ogImage}`;
      upsertMeta('property', 'og:image', fullImg);
      upsertMeta('name', 'twitter:image', fullImg);
    }
    upsertLink('canonical', canonicalUrl);

    const existingScript = document.getElementById('rajresumebox-page-schema');
    if (existingScript) {
      existingScript.remove();
    }

    const graph: Record<string, unknown>[] = [];

    if (config.breadcrumbs && config.breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: config.breadcrumbs.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          item: `${SITE_ORIGIN}${item.path}`,
        })),
      });
    }

    if (config.founderSchema) {
      const f = config.founderSchema;
      const imageUrl = f.imagePath.startsWith('http') ? f.imagePath : `${SITE_ORIGIN}${f.imagePath}`;
      const personId = `${canonicalUrl}#person`;
      const parentOrgId = `${f.parentOrgUrl}#organization`;

      graph.push({
        '@type': 'Organization',
        '@id': parentOrgId,
        name: f.parentOrgName,
        url: f.parentOrgUrl,
        founder: { '@id': personId },
      });

      graph.push({
        '@type': 'Organization',
        '@id': `${SITE_ORIGIN}/#rajresumebox`,
        name: 'RajResumeBox',
        url: `${SITE_ORIGIN}/`,
        parentOrganization: { '@id': parentOrgId },
        founder: { '@id': personId },
      });

      graph.push({
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website-ref`,
        name: 'RajResumeBox',
        url: `${SITE_ORIGIN}/`,
        publisher: { '@id': `${SITE_ORIGIN}/#rajresumebox` },
      });

      graph.push({
        '@type': 'Person',
        '@id': personId,
        name: f.name,
        jobTitle: f.jobTitle,
        description: f.description,
        image: imageUrl,
        url: canonicalUrl,
        email: `mailto:${f.email}`,
        alumniOf: {
          '@type': 'EducationalOccupationalCredential',
          name: f.education,
        },
        worksFor: { '@id': parentOrgId },
        sameAs: f.sameAs,
      });

      graph.push({
        '@type': 'ProfilePage',
        name: config.title,
        url: canonicalUrl,
        description: config.description,
        mainEntity: { '@id': personId },
      });
    }

    if (config.toolSchema) {
      graph.push({
        '@type': 'WebApplication',
        name: config.toolSchema.name,
        url: canonicalUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All',
        description: config.toolSchema.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        publisher: {
          '@type': 'Organization',
          name: 'RajResumeBox',
          url: SITE_ORIGIN,
        },
      });
    }

    if (config.faqs && config.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: config.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    if (graph.length > 0) {
      const script = document.createElement('script');
      script.id = 'rajresumebox-page-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': graph,
      });
      document.head.appendChild(script);
    }

    return () => {
      const script = document.getElementById('rajresumebox-page-schema');
      if (script) {
        script.remove();
      }
    };
  }, [
    config.title,
    config.description,
    config.canonicalPath,
    config.ogType,
    config.ogImage,
    config.breadcrumbs,
    config.toolSchema,
    config.founderSchema,
    config.faqs,
  ]);
}
