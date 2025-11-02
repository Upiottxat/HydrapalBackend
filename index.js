import express from 'express';  

const PORT=process.env.PORT || 4040;
const app = express();


app.use(express.json());


app.get('/', (req, res) => {
  res.send('Hydrapal Backend is running');
});



app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
