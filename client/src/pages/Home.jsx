import { Button, Container, Title, Text, SimpleGrid, Card, Badge, Group } from "@mantine/core";
import { Link } from "react-router-dom";

export default function Home() {
  const user = localStorage.getItem("user");

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "80px 16px",
        background: "linear-gradient(180deg, #030712 0%, #0f172a 55%, #08101e 100%)",
        color: "#edf2ff",
        fontFamily: "system-ui, sans-serif"
      }}
    >
      <Container size="lg">
        {/* Main Hero Section: Splitting text and the right card */}
        <SimpleGrid 
          cols={{ base: 1, md: 2 }} 
          spacing={40} 
          style={{ marginBottom: 60, alignItems: "center" }}
        >
          {/* Left Side: Headline and CTA buttons */}
          <div>
            <Badge 
              size="lg" 
              radius="xl" 
              variant="filled" 
              style={{ background: "#22c55e", color: "#fff", fontWeight: 600 }}
            >
              Hackathon Ready
            </Badge>

            <Title
              order={1}
              style={{
                fontSize: "clamp(32px, 5vw, 56px)", // Responsive text size
                lineHeight: 1.1,
                margin: "24px 0",
                background: "linear-gradient(90deg, #22c55e, #38bdf8)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontWeight: 800,
              }}
            >
              Turn surplus food into community impact.
            </Title>

            <Text size="lg" style={{ color: "#94a3b8", maxWidth: 560, marginBottom: 32, lineHeight: 1.6 }}>
              Join the most polished food donation experience for donors, volunteers, and organizers. 
              A modern platform designed to reduce waste, deliver faster, and inspire the community.
            </Text>

            <Group gap="md">
              <Button
                component={Link}
                to={user ? "/dashboard" : "/login"}
                size="lg"
                radius="xl"
                style={{
                  background: "linear-gradient(90deg, #22c55e, #16a34a)",
                  border: 0,
                  padding: "0 32px",
                  boxShadow: "0 4px 14px rgba(34, 197, 94, 0.3)"
                }}
              >
                {user ? "View Dashboard" : "Get Started"}
              </Button>

              <Button
                component={Link}
                to="/login"
                variant="outline"
                size="lg"
                radius="xl"
                style={{ borderColor: "rgba(255,255,255,0.2)", color: "#f8fafc" }}
              >
                Volunteer Sign In
              </Button>
            </Group>
          </div>

          {/* Right Side: Feature card highlighting app capabilities */}
          <Card
            shadow="xl"
            radius="lg"
            p="xl"
            style={{ 
              background: "rgba(15, 23, 42, 0.6)", 
              backdropFilter: "blur(8px)", // Gives a sleek modern glass effect
              border: "1px solid rgba(255, 255, 255, 0.08)", 
            }}
          >
            <Text size="xs" style={{ color: "#38bdf8", letterSpacing: "1px", fontWeight: 700 }} mb="xs">
              INSTANT IMPACT
            </Text>
            <Title order={3} size="h3" style={{ color: "#fff", marginBottom: 24, fontWeight: 700 }}>
              Launch in seconds with a sleek workflow built for teams.
            </Title>

            <SimpleGrid cols={1} spacing="md">
              <Group justify="space-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: 12 }}>
                <Text size="sm" style={{ color: "#cbd5e1" }}>Match donors with hungry communities</Text>
                <Badge color="lime" variant="light">Live</Badge>
              </Group>
              <Group justify="space-between" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: 12 }}>
                <Text size="sm" style={{ color: "#cbd5e1" }}>Volunteer dispatch with clear routes</Text>
                <Badge color="cyan" variant="light">Smart</Badge>
              </Group>
              <Group justify="space-between" style={{ paddingBottom: 4 }}>
                <Text size="sm" style={{ color: "#cbd5e1" }}>Track donations on a responsive map</Text>
                <Badge color="violet" variant="light">Visual</Badge>
              </Group>
            </SimpleGrid>
          </Card>
        </SimpleGrid>

        {/* Bottom Section: 3-column feature cards */}
        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg"> 
          <Card shadow="md" radius="md" p="xl" style={{ background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(255, 255, 255, 0.05)" }}>
            <Text style={{ color: "#22c55e", fontWeight: 600 }} size="xs" mb="xs">MISSION</Text>
            <Text size="md" style={{ fontWeight: 600, color: "#f8fafc" }}>Reduce food waste with every donation.</Text>
          </Card>

          <Card shadow="md" radius="md" p="xl" style={{ background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(255, 255, 255, 0.05)" }}>
            <Text style={{ color: "#38bdf8", fontWeight: 600 }} size="xs" mb="xs">TRUST</Text>
            <Text size="md" style={{ fontWeight: 600, color: "#f8fafc" }}>Secure, transparent logistics for sponsors.</Text>
          </Card>

          <Card shadow="md" radius="md" p="xl" style={{ background: "rgba(30, 41, 59, 0.5)", border: "1px solid rgba(255, 255, 255, 0.05)" }}>
            <Text style={{ color: "#a855f7", fontWeight: 600 }} size="xs" mb="xs">SCALE</Text>
            <Text size="md" style={{ fontWeight: 600, color: "#f8fafc" }}>Scale rapidly across cities with a unified dashboard.</Text>
          </Card>
        </SimpleGrid>
      </Container>
    </div>
  );
}