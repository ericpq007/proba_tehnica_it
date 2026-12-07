import express from "express"
import mongoose, { mongo } from "mongoose";
import cors from "cors";


const app = express();
const PORT = 6969;

mongoose.connect("mongodb://localhost:27017/proba_tehnica")
  .then(() => console.log("Conectat la MongoDB!"))
  .catch((err) => console.log("Eroare la conectare:", err));

const userSchema = new mongoose.Schema({
	name: String,
	mail: String,
	phone: String,
	password: String
})

const userModel = mongoose.model("users", userSchema);

app.use(cors());
app.use(express.json());

//calea de reg
app.post("/register", async (req, res) => {
  const { name, mail, phone, password, confirmPassword } = req.body;

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Parolele nu coincid!" });
  }

  const existingUser = await userModel.findOne({ mail });
  if (existingUser) {
    return res.status(400).json({ message: "Există deja un cont cu acest email!" });
  }

  const newUser = await userModel.create({
    name,
    mail,
    phone,
    password
  });

  res.status(201).json({
    message: "Cont creat cu succes!",
    user: {
      name: newUser.name,
      mail: newUser.mail,
      phone: newUser.phone
    }
  });
});

//calea de login
app.post("/login", async (req, res) => {
  
	const user = await userModel.findOne({ mail: req.body.mail });

	if (!user || user.password !== req.body.password) {
    	return res.status(401).json({ message: "Mail sau parolă incorectă!" });
  	}

  	res.status(200).json({
    	message: "Te-ai conectat cu succes!",
    	user: {
      		name: user.name,
      		mail: user.mail
    	}	
  	});
});


app.listen(PORT, () => {
	console.log("ViataDeCaine - sv pornit" + PORT);
});