import React, { Component } from "react";
import { Grid } from "react-bootstrap";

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
            , official site 3almadmoon
          </p>
        </Grid>
      </footer>
    );
  }
}

export default Footer;
