import { Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { ROUTES, STORAGE_KEYS } from '../../constants';

const ProtectedRoute = ({ children }) => {
  const hasSession = localStorage.getItem(STORAGE_KEYS.SESSION) === 'true';

  if (!hasSession) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ProtectedRoute;
