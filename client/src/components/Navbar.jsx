import { Group, Button, Title, Text } from "@mantine/core";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = localStorage.getItem("user");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <Group
      justify="space-between"
      align="center"
      p="md"
      style={{
        background: "#020617",
        color: "white",
        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.22)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div>
        <Title order={2} c="white" style={{ marginBottom: 4 }}>
          Food Donation Platform
        </Title>
        <Text size="sm" color="gray">
          Hackathon edition with polished UX.
        </Text>
      </div>

      <Group spacing="xs">
        <Button component={Link} to="/" variant="subtle" color="gray">
          Home
        </Button>

        {!user ? (
          <Button component={Link} to="/login" variant="outline" color="lime">
            Login
          </Button>
        ) : (
          <>
            <Button component={Link} to="/dashboard" variant="outline" color="cyan">
              Dashboard
            </Button>
            <Button color="red" variant="outline" onClick={logout}>
              Logout
            </Button>
          </>
        )}
      </Group>
    </Group>
  );
}
