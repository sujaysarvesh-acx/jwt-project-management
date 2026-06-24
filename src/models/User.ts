export interface User {
  employeeId: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: "ADMIN" | "MANAGER" | "EMPLOYEE";
}