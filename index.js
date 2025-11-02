import express from 'express';  


//routes import
import userRoutes from './routes/user.routes.js';

const PORT=process.env.PORT || 4040;
const app = express();


app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//routes 

app.use("/api/user", userRoutes);

app.get('/', (req, res) => {
  res.send('Hydrapal Backend is running');
});



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
