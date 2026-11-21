import { getCurrentUser } from "@/lib/auth";
import { SettingsClient } from "./settings-client";

export const metadata = {
  title: "Settings | Pipesify CRM",
};

export default async function SettingsPage() {
  const user = await getCurrentUser();

  return (
    <div className="flex-1 space-y-8 px-6 py-8 md:px-10 max-w-5xl">
      <SettingsClient username={user?.username} />
    </div>
  );
}
