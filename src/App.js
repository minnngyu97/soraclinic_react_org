import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";


function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/:lang" element={<p>홈 페이지</p>} />
          <Route path="/:lang/about" element={<p>소개 페이지</p>} />
          <Route path="/:lang/services" element={<p>서비스 페이지</p>} />
          <Route path="/:lang/contact" element={<p>문의하기 페이지</p>} />
          <Route path="*" element={<p>404 페이지</p>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
