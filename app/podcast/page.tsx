import {metadataFor} from '@/lib/seo';
import {PageBreadcrumbs} from '@/components/arjaa/structured-data';
import {PodcastPage} from '@/components/arjaa/podcast-page';
export const metadata=metadataFor('/podcast');
export default function Page(){return <><PageBreadcrumbs path="/podcast" name="Our podcast"/><PodcastPage/></>}
