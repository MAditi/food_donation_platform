import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, TextInput, PasswordInput, Title, Text, Paper, Stack } from "@mantine/core";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = () => {
    if (!email || !password) return;

    localStorage.setItem("user", JSON.stringify({ email }));
    navigate("/dashboard");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        // Sleek, deep dark background gradient
        background: "linear-gradient(135deg, #090d16 0%, #0f172a 50%, #1e293b 100%)",
      }}
    >
      <Paper
        radius="lg"
        p="xl"
        withBorder
        style={{
          width: 420,
          maxWidth: "100%",
          background: "rgba(15, 23, 42, 0.65)", // Glassmorphism backdrop effect
          backdropFilter: "blur(12px)",
          borderColor: "rgba(255, 255, 255, 0.08)",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
        }}
      >
        {/* 'gap' controls the spacing between items inside the Stack */}
        <Stack gap="lg">
          <div>
            <Title order={2} ta="center" fw={700} mb="xs" style={{ color: "#f8fafc" }}>
              Welcome Back
            </Title>
            <Text size="sm" color="dimmed" ta="center">
              Sign in and manage live donations from donors and volunteers with ease.
            </Text>
          </div>

          <TextInput
            label="Email Address"
            placeholder="your@email.com"
            value={email}
            onChange={(event) => setEmail(event.currentTarget.value)}
            radius="md"
            size="md"
            required
          />

          <PasswordInput
            label="Password"
            placeholder="Your password"
            value={password}
            onChange={(event) => setPassword(event.currentTarget.value)}
            radius="md"
            size="md"
            required
          />

          <Button
            fullWidth
            radius="md"
            size="md"
            onClick={login}
            variant="gradient"
            gradient={{ from: 'green.5', to: 'green.7', deg: 90 }}
            style={{ marginTop: 8 }}
          >
            Continue
          </Button>

          <Text size="xs" color="dimmed" ta="center" style={{ lineHeight: 1.4 }}>
            💡 No real credentials required for the hackathon demo — just use any email and password.
          </Text>
        </Stack>
      </Paper>
    </div>
  );
}