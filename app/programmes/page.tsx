import {metadataFor} from '@/lib/seo';
import {PageBreadcrumbs} from '@/components/arjaa/structured-data';
import {ProgrammesPage} from '@/components/arjaa/programmes-page';
export const metadata=metadataFor('/programmes');
export default function Page(){return <><PageBreadcrumbs path="/programmes" name="Programmes & mentoring"/><ProgrammesPage/></>}
