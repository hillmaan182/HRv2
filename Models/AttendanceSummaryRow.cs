namespace HRv2.Models
{
    public class AttendanceSummaryRow
    {
        public long Row { get; set; }
        public string EmployeeID { get; set; } = string.Empty;
        public string? EmployeeName { get; set; }
        public DateTime? ClockIn { get; set; }
        public DateTime? ClockOut { get; set; }
        public string TotalWork { get; set; } = "0:00";
        public string TotalOverwork { get; set; } = "0:00";
    }
}