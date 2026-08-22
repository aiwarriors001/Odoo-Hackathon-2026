import { supabase } from '../config/supabase.js';
import { sendError } from '../utils/response.js';

export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 'Unauthorized - Missing or invalid token', 401);
    }

    const token = authHeader.split(' ')[1];
    
    // Verify the JWT token using Supabase Auth
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError || !user) {
      return sendError(res, `Unauthorized - ${authError?.message || 'Invalid user'}`, 401);
    }

    // Look up the user's role from the employees table
    const { data: employee, error: employeeError } = await supabase
      .from('employees')
      .select('id, is_hr_admin')
      .eq('id', user.id)
      .single();

    if (employeeError) {
      console.error("Error fetching employee record:", employeeError);
      // Fallback if employee record doesn't exist yet, although it should
      req.user = { id: user.id, role: 'EMPLOYEE' };
    } else {
      req.user = { id: employee.id, role: employee.is_hr_admin ? 'ADMIN' : 'EMPLOYEE' };
    }

    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error);
    return sendError(res, 'Internal Server Error during authentication', 500);
  }
};

export const requireRole = (role) => {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return sendError(res, 'Forbidden - Insufficient permissions', 403);
    }
    next();
  };
};
