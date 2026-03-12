export type Employee = {
  id: string;
  name: string;
  role: 'Employee' | 'HR' | 'Supervisor' | 'Mayor';
  department: string;
  avatar: string;
  email: string;
  personalEmail?: string;
  mobile?: string;
  emergencyContact?: string;
  emergencyPhone?: string;
};

export type LeaveCredit = {
  type: string;
  balance: number;
  total: number;
};

export type LeaveRequest = {
  id: string;
  employeeId: string;
  employeeName: string;
  type: string;
  startDate: string;
  endDate: string;
  status: 'Pending' | 'Approved' | 'Denied';
  reason: string;
  approvedDate?: string;
};

export type AttendanceLog = {
  id: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: 'On Time' | 'Late' | 'Absent';
};

export const currentUser: Employee = {
  id: 'MAYOR-01',
  name: 'Hon. Roberto Rodriguez',
  role: 'Mayor',
  department: 'Office of the Mayor',
  avatar: 'https://picsum.photos/seed/mayor/200/200',
  email: 'mayor.rodriguez@lgu-city.gov.ph',
  personalEmail: 'rodriguez.private@email.com',
  mobile: '+63 911 222 3333',
  emergencyContact: 'First Lady Rodriguez',
  emergencyPhone: '+63 911 444 5555',
};

export const mockLeaveCredits: LeaveCredit[] = [
  { type: 'Vacation Leave', balance: 12.5, total: 15 },
  { type: 'Sick Leave', balance: 8, total: 15 },
  { type: 'Wellness Leave', balance: 5, total: 5 },
  { type: 'Force Leave', balance: 5, total: 5 },
  { type: 'Special Privilege', balance: 3, total: 3 },
];

export const mockLeaveRequests: LeaveRequest[] = [
  {
    id: 'LR001',
    employeeId: 'EMP001',
    employeeName: 'Maria Santos',
    type: 'Vacation Leave',
    startDate: '2024-05-10',
    endDate: '2024-05-12',
    status: 'Approved',
    reason: 'Family gathering',
    approvedDate: '2024-05-08',
  },
  {
    id: 'LR002',
    employeeId: 'EMP001',
    employeeName: 'Maria Santos',
    type: 'Sick Leave',
    startDate: '2024-05-20',
    endDate: '2024-05-20',
    status: 'Pending',
    reason: 'Medical checkup',
  },
];

export const mockAttendance: AttendanceLog[] = [
  { id: 'A001', date: '2024-05-01', checkIn: '07:55 AM', checkOut: '05:05 PM', status: 'On Time' },
  { id: 'A002', date: '2024-05-02', checkIn: '08:15 AM', checkOut: '05:00 PM', status: 'Late' },
  { id: 'A003', date: '2024-05-03', checkIn: '07:50 AM', checkOut: '05:10 PM', status: 'On Time' },
  { id: 'A004', date: '2024-05-04', checkIn: '07:58 AM', checkOut: '05:02 PM', status: 'On Time' },
  { id: 'A005', date: '2024-05-05', checkIn: '08:02 AM', checkOut: '05:00 PM', status: 'On Time' },
];

export const pendingApprovals: LeaveRequest[] = [
  {
    id: 'LR003',
    employeeId: 'EMP005',
    employeeName: 'Juan Dela Cruz',
    type: 'Vacation Leave',
    startDate: '2024-06-01',
    endDate: '2024-06-05',
    status: 'Pending',
    reason: 'Vacation trip',
  },
  {
    id: 'LR004',
    employeeId: 'EMP009',
    employeeName: 'Elena Reyes',
    type: 'Sick Leave',
    startDate: '2024-06-10',
    endDate: '2024-06-11',
    status: 'Pending',
    reason: 'Recovery',
  },
];

export const hrStats = {
  totalEmployees: 142,
  activeNow: 118,
  pendingLeaves: 14,
  lateToday: 5,
};
