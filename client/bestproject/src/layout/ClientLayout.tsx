import { Outlet } from 'react-router-dom';
import Layout from '../common/commonpage/Layout';

export default function ClientLayout() {
    return (
        <Layout>
            <Outlet />
        </Layout>
    );
}
