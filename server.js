const express = require("express");
const Stripe = require("stripe");
require("dotenv").config();

const app = express();
app.use(express.json());

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/create-payment-intent", async (req, res) => {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: 1000,
      currency: "usd"
    });

    res.send({
      clientSecret: paymentIntent.client_secret
    });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

app.post("/quiz", (req, res) => {
  const { hours, skills, preference } = req.body;

  let result = {};

  if (skills === "writing") {
    result = {
      hustle: "Freelance Writing",
      reason: "Your writing skill is in demand and easy to monetize online",
      steps: [
        "Create 2–3 writing samples",
        "Sign up on Fiverr or Upwork",
        "Apply to beginner gigs daily"
      ]
    };
  } else if (skills === "design") {
    result = {
      hustle: "Print-on-Demand",
      reason: "Design skills work perfectly for selling products online",
      steps: [
        "Create designs using Canva",
        "Upload to Printify or Redbubble",
        "Promote on TikTok or Pinterest"
      ]
    };
  } else if (skills === "people" && preference === "local") {
    result = {
      hustle: "Local Services",
      reason: "You enjoy working with people and can earn quickly locally",
      steps: [
        "Offer services like dog walking or cleaning",
        "Post on Facebook Marketplace",
        "Get your first 3 paying clients"
      ]
    };
  } else if (hours <= 5) {
    result = {
      hustle: "Digital Products",
      reason: "Low time commitment with potential passive income",
      steps: [
        "Create a simple guide or template",
        "Sell on Gumroad or Etsy",
        "Promote on social media"
      ]
    };
  } else {
    result = {
      hustle: "General Freelancing",
      reason: "Flexible and scalable with your available time",
      steps: [
        "Pick a skill to offer",
        "Create a simple profile",
        "Start with small gigs and build reviews"
      ]
    };
  }

  res.send(result);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port " + PORT));