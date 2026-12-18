import React from "react";
import ContractTable from "../components/ContractTable";
import { t } from "../i18n";

const Dashboard = () => <ContractTable title={t("contracts.legalTitle")} subtitle={t("contracts.legalSubtitle")} />;

export default Dashboard;
