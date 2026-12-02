import {metadataFor} from '@/lib/seo';
import {PageBreadcrumbs} from '@/components/arjaa/structured-data';
import {FAQPage} from '@/components/arjaa/faq-page';
export const metadata=metadataFor('/faqs');
export default function Page(){return <><PageBreadcrumbs path="/faqs" name="Frequently asked questions"/><FAQPage/></>}
