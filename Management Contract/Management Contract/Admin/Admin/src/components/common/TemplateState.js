import React from "react";
import { Alert, Button } from "shards-react";

// Affiche chargement / erreur / liste vide pour les pages basées sur les templates.
const TemplateState = ({ loading, error, empty, onRetry, emptyText, children }) => {
  if (error) {
    return (
      <Alert theme="danger" className="mb-4">
        {error}{" "}
        {onRetry && (
          <Button size="sm" theme="danger" outline className="ml-2" onClick={onRetry}>
            Retry
          </Button>
        )}
      </Alert>
    );
  }
  if (loading && empty) {
    return <p className="text-muted text-center py-5">Loading…</p>;
  }
  if (empty) {
    return <p className="text-muted text-center py-5">{emptyText}</p>;
  }
  return children;
};

TemplateState.defaultProps = { emptyText: "No templates yet." };

export default TemplateState;
