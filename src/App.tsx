import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { RootState } from './redux/store';
import Register from './pages/Register';
import Login from './pages/Login';
import Contacts from './pages/Contacts';

function App() {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/contacts" /> : <Login />}
        />
        
        <Route
          path="/register"
          element={user ? <Navigate to="/contacts" /> : <Register />}
        />
        
        <Route
          path="/contacts"
          element={user ? <Contacts /> : <Navigate to="/login" />}
        />
        
        <Route
          path="*"
          element={<Navigate to={user ? "/contacts" : "/login"} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
