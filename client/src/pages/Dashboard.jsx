import { useEffect, useState } from "react";
import axios from "axios";
import { Container, Title, Text, SimpleGrid, Paper, Group } from "@mantine/core";

import StatsCards from "../components/StatsCards";
import DonationForm from "../components/DonationForm";
import DonationList from "../components/DonationList";
import MapView from "../components/MapView";

export default function Dashboard() {
  const [donations, setDonations] = useState([]);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/donations");
    setDonations(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const user = localStorage.getItem("user");

  if (!user) {
    return (
      <Container ta="center" mt={100}>
        <Title>Access Denied 🚫</Title>
      </Container>
    );
  }

  return (
    <div style={{ padding: 24, background: "#07101f", minHeight: "100vh", color: "#f8fafc" }}>
      <Container size="xl">
        <Group position="apart" align="flex-end" style={{ gap: 16, marginBottom: 24 }}>
          <div>
            <Text color="lime" transform="uppercase" weight={700} size="sm" style={{ letterSpacing: 1.4 }}>
              Hackathon Dashboard
            </Text>
            <Title order={1} style={{ marginTop: 12, marginBottom: 10 }}>
              Donation operations made beautiful.
            </Title>
            <Text color="gray" size="md">
              Add donations, assign volunteers, and visualize impact with a polished, responsive interface.
            </Text>
          </div>
        </Group>

        <StatsCards donations={donations} />

        <SimpleGrid cols={2} spacing="lg" breakpoints={[{ maxWidth: 900, cols: 1 }]}> 
          <DonationForm refresh={fetchData} />
          <DonationList donations={donations} refresh={fetchData} />
        </SimpleGrid>

        <Paper shadow="xl" radius="md" p="md" style={{ marginTop: 24, overflow: "hidden", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
          <Title order={3} mb="sm" style={{ color: "#f8fafc" }}>
            Live donation map
          </Title>
          <MapView donations={donations} />
        </Paper>
      </Container>
    </div>
  );
}
