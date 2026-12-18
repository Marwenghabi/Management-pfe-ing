import React, { Component } from "react";
import { Grid } from "react-bootstrap";
import { t } from "../../i18n";

class Footer extends Component {
  render() {
    return (
      <footer className="footer">
        <Grid fluid>
          <p className="copyright pull-right">
            &copy; {new Date().getFullYear()}{" "}
            <a href="http://www.3almadmoon.info" target="_blank" rel="noopener noreferrer">
              3almadmoon
            </a>
            {t("footer.site")}
          </p>
        </Grid>
      </footer>
    );
  }
}

export default Footer;
