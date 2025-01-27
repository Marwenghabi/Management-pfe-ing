import React from "react";
import loginImg from "./logo.png";
import "./style.scss";
import {Link} from 'react-router-dom';
//import {Redirect} from './node_modules/react-router-dom';
//import Dashboard from "./views/Dashboard";


 class Login extends React.Component {
  constructor(props) {
    super(props);
  }

   login() {
        //var username = document.getElementById("username").value;
        ///var password = document.getElementById("password").value;
    
        var M = "admin";
        var p = "admin";
        
        if (document.getElementById("username").value === M && document.getElementById("password").value === p) 
        {
           // return ( <Link    to="/Dashboard"></Link>);
           console.log("error"); 
        } 
        else 
        {
            console.log("error"); 
        }
       
    }

  render() {
    return (
      <div className="base-container" ref={this.props.containerRef}>
        <div className="header">Login</div>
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

          <button  onClick= {this.login} type="button" className="btn">
          
            Login
            
          </button>
        </div>
      </div>
    );
  }
}
 export default Login;
