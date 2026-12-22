
export default function CaseStatusTabs({
  statuses = [],
  selectedStatus,
  onChange,
  cases = [],
}) {
  const getStatusValue = (status) => {
    if (typeof status === "string") return status;
    return status.value ?? status.label ?? status.name ?? "";
  };

  const tabs = [
    { label: "All Cases", value: "ALL" },
    ...statuses.map((status) => ({
      label:
        typeof status === "string"
          ? status
          : status.label ?? status.name ?? status.value,
      value: getStatusValue(status),
    })),
  ];

  const getCount = (value) => {
    if (value === "ALL") return cases.length;

    return cases.filter(
      (item) =>
        String(item.status || "").toLowerCase() ===
        String(value).toLowerCase()
    ).length;
  };

  return (
    <div className="case-status-tabs">
      {tabs.map((tab) => (
        <button
          type="button"
          key={tab.value}
          className={
            selectedStatus === tab.value ? "active" : ""
          }
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
          <span>{getCount(tab.value)}</span>
        </button>
      ))}
    </div>
  );
}
