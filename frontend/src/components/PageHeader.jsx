export default function PageHeader({ otsikko, kuvaus, children, ylateksti }) {
  return (
    <header className="page-header">
      <div>
        {ylateksti}
        <h1>{otsikko}</h1>
        {kuvaus && <p className="page-description">{kuvaus}</p>}
      </div>
      {children && <div className="page-header-actions">{children}</div>}
    </header>
  );
}
