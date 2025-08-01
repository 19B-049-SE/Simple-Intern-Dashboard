const mongoose = require('mongoose');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/intern-portal', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const users = [
  {
    username: 'intern1',
    password: 'password1',
    name: 'John Doe',
    referralCode: 'johndoe2025',
    donationsRaised: 1500,
    rewards: ['Basic Badge', 'Gold Star']
  },
  {
    username: 'intern2',
    password: 'password2',
    name: 'Jane Smith',
    referralCode: 'janesmith2025',
    donationsRaised: 2500,
    rewards: ['Basic Badge', 'Silver Star', 'Top Performer']
  },
  {
    username: 'intern3',
    password: 'password3',
    name: 'Bob Johnson',
    referralCode: 'bjohnson2025',
    donationsRaised: 800,
    rewards: ['Basic Badge']
  }
];

db.users.insertMany([
  {
    "username": "intern1",
    "password": "password1",
    "name": "John Doe",
    "referralCode": "johndoe2025",
    "donationsRaised": 1500,
    "rewards": ["Basic Badge", "Gold Star"]
  },
  {
    "username": "intern2",
    "password": "password2",
    "name": "Jane Smith",
    "referralCode": "janesmith2025",
    "donationsRaised": 2500,
    "rewards": ["Basic Badge", "Silver Star", "Top Performer"]
  }
])

User.deleteMany({})
  .then(() => User.insertMany(users))
  .then(() => {
    console.log('Database seeded successfully!');
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('Error seeding database:', err);
    mongoose.connection.close();
  });