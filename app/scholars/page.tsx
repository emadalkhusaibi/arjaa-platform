import {metadataFor} from '@/lib/seo';
import {PageBreadcrumbs} from '@/components/arjaa/structured-data';
import {ScholarsPage} from '@/components/arjaa/scholars-page';
export const metadata=metadataFor('/scholars');
export default function Page(){return <><PageBreadcrumbs path="/scholars" name="Our scholars"/><ScholarsPage/></>}
