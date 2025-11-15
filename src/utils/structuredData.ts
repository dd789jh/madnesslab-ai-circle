import { Class } from '@/types/booking';
import { Review } from '@/types/review';

export const generateCourseStructuredData = (
  classes: Class[],
  reviews: Review[],
  language: 'zh' | 'en'
) => {
  // Calculate aggregate rating from reviews
  const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
  const averageRating = reviews.length > 0 ? totalRating / reviews.length : 5;

  // Generate course list items
  const courseListItems = classes.map((course, index) => {
    const courseReviews = reviews.filter(r => r.classId === course.id);
    const courseRatingSum = courseReviews.reduce((sum, r) => sum + r.rating, 0);
    const courseAvgRating = courseReviews.length > 0 ? courseRatingSum / courseReviews.length : 5;

    return {
      "@type": "Course",
      "@id": `#course-${course.id}`,
      "position": index + 1,
      "name": language === 'zh' ? course.title : course.titleEn,
      "description": language === 'zh' ? course.description : course.descriptionEn,
      "provider": {
        "@type": "Organization",
        "name": language === 'zh' ? "AI 疯人院" : "AI Madness Lab",
        "url": "https://ai-madness-lab.com"
      },
      "courseMode": course.mode === 'online' ? 'online' : 'onsite',
      "duration": `PT${course.duration}M`,
      "offers": {
        "@type": "Offer",
        "price": course.price,
        "priceCurrency": "CNY",
        "availability": course.remainingSlots > 0 ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
        "validFrom": new Date().toISOString()
      },
      "startDate": course.dateTime.toISOString(),
      "maximumAttendeeCapacity": course.capacity,
      "remainingAttendeeCapacity": course.remainingSlots,
      "aggregateRating": courseReviews.length > 0 ? {
        "@type": "AggregateRating",
        "ratingValue": courseAvgRating.toFixed(1),
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": courseReviews.length
      } : undefined,
      "review": courseReviews.map(review => ({
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": review.rating,
          "bestRating": "5",
          "worstRating": "1"
        },
        "author": {
          "@type": "Person",
          "name": language === 'zh' ? review.studentName : review.studentNameEn
        },
        "reviewBody": language === 'zh' ? review.content : review.contentEn,
        "datePublished": review.date.toISOString()
      }))
    };
  });

  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": language === 'zh' ? "AI 疯人院课程列表" : "AI Madness Lab Course List",
    "description": language === 'zh' 
      ? "专业的 AI 培训课程，涵盖 ChatGPT、Midjourney、AI 自动化等多个领域"
      : "Professional AI training courses covering ChatGPT, Midjourney, AI automation and more",
    "numberOfItems": classes.length,
    "itemListElement": courseListItems,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": averageRating.toFixed(1),
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": reviews.length,
      "reviewCount": reviews.length
    }
  };
};

export const generateOrganizationStructuredData = (language: 'zh' | 'en') => {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": language === 'zh' ? "AI 疯人院" : "AI Madness Lab",
    "alternateName": "AI Madness Lab",
    "url": "https://ai-madness-lab.com",
    "logo": "https://ai-madness-lab.com/logo.png",
    "description": language === 'zh'
      ? "AI 疯人院是一个面向未来的 AI 学习社群，致力于培养能够驾驭 AI 的超级个体。"
      : "AI Madness Lab is a future-oriented AI learning community dedicated to cultivating super individuals capable of mastering AI.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "CN"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "customer service",
      "availableLanguage": ["Chinese", "English"]
    },
    "sameAs": [
      "https://twitter.com/ai-madness-lab",
      "https://www.linkedin.com/company/ai-madness-lab"
    ]
  };
};

export const generateWebSiteStructuredData = (language: 'zh' | 'en') => {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": language === 'zh' ? "AI 疯人院" : "AI Madness Lab",
    "alternateName": "AI Madness Lab",
    "url": "https://ai-madness-lab.com",
    "description": language === 'zh'
      ? "面向未来的 AI 学习社群，培养能够驾驭 AI 的超级个体"
      : "Future-oriented AI learning community cultivating super individuals capable of mastering AI",
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://ai-madness-lab.com/courses?search={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    },
    "publisher": {
      "@type": "Organization",
      "name": language === 'zh' ? "AI 疯人院" : "AI Madness Lab",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ai-madness-lab.com/logo.png"
      }
    }
  };
};

export const generateBreadcrumbStructuredData = (
  items: Array<{ name: string; url: string }>,
  language: 'zh' | 'en'
) => {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
};

export const generateCheckoutStructuredData = (
  classData: Class,
  bookingData: any,
  language: 'zh' | 'en'
) => {
  return {
    "@context": "https://schema.org",
    "@type": "Order",
    "orderStatus": "https://schema.org/OrderProcessing",
    "orderDate": new Date().toISOString(),
    "orderedItem": {
      "@type": "Course",
      "name": language === 'zh' ? classData.title : classData.titleEn,
      "description": language === 'zh' ? classData.description : classData.descriptionEn,
      "provider": {
        "@type": "Organization",
        "name": language === 'zh' ? "AI 疯人院" : "AI Madness Lab"
      },
      "courseMode": classData.mode === 'online' ? 'online' : 'onsite',
      "startDate": classData.dateTime.toISOString()
    },
    "price": classData.price,
    "priceCurrency": "CNY",
    "customer": {
      "@type": "Person",
      "name": bookingData.name,
      "email": bookingData.email,
      "telephone": bookingData.phone
    }
  };
};

export const generateOrderConfirmationStructuredData = (
  classData: Class,
  bookingData: any,
  bookingId: string,
  language: 'zh' | 'en'
) => {
  return {
    "@context": "https://schema.org",
    "@type": "Order",
    "orderNumber": bookingId,
    "orderStatus": "https://schema.org/OrderDelivered",
    "orderDate": new Date().toISOString(),
    "orderedItem": {
      "@type": "Course",
      "name": language === 'zh' ? classData.title : classData.titleEn,
      "description": language === 'zh' ? classData.description : classData.descriptionEn,
      "provider": {
        "@type": "Organization",
        "name": language === 'zh' ? "AI 疯人院" : "AI Madness Lab"
      },
      "courseMode": classData.mode === 'online' ? 'online' : 'onsite',
      "startDate": classData.dateTime.toISOString()
    },
    "price": classData.price,
    "priceCurrency": "CNY",
    "customer": {
      "@type": "Person",
      "name": bookingData.name,
      "email": bookingData.email,
      "telephone": bookingData.phone
    },
    "confirmationNumber": bookingId
  };
};
