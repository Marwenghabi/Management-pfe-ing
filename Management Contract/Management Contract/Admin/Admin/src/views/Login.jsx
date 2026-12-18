import React, { Component } from "react";
import { Redirect } from "react-router-dom";
import api from "../actions/api";
import { saveSession, isAdmin } from "../auth";
import { t, tm } from "../i18n";
import PreferenceToggles from "../components/PreferenceToggles";

class Login extends Component {
  state = { username: "", password: "", error: "", loading: false };

  onChange = e => this.setState({ [e.target.name]: e.target.value, error: "" });

  submit = async e => {
    e.preventDefault();
    const { username, password } = this.state;
    if (!username || !password) return this.setState({ error: t("login.required") });
    this.setState({ loading: true, error: "" });
    try {
      const { data } = await api.login(username, password);
      if (data.user.role !== "admin") throw new Error(t("login.notAdmin"));
      saveSession(data);
      this.props.history.push("/admin/dashboard");
    } catch (err) {
      const msg = err.response ? tm(err.response.data && err.response.data.message) || err.message : err.message;
      this.setState({ error: msg, loading: false });
    }
  };

  render() {
    if (isAdmin()) return <Redirect to="/admin/dashboard" />;
    const { username, password, error, loading } = this.state;
    return (
      <div className="auth-page">
        <PreferenceToggles className="prefs--floating" />
        <form className="auth-card" onSubmit={this.submit}>
          <h3 className="auth-title">{t("login.title")}</h3>
          <p className="text-muted text-center">{t("login.subtitle")}</p>
          <div className="form-group">
            <label htmlFor="username">{t("login.username")}</label>
            <input id="username" className="form-control" name="username" value={username} onChange={this.onChange} autoComplete="username" />
          </div>
          <div className="form-group">
            <label htmlFor="password">{t("login.password")}</label>
            <input id="password" className="form-control" type="password" name="password" value={password} onChange={this.onChange} autoComplete="current-password" />
          </div>
          {error && <div className="text-danger" role="alert" style={{ marginBottom: 12 }}>{error}</div>}
          <button type="submit" className="btn btn-fill btn-info btn-block" disabled={loading}>
            {loading ? "..." : t("login.submit")}
          </button>
        </form>
      </div>
    );
  }
}

export default Login;
