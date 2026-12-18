import React from "react";
import { BrowserRouter as Router, Route, Redirect } from "react-router-dom";
import routes from "./routes";
import { getToken, getUser } from "./api";
import { onLangChange, getLang } from "./i18n";
import "./theme";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/shards-dashboards.1.1.0.min.css";
import "./styles/theme.css";

const ROLE = "fournisseur";
document.documentElement.setAttribute("data-role", ROLE);
const isAuthenticated = () => !!getToken() && (getUser() || {}).role === ROLE;

// Le routeur est recréé (key) quand la langue change : tous les textes sont relus
class App extends React.Component {
  state = { lang: getLang() };

  componentDidMount() {
    this.off = onLangChange(lang => this.setState({ lang }));
  }

  componentWillUnmount() {
    this.off && this.off();
  }

  render() {
    return (
      <Router key={this.state.lang}>
        <div>
          {routes.map((route, index) => {
            const isPublic = route.path === "/login";
            return (
              <Route
                key={index}
                path={route.path}
                exact={route.exact}
                component={props =>
                  !isPublic && !isAuthenticated() ? (
                    <Redirect to="/login" />
                  ) : (
                    <route.layout {...props}>
                      <route.component {...props} />
                    </route.layout>
                  )
                }
              />
            );
          })}
        </div>
      </Router>
    );
  }
}

export default App;
