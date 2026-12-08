import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { Home } from '@/pages/Home';
import { Events } from '@/pages/Events';
import { EventDetail } from '@/pages/EventDetail';
import { About } from '@/pages/About';
import { Gallery } from '@/pages/Gallery';
import { Committee } from '@/pages/Committee';
import { JoinNow } from '@/pages/JoinNow';
import { NotFound } from '@/pages/NotFound';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:slug" element={<EventDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/committee" element={<Committee />} />
          <Route path="/join" element={<JoinNow />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
