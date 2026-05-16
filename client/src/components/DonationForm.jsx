import { useState } from "react";
import axios from "axios";
import { Card, TextInput, Button, Text, Stack } from "@mantine/core";

export default function DonationForm({ refresh }) {
  const [form, setForm] = useState({
    foodName: "",
    quantity: "",
    location: "",
  });

  const submit = async () => {
    let priority = "LOW";

    if (Number(form.quantity) > 10) priority = "HIGH";
    else if (Number(form.quantity) >= 5) priority = "MEDIUM";

    await axios.post("http://localhost:5000/api/donations/add", {
      ...form,
      priority,
    });

    setForm({ foodName: "", quantity: "", location: "" });
    refresh();
  };

  return (
    <Card shadow="xl" radius="md" p="xl" style={{ background: "#0e1728", border: "1px solid rgba(148, 163, 184, 0.16)" }}>
      <Stack spacing="md">
        <Text size="lg" weight={700} style={{ color: "#f8fafc" }}>
          New Donation
        </Text>
        <Text color="gray" size="sm">
          Submit fresh food donations, mark priority, and notify volunteers instantly.
        </Text>

        <TextInput
          placeholder="Food Name"
          value={form.foodName}
          onChange={(event) => setForm({ ...form, foodName: event.currentTarget.value })}
          radius="md"
          size="md"
          styles={{ input: { background: "#09111f", color: "#edf2ff" } }}
        />

        <TextInput
          placeholder="Quantity"
          value={form.quantity}
          onChange={(event) => setForm({ ...form, quantity: event.currentTarget.value })}
          radius="md"
          size="md"
          styles={{ input: { background: "#09111f", color: "#edf2ff" } }}
        />

        <TextInput
          placeholder="Location"
          value={form.location}
          onChange={(event) => setForm({ ...form, location: event.currentTarget.value })}
          radius="md"
          size="md"
          styles={{ input: { background: "#09111f", color: "#edf2ff" } }}
        />

        <Button fullWidth radius="xl" size="md" style={{ background: "linear-gradient(90deg, #22c55e, #16a34a)" }} onClick={submit}>
          Add Donation
        </Button>
      </Stack>
    </Card>
  );
}
