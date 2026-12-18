import React from "react";
import loginImg from "./logo.png";
import "./style.scss";
import { Button } from "shards-react";
import { api, saveSession } from "../../api";
import { t, tm } from "../../i18n";

const ROLE = "fournisseur";
const HOME = "/ManagerContract";
const CAN_REGISTER = ROLE !== "legal";

class Login extends React.Component {
  state = { username: "", password: "", mode: "login", error: "", loading: false };

  onChange = e => this.setState({ [e.target.name]: e.target.value, error: "" });

  submit = async e => {
    e.preventDefault();
    const { username, password, mode } = this.state;
    if (!username || !password) return this.setState({ error: t("login.required") });
    this.setState({ loading: true, error: "" });
    try {
      const data = await api(mode === "login" ? "/auth/login" : "/auth/register", {
        method: "POST",
        body: mode === "login" ? { username, password } : { username, password, role: ROLE }
      });
      if (data.user.role !== ROLE) throw new Error(t("login.wrongRole", { role: t("role." + ROLE) }));
      saveSession(data);
      this.props.history.push(HOME);
    } catch (err) {
      this.setState({ error: err.message, loading: false });
    }
  };

  render() {
    const { username, password, mode, error, loading } = this.state;
    return (
      <form className="base-container" onSubmit={this.submit}>
        <div className="header">
          {mode === "login" ? t("login.title") : t("login.register")} - {t("role." + ROLE)}
        </div>
        <div className="content">
          <div className="image">
            <img src={loginImg} alt={t("login.logo")} />
          </div>
          <div className="form">
            <div className="form-group">
              <label htmlFor="username">{t("login.username")}</label>
              <input id="username" type="text" name="username" placeholder={t("login.usernamePh")} value={username} onChange={this.onChange} autoComplete="username" />
            </div>
            <div className="form-group">
              <label htmlFor="password">{t("login.password")}</label>
              <input id="password" type="password" name="password" placeholder={t("login.passwordPh")} value={password} onChange={this.onChange} autoComplete="current-password" />
            </div>
            {error && <div className="text-danger" role="alert">{error}</div>}
          </div>
        </div>
        <div className="footer">
          <Button type="submit" theme="success" disabled={loading}>
            {loading ? "..." : mode === "login" ? t("login.submit") : t("login.create")}
          </Button>
          {CAN_REGISTER && (
            <Button type="button" theme="link" onClick={() => this.setState({ mode: mode === "login" ? "register" : "login", error: "" })}>
              {mode === "login" ? t("login.noAccount") : t("login.back")}
            </Button>
          )}
        </div>
      </form>
    );
  }
}
export default Login;
