export function AskSrmExhibit() {
  return (
    <div className="exhibit-panel">
      <div className="asksrm-split">
        <div className="asksrm-pane asksrm-pane--grounded">
          <span className="asksrm-stage-label">Example A · Grounded response</span>
          <div className="asksrm-flow-row">Question → Document retrieval → Answer</div>
          <p className="asksrm-query">“What is the minimum attendance requirement for lab courses?”</p>
          <div className="asksrm-retrieval-box">
            ChromaDB · Academic Policy Chunk #14 retrieved
          </div>
          <p className="asksrm-answer">
            Synthesizes an answer directly from the indexed policy chunk with source context and
            supports follow-up clarification turns.
          </p>
        </div>

        <div className="asksrm-pane">
          <span className="asksrm-stage-label">Example B · Unsupported query</span>
          <div className="asksrm-flow-row">Question → Retrieval check → Abstention</div>
          <p className="asksrm-query">“Are weekend off-campus shuttle passes covered by semester fees?”</p>
          <div className="asksrm-retrieval-box">
            ChromaDB · No indexed passage exceeds relevance threshold
          </div>
          <p className="asksrm-answer">
            Signals that the indexed university documents lack supporting information instead of
            fabricating an unverified rule.
          </p>
        </div>
      </div>
    </div>
  );
}
