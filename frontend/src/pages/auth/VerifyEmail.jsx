import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '../../components/ui/Button.jsx';
import { Card } from '../../components/ui/Card.jsx';
import { api } from '../../services/api.js';
import { broadcastEmailVerified } from '../../utils/crossTabAuth.js';

export function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState('verifying'); // 'verifying' | 'success' | 'error'
  const [verifiedEmail, setVerifiedEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    async function verify() {
      if (!token) {
        setStatus('error');
        setErrorMessage('Verification token is missing in the URL.');
        return;
      }

      try {
        const res = await api.post('/auth/verify-email', { token });
        if (res.success) {
          const email = res.data?.email || '';
          setVerifiedEmail(email);
          setStatus('success');
          broadcastEmailVerified(email);

          // Best-effort auto-close when allowed by the browser; ignored silently if blocked (e.g. opened from Gmail)
          try {
            window.close();
          } catch {
            // ignore
          }
        }
      } catch (err) {
        setStatus('error');
        setErrorMessage(err.message || 'Verification link expired or invalid.');
      }
    }
    verify();
  }, [token]);

  const loginPath = verifiedEmail
    ? `/login?email=${encodeURIComponent(verifiedEmail)}&verified=1`
    : '/login?verified=1';

  return (
    <>
      <Helmet>
        <title>Email Verification | That Jalta Diya</title>
      </Helmet>

      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <Card className="p-8 bg-white space-y-4">
          {status === 'verifying' && (
            <>
              <Loader2 className="w-12 h-12 text-accent animate-spin mx-auto" />
              <h2 className="font-editorial text-2xl font-bold text-primary">Verifying Email...</h2>
              <p className="text-xs text-primary/70">Please wait while we confirm your email address.</p>
            </>
          )}

          {status === 'success' && (
            <>
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="font-editorial text-2xl font-bold text-primary">Email Verified!</h2>
              <p className="text-xs sm:text-sm text-primary/75 font-medium leading-relaxed">
                Your email is verified! You can close this tab and sign in on your previous tab, or sign in below.
              </p>
              <Link to={loginPath} className="block pt-2">
                <Button variant="accent" className="w-full">
                  Sign In to Your Account
                </Button>
              </Link>
            </>
          )}

          {status === 'error' && (
            <>
              <AlertCircle className="w-12 h-12 text-accent mx-auto" />
              <h2 className="font-editorial text-2xl font-bold text-primary">Verification Failed</h2>
              <p className="text-xs text-primary/70">{errorMessage}</p>
              <Link to="/login" className="block pt-2">
                <Button variant="outline" className="w-full">
                  Back to Sign In
                </Button>
              </Link>
            </>
          )}
        </Card>
      </div>
    </>
  );
}
