import { t } from "../i18n";

// Les titres sont traduits à chaque appel (la langue peut changer)
export default function() {
  return [
    {
      title: t("nav.templates"),
      to: "/Template",
      htmlBefore: '<i class="material-icons">home</i>'
    },
    {
      title: t("nav.newContract"),
      to: "/initialiseContract",
      htmlBefore: '<i class="material-icons">note_add</i>'
    },
    {
      title: t("nav.contractManager"),
      to: "/ManagerContract",
      htmlBefore: '<i class="material-icons">vertical_split</i>'
    },
    {
      title: t("nav.dispute"),
      to: "/Dispute",
      htmlBefore: '<i class="material-icons">gavel</i>'
    },
    {
      title: t("nav.history"),
      to: "/Historie",
      htmlBefore: '<i class="material-icons">table_chart</i>'
    },
    {
      title: t("nav.notification"),
      to: "/Notification",
      htmlBefore: '<i class="material-icons">notification_important</i>'
    },
    {
      title: t("nav.settings"),
      to: "/Settings",
      htmlBefore: '<i class="material-icons">settings</i>'
    }
  ];
}
