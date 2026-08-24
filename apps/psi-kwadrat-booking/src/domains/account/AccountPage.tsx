import { useAuth } from "@/domains/auth";
import { useBackendData } from "@/domains/account/hooks/useBackendData";
import { AccountSummary } from "@/domains/account/components/AccountSummary";
import { ProfileDetails } from "@/domains/account/components/ProfileDetails";

export function AccountPage() {
  const { user, logOut } = useAuth();
  const { health, me, apiError, apiLoading, loadBackendData } = useBackendData();

  return (
    <section className="mt-10 space-y-4">
      <AccountSummary
        email={user?.email ?? null}
        apiLoading={apiLoading}
        apiError={apiError}
        onLoadData={() => void loadBackendData()}
        onSignOut={() => void logOut()}
      />
      {me && <ProfileDetails me={me} health={health} />}
    </section>
  );
}
