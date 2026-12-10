import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { EnquiryProvider, useEnquiry } from '@/components/EnquiryModal';
import { SiteNavbar } from '@/components/SiteNavbar';
import { Footer } from '@/components/Footer';
import { Home } from '@/pages/Home';

function Layout() {
  const { openEnquiry, openDemoRequest } = useEnquiry();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[1200] focus:rounded-lg focus:bg-brand-green focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>
      <SiteNavbar
        onPartnerClick={() => openEnquiry()}
        onDemoClick={openDemoRequest}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <EnquiryProvider>
        <Layout />
      </EnquiryProvider>
    </BrowserRouter>
  );
}