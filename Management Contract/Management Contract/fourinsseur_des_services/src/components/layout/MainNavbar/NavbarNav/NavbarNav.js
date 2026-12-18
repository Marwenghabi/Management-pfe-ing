import React from "react";
import { Nav } from "shards-react";

import Notifications from "./Notifications";
import PreferenceToggles from "../../../PreferenceToggles";
import UserActions from "./FournisseurActions";

export default () => (
  <Nav navbar className="border-left flex-row">
    <PreferenceToggles className="prefs--navbar" />
    <Notifications />
    <UserActions />
  </Nav>
);
