import { useState } from "react";
import axios from "axios";

export default function DonationForm() {
  const [form, setForm] = useState({
    foodName: "",
    quantity: "",
    location: "",
    priority: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/api/donations/add", form);

    alert("Donation Added!");
    setForm({ foodName: "", quantity: "", location: "", priority: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="foodName" placeholder="Food Name" onChange={handleChange} value={form.foodName} />
      <input name="quantity" placeholder="Quantity" onChange={handleChange} value={form.quantity} />
      <input name="location" placeholder="Location" onChange={handleChange} value={form.location} />
      <input name="priority" placeholder="Priority" onChange={handleChange} value={form.priority} />
      <button type="submit">Donate</button>
    </form>
  );
}