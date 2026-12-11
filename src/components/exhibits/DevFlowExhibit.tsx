export function DevFlowExhibit() {
  return (
    <div className="exhibit-panel">
      <div className="devflow-table-wrap" role="table" aria-label="Milestone requirement verification demo">
        <div className="devflow-row devflow-row--head" role="row">
          <span role="columnheader">Requirement</span>
          <span role="columnheader">Evidence</span>
          <span role="columnheader">State</span>
        </div>

        <div className="devflow-row" role="row">
          <span className="devflow-req" role="cell">
            Sign-in flow &amp; token issuance
          </span>
          <span className="devflow-ev" role="cell">
            GitHub commit · feat(auth): verify sign-in handler
          </span>
          <span className="devflow-state devflow-state--verified" role="cell">
            Evidence linked
          </span>
        </div>

        <div className="devflow-row" role="row">
          <span className="devflow-req" role="cell">
            Session revocation test
          </span>
          <span className="devflow-ev" role="cell">
            No verification run linked in milestone review
          </span>
          <span className="devflow-state devflow-state--pending" role="cell">
            Pending
          </span>
        </div>
      </div>
    </div>
  );
}
