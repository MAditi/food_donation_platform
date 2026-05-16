import { Text, Button, Card, TextInput, Badge, Group } from "@mantine/core";
import { motion } from "framer-motion";
import axios from "axios";
import { useState } from "react";

export default function DonationList({ donations, refresh }) {
  const [vol, setVol] = useState({});

  const volunteers = ["Rahul", "Amit", "Sara", "John", "Priya"];

  const getAI = (d) => {
    return volunteers[d.quantity % volunteers.length];
  };

  const accept = async (id) => {
    await axios.put(`http://localhost:5000/api/donations/accept/${id}`, {
      volunteer: vol[id],
    });

    refresh();
  };

  return (
    <div>
      {donations.length === 0 && (
        <Card shadow="md" radius="md" p="xl" style={{ background: "#0f1729", border: "1px solid rgba(148, 163, 184, 0.14)" }}>
          <Text color="gray">No donations yet. Add one to see live updates and volunteer matches.</Text>
        </Card>
      )}

      {donations.map((d) => (
        <motion.div key={d._id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <Card shadow="md" radius="md" p="lg" mb="md" style={{ background: "#0f1729", border: "1px solid rgba(148, 163, 184, 0.14)" }}>
            <Group position="apart" align="flex-start" style={{ marginBottom: 12 }}>
              <div>
                <Text weight={700} size="lg" style={{ color: "#fff" }}>
                  {d.foodName}
                </Text>
                <Text size="sm" color="gray">
                  {d.quantity} items · {d.location}
                </Text>
              </div>
              <Badge
                color={
                  d.priority === "HIGH"
                    ? "red"
                    : d.priority === "MEDIUM"
                    ? "yellow"
                    : "green"
                }
                variant="filled"
              >
                {d.priority}
              </Badge>
            </Group>

            <Group position="apart" style={{ marginBottom: 16 }}>
              <Text color="dimmed">Status: {d.status || "Pending"}</Text>
              <Text color="dimmed">Volunteer: {d.volunteer || "Not Assigned"}</Text>
            </Group>

            <Text size="sm" color="cyan">
              Suggestion: {getAI(d)} can pick this up.
            </Text>

            <TextInput
              mt="md"
              placeholder="Type volunteer name"
              value={vol[d._id] || ""}
              onChange={(event) => setVol({ ...vol, [d._id]: event.currentTarget.value })}
              radius="md"
              size="sm"
              styles={{ input: { background: "#09101d", color: "#edf2ff" } }}
            />

            <Button mt="sm" fullWidth radius="xl" size="md" onClick={() => accept(d._id)}>
              Assign Volunteer
            </Button>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
