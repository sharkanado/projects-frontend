import type { HealthResponse, MeResponse } from "@/domains/account/types";

type ProfileDetailsProps = {
  me: MeResponse["user"];
  health: HealthResponse | null;
};

export function ProfileDetails({ me, health }: ProfileDetailsProps) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-sm font-semibold tracking-wide text-stone-500 uppercase">
        /api/me
      </h2>
      <p className="mt-3 text-stone-700">uid: {me.uid}</p>
      <p className="text-stone-700">email: {me.email ?? "brak"}</p>
      {me.profile ? (
        <>
          <p className="text-stone-700">
            imię i nazwisko: {me.profile.firstName} {me.profile.lastName}
          </p>
          <p className="text-stone-700">telefon: {me.profile.phone}</p>
        </>
      ) : (
        <p className="text-stone-600">Brak jeszcze dokumentu profilu.</p>
      )}
      {health && (
        <p className="mt-2 text-stone-600">
          Backend Firebase:{" "}
          {health.firebase.configured
            ? `połączono (${health.firebase.projectId})`
            : (health.firebase.error ?? "nieskonfigurowany")}
        </p>
      )}
    </div>
  );
}
