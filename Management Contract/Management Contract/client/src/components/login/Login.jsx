import React from "react";
import loginImg from "./logo.png";
import "./style.scss";
import {Link} from 'react-router-dom';
import {Button} from "shards-react";



 class Login extends React.Component {
  constructor(props) {
    super(props);
  }

   login() {
        
       
    }

  render() {
    return (
      <div className="base-container" ref={this.props.containerRef}>
        <div className="header">Login Customer</div>
        <div className="content">
          <div className="image">
            <img src={loginImg} />
          </div>
          <div className="form">
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input type="text" name="username" placeholder="username" />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input type="password" name="password" placeholder="password" />
            </div>
          </div>
        </div>
        <div className="footer">

          <Button  tag={Link} to="/Template" type="button" className="btn-success">
          
            Login
            
          </Button>
        </div>
      </div>
    );
  }
}
 export default Login;
