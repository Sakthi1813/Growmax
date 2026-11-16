import { Helmet } from 'react-helmet-async';
import Button from '../components/ui/Button';

const NotFound = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found | GrowMax</title>
      </Helmet>

      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <span className="text-8xl font-extrabold text-brand/20">404</span>
          <h1 className="text-2xl font-bold text-navy mt-4">Page Not Found</h1>
          <p className="text-muted mt-2">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="mt-8">
            <Button variant="primary" to="/">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
