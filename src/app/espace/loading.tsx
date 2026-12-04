export default function Loading() {
  return (
    <div className="page-loading" role="status">
      <div className="page-loading__card">
        <span className="brand__mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <p>On dépoussière les bouteilles…</p>
        <span className="page-loading__track" aria-hidden="true" />
      </div>
    </div>
  );
}
