import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import WelcomePage from './pages/WelcomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AccountPage from './pages/AccountPage';
import { ROUTES } from './constants';

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="w-full h-screen bg-white md:bg-gray-100 flex items-center justify-center md:py-6">
          <div className="relative w-full h-full md:w-[390px] md:h-[844px] md:max-h-full md:rounded-xl md:shadow-2xl bg-white overflow-hidden flex flex-col">
            <Routes>
              <Route path={ROUTES.HOME} element={<WelcomePage />} />
              <Route path={ROUTES.LOGIN} element={<LoginPage />} />
              <Route path={ROUTES.REGISTER} element={<RegisterPage />} />
              <Route
                path={ROUTES.ACCOUNT}
                element={
                  <ProtectedRoute>
                    <AccountPage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
