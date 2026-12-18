import React from "react";
import loginImg from "./logo.png";
import "./style.scss";
import { Button } from "shards-react";
import { api, saveSession } from "../../api";

const ROLE = "fournisseur";
const HOME = "/ManagerContract";
const CAN_REGISTER = ROLE !== "legal";

class Login extends React.Component {
  state = { username: "", password: "", mode: "login", error: "", loading: false };

  onChange = e => this.setState({ [e.target.name]: e.target.value, error: "" });

  submit = async e => {
    e.preventDefault();
    const { username, password, mode } = this.state;
    if (!username || !password) return this.setState({ error: "Username and password are required" });
    this.setState({ loading: true, error: "" });
    try {
      const data = await api(mode === "login" ? "/auth/login" : "/auth/register", {
        method: "POST",
        body: mode === "login" ? { username, password } : { username, password, role: ROLE }
      });
      if (data.user.role !== ROLE) throw new Error("This account is not a " + ROLE + " account");
      saveSession(data);
      this.props.history.push(HOME);
    } catch (err) {
      this.setState({ error: err.message, loading: false });
    }
  };

  render() {
    const { username, password, mode, error, loading } = this.state;
    return (
      <form className="base-container" ref={this.props.containerRef} onSubmit={this.submit}>
        <div className="header">{mode === "login" ? "Login" : "Register"} Service provider</div>
        <div className="content">
          <div className="image">
            <img src={loginImg} alt="Management Contract logo" />
          </div>
          <div className="form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input id="username" type="text" name="username" placeholder="username" value={username} onChange={this.onChange} autoComplete="username" />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" name="password" placeholder="password" value={password} onChange={this.onChange} autoComplete="current-password" />
            </div>
            {error && <div className="text-danger" role="alert">{error}</div>}
          </div>
        </div>
        <div className="footer">
          <Button type="submit" className="btn-success" disabled={loading}>
            {loading ? "..." : mode === "login" ? "Login" : "Create account"}
          </Button>
          {CAN_REGISTER && (
            <Button type="button" theme="link" onClick={() => this.setState({ mode: mode === "login" ? "register" : "login", error: "" })}>
              {mode === "login" ? "No account? Register" : "Back to login"}
            </Button>
          )}
        </div>
      </form>
    );
  }
}
export default Login;
