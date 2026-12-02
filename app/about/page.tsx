import {metadataFor} from '@/lib/seo';
import {PageBreadcrumbs} from '@/components/arjaa/structured-data';
import {AboutPage} from '@/components/arjaa/about-page';

export const metadata=metadataFor('/about');
export default function Page(){return <><PageBreadcrumbs path="/about" name="About ARJAA"/><AboutPage/></>}
