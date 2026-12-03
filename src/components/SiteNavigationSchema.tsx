import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SiteNavigationSchema() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    'name': 'Byalance Primary Services',
    'hasPart': [
      {
        '@type': 'WebPage',
        'name': 'Global Procurement & Import Compliance',
        'url': 'https://byalance.in/services/procurement-import-compliance',
        'description': 'Outsourced global procurement, supplier forex payments, HSN classification, ICEGATE customs clearance, and doorstep delivery in India with 100% GST Tax Invoices.'
      },
      {
        '@type': 'WebPage',
        'name': 'Accounting & Bookkeeping Services',
        'url': 'https://byalance.in/services/accounting-bookkeeping',
        'description': 'Supporting accounting, bookkeeping, and compliant invoicing services for Indian businesses.'
      },
      {
        '@type': 'WebPage',
        'name': 'GST Filing & Compliance',
        'url': 'https://byalance.in/services/gst-services',
        'description': 'Supporting GST registration, monthly GSTR reconciliation, and input tax credit matching.'
      },
      {
        '@type': 'WebPage',
        'name': 'ITR Returns Filing',
        'url': 'https://byalance.in/services/itr-services',
        'description': 'Supporting corporate and personal Income Tax Return filing and tax notice assistance.'
      },
      {
        '@type': 'WebPage',
        'name': 'Payroll Processing & HR Compliance',
        'url': 'https://byalance.in/services/payroll-processing',
        'description': 'Supporting employee salary calculations, PF, ESI, and statutory payroll compliance.'
      },
      {
        '@type': 'WebPage',
        'name': 'TDS Return Filing',
        'url': 'https://byalance.in/services/tds-services',
        'description': 'Supporting tax deducted at source computations, quarterly 24Q/26Q filings, and TRACES forms.'
      },
      {
        '@type': 'WebPage',
        'name': 'Employer of Record (EOR) India',
        'url': 'https://byalance.in/services/eor-services-india',
        'description': 'Supporting compliant remote hiring in India without setting up a local entity.'
      }
    ]
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
    </Helmet>
  );
}
