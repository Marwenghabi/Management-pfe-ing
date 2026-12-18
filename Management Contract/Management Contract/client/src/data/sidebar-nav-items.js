export default function() {
  return [
    {
      title: "Template",
      to: "/Template",
      htmlBefore: '<i class="material-icons">home</i>',
      htmlAfter: ""
    },
    {
      title: "New contract",
      htmlBefore: '<i class="material-icons">note_add</i>',
      to: "/initialiseContract"
    },
    {
      title: "Contract Manager ",
      htmlBefore: '<i class="material-icons">vertical_split</i>',
      to: "/ManagerContract"
    }, 
    {
      title: "Dispute Contract",
      htmlBefore: '<i class="material-icons">note_add</i>',
      to: "/Dispute",
      
     
    },
    {
      title: " Contract history",
      htmlBefore: '<i class="material-icons">table_chart</i>',
      to: "/Historie"
    },
    {
      title: "Notification",
      htmlBefore: '<i class="material-icons">notification_important</i>',
      to: "/Notification",
    },
    {
      title: "Settings",
       htmlBefore: '<i class="material-icons">settings</i>',
      to: "/Settings",
    },
    
  ];
}
