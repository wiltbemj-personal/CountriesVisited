import { Globe2, LogOut, ShieldAlert } from 'lucide-react';
import { isFirebaseConfigured } from '../firebase/config';

interface AuthGateProps {
  loading: boolean;
  unauthorizedEmail: string | null;
  error: string | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
}

export function AuthGate({
  loading,
  unauthorizedEmail,
  error,
  onSignIn,
  onSignOut,
}: AuthGateProps) {
  return (
    <main className="auth-screen">
      <div className="auth-card">
        <div className="auth-badge" aria-hidden="true">
          <Globe2 size={30} />
        </div>
        <h1>Mike &amp; Holly&apos;s World Map</h1>

        {loading ? (
          <p>Checking sign-in status...</p>
        ) : unauthorizedEmail ? (
          <>
            <div className="alert-box alert-box--error" style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontWeight: 650 }}>
                <ShieldAlert size={16} aria-hidden="true" />
                <span>Private Travel Map</span>
              </div>
              <p style={{ marginTop: 6, fontSize: '0.84rem' }}>
                Signed in as <strong>{unauthorizedEmail}</strong>, which is not
                on the allowlist for this map. Please switch to Mike&apos;s or
                Holly&apos;s Google account.
              </p>
            </div>
            <button type="button" className="btn btn-primary" onClick={onSignOut}>
              <LogOut size={16} aria-hidden="true" />
              <span>Sign Out &amp; Switch Account</span>
            </button>
          </>
        ) : (
          <>
            <p>
              Track every country you and Holly have explored together and
              individually, synced live across all your devices.
            </p>

            {!isFirebaseConfigured && (
              <div className="alert-box alert-box--warn" style={{ width: '100%' }}>
                Firebase configuration is missing from <code>.env.local</code>.
              </div>
            )}

            {error && (
              <div className="alert-box alert-box--error" style={{ width: '100%' }}>
                {error}
              </div>
            )}

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', padding: '11px 16px' }}
              onClick={onSignIn}
              disabled={!isFirebaseConfigured}
            >
              Continue with Google
            </button>
          </>
        )}
      </div>
    </main>
  );
}
