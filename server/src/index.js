import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRoutes from './routes/health.js';
import attendanceRoutes from './routes/attendance.js';
import correctionsRoutes from './routes/corrections.js';
import payPeriodsRoutes from './routes/payPeriods.js';
import payrollRoutes from './routes/payroll.js';
import reportsRoutes from './routes/reports.js';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/attendance/report', reportsRoutes);
app.use('/api/attendance/payroll-summary', payrollRoutes); // mount specific before generic
app.use('/api/attendance', attendanceRoutes);
app.use('/api/corrections', correctionsRoutes);
app.use('/api/pay-periods', payPeriodsRoutes);
app.use('/api/auth', authRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
