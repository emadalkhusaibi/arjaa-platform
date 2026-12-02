import {SuccessStoriesPage} from '@/components/arjaa/community-pages';
import {PageBreadcrumbs} from '@/components/arjaa/structured-data';
import {metadataFor} from '@/lib/seo';
export const metadata=metadataFor('/student-success-stories');
export default function Page(){return <><PageBreadcrumbs path="/student-success-stories" name="Student success stories"/><SuccessStoriesPage/></>}
