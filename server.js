import express from 'express';
import plantRoutes from './routes/plantRoutes.js';

const app = express();
const PORT = 5000;

app.use(express.json());

// use routes
app.use('/api', plantRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});