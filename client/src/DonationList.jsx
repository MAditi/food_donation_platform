import { useEffect, useState } from "react";
import axios from "axios";

export default function DonationList() {
  const [donations, setDonations] = useState([]);
  const [volunteerNames, setVolunteerNames] = useState({});

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    const res = await axios.get("http://localhost:5000/api/donations");
    setDonations(res.data);
  };

  const handleVolunteerChange = (id, value) => {
    setVolunteerNames({
      ...volunteerNames,
      [id]: value,
    });
  };

  const acceptDonation = async (id) => {
    const volunteer = volunteerNames[id];

    if (!volunteer) {
      alert("Enter volunteer name first");
      return;
    }

    await axios.put(
      `http://localhost:5000/api/donations/accept/${id}`,
      {
        volunteer,
      }
    );

    fetchDonations();
  };

  return (
    <div>
      <h2>All Donations</h2>

      {donations.map((item) => (
        <div
          key={item._id}
          style={{
            border: "1px solid black",
            margin: 10,
            padding: 10,
          }}
        >
          <p>Food: {item.foodName}</p>
          <p>Quantity: {item.quantity}</p>
          <p>Location: {item.location}</p>
          <p>Priority: {item.priority}</p>

          <p>
            Status:{" "}
            {item.status || "Yet to be accepted"}
          </p>

          <p>
            Volunteer:{" "}
            {item.volunteer || "Not Assigned"}
          </p>

          <input
            type="text"
            placeholder="Enter volunteer name"
            value={volunteerNames[item._id] || ""}
            onChange={(e) =>
              handleVolunteerChange(
                item._id,
                e.target.value
              )
            }
          />

          <button
            onClick={() => acceptDonation(item._id)}
          >
            Accept Donation
          </button>
        </div>
      ))}
    </div>
  );
}