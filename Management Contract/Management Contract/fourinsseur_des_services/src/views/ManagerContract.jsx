import React from "react";
import ContractTable from "../components/ContractTable";
import { t } from "../i18n";

const ManagerContract = () => <ContractTable title={t("contracts.title")} subtitle={t("contracts.subtitle")} />;

export default ManagerContract;
