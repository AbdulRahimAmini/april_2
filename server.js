
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// Schema
const UserSchema = new mongoose.Schema({
  username: String,
  password: String
});

const DataSchema = new mongoose.Schema({
  title: String,
  amount: Number,
  date: String
});

const User = mongoose.model('User', UserSchema);
const Data = mongoose.model('Data', DataSchema);

// Routes
app.post('/api/register', async (req,res)=>{
  const user = new User(req.body);
  await user.save();
  res.json({status:'user saved'});
});

app.post('/api/data', async (req,res)=>{
  const data = new Data(req.body);
  await data.save();
  res.json({status:'data saved'});
});

app.get('/api/data', async (req,res)=>{
  const data = await Data.find();
  res.json(data);
});

app.listen(PORT, ()=>console.log("Server running on "+PORT));
