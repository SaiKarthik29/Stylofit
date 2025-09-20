// // === server.js ===
// const express = require('express');
// const mongoose = require('mongoose');
// const cors = require('cors');
// const bodyParser = require('body-parser');
// require('dotenv').config();

// const userRoutes = require('./routes/userRoutes');
// const orderRoutes = require('./routes/orderRoutes');
// const connectDB = require('./config/db');

// const app = express();
// connectDB();

// app.use(cors());
// app.use(bodyParser.json());

// app.use('/api/users', userRoutes);
// app.use('/api/orders', orderRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));


// // === config/db.js ===
// const mongoose = require('mongoose');

// const connectDB = async () => {
//   try {
//     await mongoose.connect(process.env.MONGO_URI, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true
//     });
//     console.log('MongoDB connected');
//   } catch (error) {
//     console.error('DB connection failed:', error.message);
//     process.exit(1);
//   }
// };

// module.exports = connectDB;


// // === models/User.js ===
// const mongoose = require('mongoose');

// const userSchema = new mongoose.Schema({
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
// });

// module.exports = mongoose.model('User', userSchema);


// // === models/Order.js ===
// const mongoose = require('mongoose');

// const orderSchema = new mongoose.Schema({
//   items: Array,
//   name: String,
//   address: String,
//   phone: String,
//   date: String,
// });

// module.exports = mongoose.model('Order', orderSchema);


// // === routes/userRoutes.js ===
// const express = require('express');
// const router = express.Router();
// const User = require('../models/User');

// router.post('/register', async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = new User({ email, password });
//     await user.save();
//     res.status(201).json({ message: 'User registered successfully' });
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// router.post('/login', async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user || user.password !== password) {
//       return res.status(401).json({ message: 'Invalid credentials' });
//     }
//     res.json({ message: 'Login successful', user });
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// module.exports = router;


// // === routes/orderRoutes.js ===
// const express = require('express');
// const router = express.Router();
// const Order = require('../models/Order');

// router.post('/', async (req, res) => {
//   try {
//     const newOrder = new Order(req.body);
//     await newOrder.save();
//     res.status(201).json({ message: 'Order placed' });
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// });

// router.get('/', async (req, res) => {
//   try {
//     const orders = await Order.find();
//     res.json(orders);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// module.exports = router;
