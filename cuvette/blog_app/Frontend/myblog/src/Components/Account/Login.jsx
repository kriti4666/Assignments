import React from "react";
import {
  Box,
  Button,
  TextField,
  styled,
  Typography
} from "@mui/material";
import { useState } from "react";
import { API } from "../Services/api";

const Component = styled(Box)`
  width: 400px;
  // height: 70vh;
  margin: auto;
  padding: 25px;
  margin-top: 100px;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
    rgba(0, 0, 0, 0.3) 0px 30px 60px -30px,
    rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
`;

const Image = styled("img")({
  width: 230,
  display: "flex",
  margin: "auto",
  marginBottom: "-40px",
  marginTop: "-20px",
});

const Wraper = styled(Box)`
  padding: 0px 15px;
  display: flex;
  flex: 1;
  overflow: auto;
  flex-direction: column;
  & > div,
  & > button,
  & > p {
    margin-top: 20px;
  }
`;
const LoginButton = styled(Button)`
  text-transform: none;
  background: #9ed5cb;
  color: #445045;
  font-weight: bold;
  height: 48px;
  border-radius: 2px;
`;

const SignupButton = styled(Button)`
  text-transform: none;
  background: #fff;
  color: #2874f0;
  height: 48px;
  border-radius: 2px;
  box-shadow: 0 2px 4px 0 rgb(0 0 0 / 20%);
`;

const Text = styled(Typography)`
  color: #878787;
  font-size: 12px;
`;

const signUpInitValue = {
  name: "",
  email: "",
  password: "",
};

const Login = () => {
  const [account, setAccount] = useState("Login");
  const [signup, setSignup] = useState(signUpInitValue);

  const toggleAccount = () => {
    account === "Login" ? setAccount("Signup") : setAccount("Login");
  };

  const handelChange = (e) => {
    const { name, value } = e.target;
    setSignup({ ...signup, [name]: value });
  };
  //   console.log(signup.name)
  const sigupUser = async() => {
    const res = API.userSignup(signup)
  }

  return (
    <div>
      <Component>
        <Image
          src="https://cdn.logojoy.com/wp-content/uploads/2018/05/30164225/572.png"
          alt="login"
        />
        {account === "Login" ? (
          <Wraper>
            <TextField variant="standard" label="Enter Email" name="email" />
            <TextField
              variant="standard"
              label="Enter Password"
              name="password"
            />
            <LoginButton variant="contained">Login</LoginButton>
            <Text style={{ textAlign: "center" }}>OR</Text>
            <SignupButton onClick={toggleAccount}>
              Create an account
            </SignupButton>
          </Wraper>
        ) : (
          <Wraper>
            <TextField
              variant="standard"
              onChange={handelChange}
              label="Enter Name"
              name="name"
            />
            <TextField
              variant="standard"
              onChange={handelChange}
              label="Enter Email"
              name="email"
            />
            <TextField
              variant="standard"
              label="Enter Password"
              name="password"
              onChange={handelChange}
            />
            <LoginButton variant="contained" onClick={sigupUser}>Signup</LoginButton>
            <Text style={{ textAlign: "center" }}>OR</Text>
            <SignupButton onClick={toggleAccount}>
              Already have an account
            </SignupButton>
          </Wraper>
        )}
      </Component>
    </div>
  );
};

export default Login;
