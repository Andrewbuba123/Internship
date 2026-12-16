export default function DashboardCard({
  title,
  subtitle,
  action,
  className,
  children,
}) {
  return (
    <section className={`dashboard-card${className ? ` ${className}` : ""}`}>
      <header className="dashboard-card__header">
        <div>
          <h2 className="dashboard-card__title">{title}</h2>
          {subtitle && <p className="dashboard-card__subtitle">{subtitle}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
