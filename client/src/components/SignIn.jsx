import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "./TextInput";
import Button from "./Button";
import { UserSignIn } from "../api";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/reducers/userSlice";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const HeaderGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Title = styled.h2`
  font-size: 26px;
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  margin: 0;
  letter-spacing: -0.4px;
`;

const Span = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 0;
`;

const Form = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const SignIn = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const validateInputs = () => {
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address");
      return false;
    }

    return true;
  };

  const handelSignIn = async () => {
    setLoading(true);
    setButtonDisabled(true);

    if (validateInputs()) {
      try {
        const res = await UserSignIn({ email: email.trim().toLowerCase(), password });
        dispatch(loginSuccess(res.data));
        toast.success("Login Successful");
        navigate("/");
      } catch (err) {
        console.error("Signin error:", err);
        if (err.response?.data?.message) {
          toast.error(err.response.data.message);
        } else if (err.response?.status === 404) {
          toast.error("User not found. Please check your email or sign up.");
        } else if (err.response?.status === 403) {
          toast.error("Incorrect password. Please try again.");
        } else if (err.response?.status >= 500) {
          toast.error("Server error. Please try again later.");
        } else {
          toast.error("An error occurred during login. Please try again.");
        }
      }
    }

    setLoading(false);
    setButtonDisabled(false);
  };

  return (
    <Container className="animate-fade-in">
      <HeaderGroup>
        <Title>Welcome Back 👋</Title>
        <Span>Sign in to access your workout statistics and nutrition goals</Span>
      </HeaderGroup>

      <Form>
        <TextInput
          label="Email Address"
          placeholder="Enter your email address"
          value={email}
          handelChange={(e) => setEmail(e.target.value)}
        />
        <TextInput
          label="Password"
          placeholder="Enter your password"
          password
          value={password}
          handelChange={(e) => setPassword(e.target.value)}
        />
        <Button
          text="Sign In"
          onClick={handelSignIn}
          isLoading={loading}
          isDisabled={buttonDisabled}
        />
      </Form>
    </Container>
  );
};

export default SignIn;
