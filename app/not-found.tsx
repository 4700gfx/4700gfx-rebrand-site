import DesignPage from './lib/DesignPage';
import { meta } from './lib/pages';
export const metadata = meta('404');
export default function NotFound() { return <DesignPage name="404" />; }
