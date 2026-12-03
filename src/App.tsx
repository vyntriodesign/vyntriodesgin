import { ComponentType, Suspense, lazy, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation, useSearchParams } from 'react-router-dom';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { Preloader } from './components/Preloader';
import { BookingModal } from './components/BookingModal';
import type { DemoComponentProps } from './demos/DemoShell';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const WorksPage = lazy(() => import('./pages/WorksPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

// 8 Independent Fictional Demo Websites
const NoireDemo = lazy(() => import('./demos/NoireDemo'));
const NexoraDemo = lazy(() => import('./demos/NexoraDemo'));
const AtelierDemo = lazy(() => import('./demos/AtelierDemo'));
const FormAndFrameDemo = lazy(() => import('./demos/FormAndFrameDemo'));
const PulseDemo = lazy(() => import('./demos/PulseDemo'));
const MaisonDemo = lazy(() => import('./demos/MaisonDemo'));
const HavenDemo = lazy(() => import('./demos/HavenDemo'));
const AlexMorganDemo = lazy(() => import('./demos/AlexMorganDemo'));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#000000]">
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border border-white/10" />
        <div className="absolute inset-0 animate-spin rounded-full border-t border-white/80" />
      </div>
    </div>
  );
}

function DemoRoute({ Component }: { Component: ComponentType<DemoComponentProps> }) {
  const [searchParams] = useSearchParams();
  const isPreview = searchParams.get('preview') === '1';
  return <Component isPreview={isPreview} />;
}

function AppShell() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const { pathname } = useLocation();
  const isDemoRoute = pathname.startsWith('/demo/');

  if (isDemoRoute) {
    return (
      <SmoothScrollProvider>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/demo/noire" element={<DemoRoute Component={NoireDemo} />} />
            <Route path="/demo/nexora" element={<DemoRoute Component={NexoraDemo} />} />
            <Route path="/demo/atelier" element={<DemoRoute Component={AtelierDemo} />} />
            <Route
              path="/demo/form-and-frame"
              element={<DemoRoute Component={FormAndFrameDemo} />}
            />
            <Route path="/demo/pulse" element={<DemoRoute Component={PulseDemo} />} />
            <Route path="/demo/maison" element={<DemoRoute Component={MaisonDemo} />} />
            <Route path="/demo/haven" element={<DemoRoute Component={HavenDemo} />} />
            <Route path="/demo/alex-morgan" element={<DemoRoute Component={AlexMorganDemo} />} />
          </Routes>
        </Suspense>
      </SmoothScrollProvider>
    );
  }

  return (
    <SmoothScrollProvider>
      <Preloader />
      <CustomCursor />
      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <div className="flex min-h-screen flex-col bg-[#000000] text-[#FFFFFF]">
        <Navbar onOpenBooking={() => setBookingOpen(true)} />
        <div className="flex-1">
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route
                path="/"
                element={<HomePage onOpenBooking={() => setBookingOpen(true)} />}
              />
              <Route
                path="/about"
                element={<AboutPage onOpenBooking={() => setBookingOpen(true)} />}
              />
              <Route
                path="/works"
                element={<WorksPage onOpenBooking={() => setBookingOpen(true)} />}
              />
              <Route
                path="/works/:slug"
                element={<ProjectDetailPage onOpenBooking={() => setBookingOpen(true)} />}
              />
              <Route path="/contact" element={<ContactPage />} />
              <Route
                path="*"
                element={<HomePage onOpenBooking={() => setBookingOpen(true)} />}
              />
            </Routes>
          </Suspense>
        </div>
        <Footer onOpenBooking={() => setBookingOpen(true)} />
      </div>
    </SmoothScrollProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
