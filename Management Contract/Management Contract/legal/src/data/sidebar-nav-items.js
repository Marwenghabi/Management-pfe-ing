import { t } from "../i18n";

// Les titres sont traduits à chaque appel (la langue peut changer)
export default function() {
  return [
    {
      title: t("nav.dashboard"),
      to: "/Dashboard",
      htmlBefore: '<i class="material-icons">dashboard</i>'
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
