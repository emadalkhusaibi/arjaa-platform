import {PartnershipsPage} from '@/components/arjaa/community-pages';
import {PageBreadcrumbs} from '@/components/arjaa/structured-data';
import {metadataFor} from '@/lib/seo';
export const metadata=metadataFor('/partnerships');
export default function Page(){return <><PageBreadcrumbs path="/partnerships" name="Partnerships"/><PartnershipsPage/></>}
