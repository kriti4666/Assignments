import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const formData = {
  email: "",
  password: "",
};

const Form = () => {
  const [data, setData] = useState(formData);
  const navigate = useNavigate();

  const handelChange = ({ target }) => {
    setData({ ...data, [target.name]: target.value });
  };

  console.log(data);

  

  const handelSubmit = () => {
    // logic
    if (data.email === "kriti@gmail.com" && data.password === "kriti@123") {
      const token = "12334";
      localStorage.setItem("token", token);
      alert("Login successful");
      navigate("/home");
    } else {
      alert("invalid credentials....Please try again!");
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token || token == "12334") {
      navigate("/home");
    }
  }, [navigate]);

  return (
    <div>
      <h1>Form</h1>
      <div>
        <label htmlFor="">Email</label>
        <input
          type="text"
          name="email"
          value={data.email}
          onChange={handelChange}
          placeholder="Enter email"
        />
        <br />
        <label htmlFor="">Password</label>
        <input
          type="text"
          name="password"
          value={data.password}
          onChange={handelChange}
          placeholder="Enter password"
        />
        <br />
        <button onClick={handelSubmit}>Submit</button>
      </div>
    </div>
  );
};

export default Form;
