import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { config } from './config/environment';
import connectDB from './config/database';
import { corsHandler } from './middleware/cors';
import { rateLimiter } from './middleware/rateLimiter';
import { errorHandler, notFound } from './middleware/errorHandler';
import indexRoutes from './routes';
import productRoutes from './routes/products';
import orderRoutes from './routes/orders';
import shopRoutes from './routes/shop';

const app = express();

connectDB();

app.use(helmet());
app.use(compression());
app.use(corsHandler);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(rateLimiter);

app.use('/api', indexRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/shop', shopRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = config.port;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${config.nodeEnv} mode`);
});

export default app;
