import * as XLSX from 'xlsx';
import type { AttendanceData } from '@/components/attendance-view-modal';

export function exportAttendanceToExcel(data: AttendanceData) {
  // Prepare worksheet data
  const worksheetData = [
    // Header row with ALL columns
    [
      "No", 
      "Course Name", 
      "Module Name", 
      "Delivery Type", 
      "Full Name", 
      "Email", 
      "Phone Number", 
      "Group", 
      "Attendance Status"
    ]
  ];

  data.students.forEach((student, index) => {
    worksheetData.push([
      `${index + 1}`,           // No
      `${data.name}`,          // Course Name
      `${data.moduleLevel}`,   // Module Name
      `${data.deliveryType}`,  // Delivery Type
      `${student.fullName}`,   // Full Name
      `${student.email}`,      // Email
      `${student.phoneNumber}`,// Phone Number
      `${student.group}`,      // Group
      `${student.attendanceStatus.toUpperCase()}` // Attendance Status
    ]);
  });

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(worksheetData);

  // Set column widths
  const wscols = [
    { wch: 5 },   // No
    { wch: 25 },  // Course Name
    { wch: 25 },  // Module Name
    { wch: 15 },  // Delivery Type
    { wch: 25 },  // Full Name
    { wch: 35 },  // Email
    { wch: 15 },  // Phone Number
    { wch: 12 },  // Group
    { wch: 15 },  // Attendance Status
  ];
  ws['!cols'] = wscols;

  // Add workbook properties
  wb.Props = {
    Title: `Attendance_${data.name.replace(/\s+/g, '_')}_${data.date}`,
    Author: "Attendance System",
    CreatedDate: new Date(),
  };

  // Add worksheet to workbook
  XLSX.utils.book_append_sheet(wb, ws, "Attendance");

  // Generate filename
  const fileName = `attendance_${data.name.replace(/\s+/g, '_')}_${data.date}.xlsx`;

  // Save file
  XLSX.writeFile(wb, fileName);
}