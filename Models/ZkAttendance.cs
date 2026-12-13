namespace HRv2.Models
{
    public class ZkAttendance
    {
        public long Id { get; set; }

        public int UserSn { get; set; }

        public string DeviceUserId { get; set; } = string.Empty;

        public DateTime RecordTime { get; set; }

        public string? Ip { get; set; }

        public DateTime CreatedAt { get; set; }
    }
}