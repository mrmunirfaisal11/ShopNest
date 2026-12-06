import RequireAuth from "@/components/RequireAuth";
import AccountView from "@/components/account/AccountView";

export const metadata = {
  title: "My account",
  description: "Manage your ShopNest profile, delivery details and orders.",
};

export default function AccountPage() {
  return (
    <RequireAuth>
      <AccountView />
    </RequireAuth>
  );
}
