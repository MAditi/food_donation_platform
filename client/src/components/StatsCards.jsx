import { Card, SimpleGrid, Text, Title } from "@mantine/core";

export default function StatsCards({ donations }) {
  const total = donations.length;
  const high = donations.filter((d) => d.priority === "HIGH").length;
  const accepted = donations.filter((d) => d.status === "accepted").length;

  return (
    <SimpleGrid cols={3} mb="lg" breakpoints={[{ maxWidth: 900, cols: 1 }]}> 
      <Card shadow="md" radius="md" p="xl" style={{ background: "#0d1726", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
        <Text color="gray" size="sm" transform="uppercase" weight={700} mb="xs">
          Total Donations
        </Text>
        <Title order={2} style={{ color: "#fff" }}>
          {total}
        </Title>
      </Card>

      <Card shadow="md" radius="md" p="xl" style={{ background: "#0d1726", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
        <Text color="gray" size="sm" transform="uppercase" weight={700} mb="xs">
          High Priority
        </Text>
        <Title order={2} style={{ color: "#fff" }}>
          {high}
        </Title>
      </Card>

      <Card shadow="md" radius="md" p="xl" style={{ background: "#0d1726", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
        <Text color="gray" size="sm" transform="uppercase" weight={700} mb="xs">
          Accepted
        </Text>
        <Title order={2} style={{ color: "#fff" }}>
          {accepted}
        </Title>
      </Card>
    </SimpleGrid>
  );
}
