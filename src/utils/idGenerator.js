/**
 * Utility functions for generating Employee Login ID and Password
 */

/**
 * Extracts the initials from a company name (up to 2 characters).
 * E.g. "Odoo India" -> "OI", "Tech Corp" -> "TC"
 */
function getCompanyInitials(companyName) {
  if (!companyName) return 'XX';
  const words = companyName.trim().split(/\s+/);
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return companyName.substring(0, 2).toUpperCase();
}

/**
 * Extracts first two letters of first and last name.
 * E.g. "John Doe" -> "JODO"
 * If single name "John" -> "JOHN" (first 4 letters)
 */
function getNameInitials(name) {
  if (!name) return 'XXXX';
  const words = name.trim().split(/\s+/);
  if (words.length >= 2) {
    const first = words[0].substring(0, 2).padEnd(2, 'X').toUpperCase();
    const last = words[words.length - 1].substring(0, 2).padEnd(2, 'X').toUpperCase();
    return first + last;
  }
  return name.substring(0, 4).padEnd(4, 'X').toUpperCase();
}

/**
 * Generates the Employee ID based on the format:
 * [Company Initials][Name Initials][Year][Serial]
 */
export function generateEmployeeId(companyName, employeeName) {
  const companyInit = getCompanyInitials(companyName);
  const nameInit = getNameInitials(employeeName);
  const year = new Date().getFullYear();
  // Mock serial for now (e.g., 0001). When Supabase is connected, 
  // this should be fetched from the database based on the latest entry for the year.
  const serial = "0001"; 
  
  return `${companyInit}${nameInit}${year}${serial}`;
}

/**
 * Generates a random secure password for the first time
 */
export function generateRandomPassword(length = 12) {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
  let password = "";
  for (let i = 0, n = charset.length; i < length; ++i) {
    password += charset.charAt(Math.floor(Math.random() * n));
  }
  return password;
}
