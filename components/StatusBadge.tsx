interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusConfig = (status: string) => {
    const statusMap: Record<
      string,
      { bg: string; text: string; icon: string; label: string }
    > = {
      pending: {
        bg: "bg-yellow-100",
        text: "text-yellow-800",
        icon: "⏳",
        label: "Menunggu",
      },
      processing: {
        bg: "bg-blue-100",
        text: "text-blue-800",
        icon: "⚙️",
        label: "Diproses",
      },
      resolved: {
        bg: "bg-green-100",
        text: "text-green-800",
        icon: "✅",
        label: "Selesai",
      },
      rejected: {
        bg: "bg-red-100",
        text: "text-red-800",
        icon: "❌",
        label: "Ditolak",
      },
    };

    return statusMap[status.toLowerCase()] || statusMap["pending"];
  };

  const config = getStatusConfig(status);

  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium ${config.bg} ${config.text}`}
    >
      <span>{config.icon}</span>
      {config.label}
    </span>
  );
}
