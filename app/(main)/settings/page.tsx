import CompanyProfileCard from "@/components/CompanyProfileCard";
import RolesCard from "@/components/RolesCard";
import LeavePolicyCard from "@/components/LeavePolicyCard";
import IntegrationsCard from "@/components/IntegrationsCard";
import NotificationsCard from "@/components/NotificationsCard";
import BillingCard from "@/components/BillingCard";
import AppearanceCard from "@/components/AppearanceCard";

export default function SettingsPage() {

return(

<div>

<div className="page-header">

<div>

<h1>Settings</h1>

<p>
Manage your organization preferences
</p>

</div>

</div>

<div className="section-stack">

<CompanyProfileCard/>

<RolesCard/>

<LeavePolicyCard/>

<IntegrationsCard/>

<NotificationsCard/>

<BillingCard/>

<AppearanceCard/>

</div>

</div>

);

}