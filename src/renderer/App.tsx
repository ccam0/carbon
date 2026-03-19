import { Layout } from './components/layout/Layout';
import { ProfilesPage } from './components/modules/profiles/ProfilesPage';
import { ToastContainer } from './components/ui/Toast';
import { useAppStore } from './stores/app.store';

function ModulePlaceholder({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center">
        <div className="w-16 h-16 hex-clip bg-surface-800 mx-auto mb-4 flex items-center justify-center">
          <span className="text-surface-500 text-xl-hero font-bold">
            {name[0].toUpperCase()}
          </span>
        </div>
        <h2 className="text-lg-page font-semibold text-surface-200 mb-1">{name}</h2>
        <p className="text-sm-body text-surface-500">Coming in a future phase</p>
      </div>
    </div>
  );
}

export default function App() {
  const { activeModule } = useAppStore();

  return (
    <>
      <Layout>
        {activeModule === 'profiles' && <ProfilesPage />}
        {activeModule === 'proxies' && <ModulePlaceholder name="Proxies" />}
        {activeModule === 'accounts' && <ModulePlaceholder name="Accounts" />}
        {activeModule === 'captcha' && <ModulePlaceholder name="Captcha" />}
        {activeModule === 'inbox' && <ModulePlaceholder name="Inbox" />}
        {activeModule === 'browser' && <ModulePlaceholder name="Browser" />}
        {activeModule === 'analytics' && <ModulePlaceholder name="Analytics" />}
      </Layout>
      <ToastContainer />
    </>
  );
}
