import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import "../styles/SignIn.css";

function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
  } = useForm();
  const handleSignup = (data) => {
    console.log(data);
  };
  useEffect(() => {
    const fetchUsers = async () => {
      console.log("Fetching users in Signup...");
      const response = await fetch("http://localhost:7071/users");
      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }
      return response.json();
    };
    fetchUsers()
      .then((users) => {})
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);
  return (
    <div className="signin-section">
      <h2>Sign Up</h2>
      <form className="signin-form" onSubmit={handleSubmit(handleSignup)}>
        <input
          type="email"
          placeholder="Email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email address",
            },
          })}
        />
        {errors.email && (
          <p className="error-message">{errors.email.message}</p>
        )}
        <input
          type="password"
          placeholder="Password"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />
        {errors.password && (
          <p className="error-message">{errors.password.message}</p>
        )}
        <button type="submit" disabled={!isValid || isSubmitting}>
          {isSubmitting ? "Signing In..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}

export default SignUp;
