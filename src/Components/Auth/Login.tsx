import React, { useState } from "react";
import {
  Card,
  Field,
  Input,
  Button,
  Text,
  Link,
} from "@fluentui/react-components";
import { supabase } from "../../supabase-client";
import type { Session } from "@supabase/supabase-js";
import { useStyles } from "../AddCustomer";

interface LoginFormProps {
  onAuthSuccess: (session: Session | null) => void;
}

type AuthMethod = "email" | "phone";

export default function LoginForm({ onAuthSuccess }: LoginFormProps) {
  const styles = useStyles();
  const [authMethod, setAuthMethod] = useState<AuthMethod>("email");
  const [isSignUp, setIsSignUp] = useState(false);

  // Email states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Phone states
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (isSignUp) {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setMessage(`Error: ${error.message}`);
      } else if (data.user && data.session === null) {
        setMessage("Sign up successful! Check your email for verification.");
      } else {
        setMessage("Sign up successful!");
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setMessage(`Error: ${error.message}`);
      } else {
        onAuthSuccess(data.session);
        setMessage("Successfully signed in!");
      }
    }
    setLoading(false);
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    if (!otpSent) {
      debugger
      // Step 1: Send OTP to the phone number
      const { error } = await supabase.auth.signInWithOtp({
        phone: phone,
      });

      if (error) {
        setMessage(`Error: ${error.message}`);
      } else {
        setOtpSent(true);
        setMessage("OTP sent! Please check your phone.");
      }
    } else {
      // Step 2: Verify the OTP code entered by the user
      const { data, error } = await supabase.auth.verifyOtp({
        phone: phone,
        token: otp,
        type: "sms",
      });

      if (error) {
        setMessage(`Error: ${error.message}`);
      } else {
        onAuthSuccess(data.session);
        setMessage("Successfully signed in!");
      }
    }
    setLoading(false);
  };

  const resetForm = () => {
    setMessage("");
    setOtpSent(false);
    setOtp("");
  };

  return (
    <div className={styles.formCenter}>
      <Card style={{ width: "400px", padding: "24px", gap: "16px" }}>
        <Text as="h1" font="numeric" size={600} weight="semibold">
          {authMethod === "email"
            ? isSignUp
              ? "Create an Account"
              : "Sign In"
            : "Sign In with Phone"}
        </Text>

        {/* Switch between Email and Phone Auth */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
          <Link
            onClick={() => {
              setAuthMethod("email");
              resetForm();
            }}
            style={{ fontWeight: authMethod === "email" ? "bold" : "normal" }}
          >
            Use Email
          </Link>
          <Text>|</Text>
          <Link
            onClick={() => {
              setAuthMethod("phone");
              resetForm();
            }}
            style={{ fontWeight: authMethod === "phone" ? "bold" : "normal" }}
          >
            Use Phone
          </Link>
        </div>

        {authMethod === "email" ? (
          /* Email Form Flow */
          <form
            onSubmit={handleEmailSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <Field label="Email Address" required>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Field>

            <Field label="Password" required>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Field>

            <Button appearance="primary" type="submit" disabled={loading}>
              {loading ? "Processing..." : isSignUp ? "Sign Up" : "Sign In"}
            </Button>
          </form>
        ) : (
          /* Phone Form Flow */
          <form
            onSubmit={handlePhoneSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <Field
              label="Phone Number"
              required
              validationMessage="Include country code (e.g. +1234567890)"
            >
              <Input
                type="tel"
                placeholder="+1234567890"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={otpSent || loading}
                required
              />
            </Field>

            {otpSent && (
              <Field label="Verification Code (OTP)" required>
                <Input
                  type="text"
                  placeholder="6-digit code"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  required
                />
              </Field>
            )}

            <Button appearance="primary" type="submit" disabled={loading}>
              {loading
                ? "Processing..."
                : !otpSent
                  ? "Send Verification Code"
                  : "Verify & Sign In"}
            </Button>

            {otpSent && (
              <Link
                style={{ textAlign: "center", fontSize: "12px" }}
                onClick={() => {
                  setOtpSent(false);
                  setOtp("");
                }}
              >
                Change Phone Number
              </Link>
            )}
          </form>
        )}

        {message && (
          <Text
            style={{
              marginTop: "10px",
              color: message.startsWith("Error") ? "#d13438" : "#107c41",
            }}
          >
            {message}
          </Text>
        )}

        {/* Toggle Sign Up / Sign In link only visible for Email Method */}
        {authMethod === "email" && (
          <div style={{ textAlign: "center", marginTop: "12px" }}>
            <Text>
              {isSignUp
                ? "Already have an account? "
                : "Don't have an account? "}
              <Link
                onClick={() => {
                  setIsSignUp(!isSignUp);
                  setMessage("");
                }}
              >
                {isSignUp ? "Sign In" : "Sign Up"}
              </Link>
            </Text>
          </div>
        )}
      </Card>
    </div>
  );
}
